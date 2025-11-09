require('dotenv').config();
const bedrock = require('bedrock-protocol');
const express = require('express');
const fs = require('fs');
const path = require('path');

const config = JSON.parse(fs.readFileSync('config.json', 'utf8'));

const MICROSOFT_EMAIL = process.env.MICROSOFT_EMAIL;
const MICROSOFT_PASSWORD = process.env.MICROSOFT_PASSWORD;

let client = null;
let reconnectTimeout = null;
let isConnecting = false;
let isConnected = false;

function log(message) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${message}`);
}

function connectToServer() {
  if (isConnecting) {
    log('Já existe uma tentativa de conexão em andamento...');
    return;
  }

  if (!MICROSOFT_EMAIL || !MICROSOFT_PASSWORD) {
    log('ERRO: Credenciais da Microsoft não configuradas!');
    log('Crie um arquivo .env com MICROSOFT_EMAIL e MICROSOFT_PASSWORD');
    log('Veja .env.example para referência');
    setTimeout(connectToServer, 30000);
    return;
  }

  isConnecting = true;
  log(`Iniciando conexão ao servidor: ${config.serverAddress}:${config.serverPort}`);
  log(`Nome do bot: ${config.botName}`);

  try {
    const clientOptions = {
      host: config.serverAddress,
      port: config.serverPort,
      username: config.botName,
      offline: false,
      authTitle: '00000000441cc96b',
      version: config.version
    };

    log('Autenticando com Microsoft...');
    
    client = bedrock.createClient(clientOptions);

    client.on('spawn', () => {
      isConnecting = false;
      isConnected = true;
      log('✓ Bot conectado com sucesso ao servidor!');
      log(`Bot "${config.botName}" está online no servidor ${config.serverName}`);
      log('Mantendo conexão ativa...');
    });

    client.on('disconnect', (packet) => {
      isConnecting = false;
      isConnected = false;
      log(`✗ Desconectado do servidor: ${packet.message || 'Sem mensagem'}`);
      scheduleReconnect();
    });

    client.on('error', (error) => {
      isConnecting = false;
      isConnected = false;
      log(`✗ Erro na conexão: ${error.message}`);
      if (client) {
        try {
          client.close();
        } catch (e) {}
      }
      scheduleReconnect();
    });

    client.on('kick', (reason) => {
      isConnecting = false;
      isConnected = false;
      log(`✗ Kickado do servidor: ${JSON.stringify(reason)}`);
      scheduleReconnect();
    });

    client.on('text', (packet) => {
      if (packet.type === 'chat') {
        log(`[CHAT] ${packet.message}`);
      }
    });

  } catch (error) {
    isConnecting = false;
    isConnected = false;
    log(`✗ Erro ao criar cliente: ${error.message}`);
    scheduleReconnect();
  }
}

function scheduleReconnect() {
  if (reconnectTimeout) {
    clearTimeout(reconnectTimeout);
  }
  
  const delay = config.reconnectDelay || 5000;
  log(`Tentando reconectar em ${delay / 1000} segundos...`);
  
  reconnectTimeout = setTimeout(() => {
    reconnectTimeout = null;
    connectToServer();
  }, delay);
}

const app = express();

app.get('/', (req, res) => {
  const status = isConnected ? 'ONLINE' : 'OFFLINE';
  res.send(`
    <html>
      <head>
        <title>Minecraft Bot Status</title>
        <meta http-equiv="refresh" content="5">
        <style>
          body { font-family: Arial; padding: 20px; background: #1a1a1a; color: #fff; }
          .status { font-size: 24px; margin: 20px 0; }
          .online { color: #0f0; }
          .offline { color: #f00; }
          .info { background: #333; padding: 15px; border-radius: 5px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <h1>🎮 Minecraft Bedrock Bot</h1>
        <div class="status ${status.toLowerCase()}">Status: ${status}</div>
        <div class="info">
          <strong>Bot:</strong> ${config.botName}<br>
          <strong>Servidor:</strong> ${config.serverName}<br>
          <strong>Endereço:</strong> ${config.serverAddress}:${config.serverPort}
        </div>
        <p>Esta página atualiza automaticamente a cada 5 segundos.</p>
      </body>
    </html>
  `);
});

app.get('/ping', (req, res) => {
  res.json({ 
    status: 'ok', 
    connected: isConnected,
    timestamp: new Date().toISOString()
  });
});

const PORT = config.keepAlivePort || 3000;
app.listen(PORT, '0.0.0.0', () => {
  log(`Servidor HTTP rodando na porta ${PORT}`);
  log('Sistema de keep-alive ativo');
  log('-----------------------------------');
  connectToServer();
});

process.on('SIGINT', () => {
  log('Encerrando bot...');
  if (client) {
    client.close();
  }
  process.exit(0);
});

process.on('uncaughtException', (error) => {
  log(`Erro não capturado: ${error.message}`);
});
