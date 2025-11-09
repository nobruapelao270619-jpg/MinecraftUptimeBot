# 🎮 Minecraft Bedrock Bot - Keep Server Online 24/7

Bot para Minecraft Bedrock Edition que conecta ao servidor e mantém-se online 24/7.

---

## ⚠️ IMPORTANTE: NÃO FUNCIONA NO REPLIT

**Este bot NÃO pode rodar no Replit** porque Minecraft Bedrock usa conexões UDP (porta 19132) e o Replit bloqueia UDP de saída.

**Erro esperado no Replit:** `Ping timed out`

### ✅ Onde Este Bot Funciona

- ✅ Seu computador local (Windows, Mac, Linux)
- ✅ VPS/Servidor dedicado (Oracle Cloud, AWS, DigitalOcean, etc.)
- ✅ Servidor Linux (Ubuntu, Debian, CentOS)
- ❌ ~~Replit~~ (UDP bloqueado)
- ❌ ~~Algumas plataformas cloud gratuitas~~ (verificar suporte UDP)

---

## 🚀 Como Usar

### Opção 1: Rodar no Seu Computador (Recomendado)

#### 1. Instale Node.js
- Baixe e instale em: https://nodejs.org (versão 18 ou superior)

#### 2. Baixe Este Projeto
```bash
# Opção A: Se você tem git instalado
git clone https://github.com/seu-usuario/minecraft-bot.git
cd minecraft-bot

# Opção B: Baixe o ZIP do Replit
# Clique em "Download as ZIP", extraia e abra a pasta no terminal
```

#### 3. Instale as Dependências
```bash
npm install
```

#### 4. Configure o Bot

**Edite `config.json`:**
```json
{
  "botName": "SeuBot",
  "serverName": "Nome do Servidor",
  "serverAddress": "endereco.do.servidor.com",
  "serverPort": 19132,
  "version": "1.21.50",
  "reconnectDelay": 5000,
  "keepAlivePort": 5000
}
```

**Crie arquivo `.env` com suas credenciais Microsoft:**
```bash
MICROSOFT_EMAIL=seu-email@gmail.com
MICROSOFT_PASSWORD=sua-senha
```

#### 5. Execute o Bot
```bash
npm start
```

#### 6. Acesse o Painel
Abra no navegador: http://localhost:5000

---

### Opção 2: Rodar em VPS/Servidor Linux (24/7)

#### 1. Conecte ao seu VPS via SSH
```bash
ssh usuario@ip-do-servidor
```

#### 2. Instale Node.js
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# CentOS/RHEL
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install nodejs -y
```

#### 3. Clone e Configure
```bash
git clone https://github.com/seu-usuario/minecraft-bot.git
cd minecraft-bot
npm install
```

#### 4. Configure Variáveis de Ambiente
```bash
nano .env
```
Adicione:
```
MICROSOFT_EMAIL=seu-email@gmail.com
MICROSOFT_PASSWORD=sua-senha
```

#### 5. Instale PM2 (Para Manter Bot Rodando 24/7)
```bash
sudo npm install -g pm2
```

#### 6. Inicie o Bot com PM2
```bash
pm2 start npm --name "minecraft-bot" -- start
pm2 save
pm2 startup
```

Agora o bot rodará automaticamente mesmo após reiniciar o servidor!

#### 7. Comandos Úteis PM2
```bash
pm2 status              # Ver status do bot
pm2 logs minecraft-bot  # Ver logs em tempo real
pm2 restart minecraft-bot  # Reiniciar bot
pm2 stop minecraft-bot     # Parar bot
```

---

## 📋 Funcionalidades

- ✅ Autenticação Microsoft automática
- ✅ Conexão ao Minecraft Bedrock 1.21+
- ✅ Reconexão automática se cair
- ✅ Interface web para monitoramento
- ✅ Sistema de keep-alive
- ✅ Logs detalhados
- ✅ Configuração via JSON

---

## 🌐 Painel de Monitoramento

Quando o bot estiver rodando, acesse:

- **Local:** http://localhost:5000
- **VPS:** http://ip-do-servidor:5000

O painel mostra:
- Status ONLINE/OFFLINE
- Nome do bot
- Servidor conectado
- Atualização automática a cada 5 segundos

### Endpoint API
```bash
curl http://localhost:5000/ping
```
Retorna JSON:
```json
{
  "status": "ok",
  "connected": true,
  "timestamp": "2025-11-09T12:00:00.000Z"
}
```

---

## 🔧 Configuração Detalhada

### config.json
```json
{
  "botName": "NomeDoBot",           // Nome que aparece no servidor
  "serverName": "MeuServidor",       // Nome amigável (apenas exibição)
  "serverAddress": "play.exemplo.com", // IP ou domínio do servidor
  "serverPort": 19132,               // Porta (padrão Bedrock: 19132)
  "version": "1.21.50",              // Versão Minecraft Bedrock
  "reconnectDelay": 5000,            // Delay reconexão (ms)
  "keepAlivePort": 5000              // Porta do painel web
}
```

### Versões Suportadas
O bot suporta Minecraft Bedrock **1.20.x a 1.21.x**. Para versões mais novas, atualize:
```bash
npm update bedrock-protocol
```

---

## 🛠️ Solução de Problemas

### "Ping timed out"
**Causas:**
- Servidor offline
- Endereço/porta incorretos
- Firewall bloqueando UDP
- Rodando no Replit (não suportado)

**Soluções:**
- Verifique se servidor está online
- Confirme endereço e porta no config.json
- Se em VPS, libere porta UDP 19132 no firewall

### "Authentication failed"
**Causas:**
- Email ou senha incorretos
- Conta Microsoft com 2FA (autenticação de dois fatores)

**Soluções:**
- Verifique credenciais no .env
- Se tiver 2FA, use senha de aplicativo ou desabilite temporariamente

### "Cannot find module"
```bash
npm install
```

### Bot desconecta frequentemente
- Verifique estabilidade da internet
- Servidor Aternos dorme se ficar inativo (normal)
- Bot reconectará automaticamente

---

## 📊 Logs

O bot mostra logs coloridos no console:

```
[2025-11-09T12:00:00.000Z] Servidor HTTP rodando na porta 5000
[2025-11-09T12:00:00.001Z] Sistema de keep-alive ativo
[2025-11-09T12:00:00.002Z] Iniciando conexão ao servidor...
[2025-11-09T12:00:01.000Z] Autenticando com Microsoft...
[2025-11-09T12:00:05.000Z] ✓ Bot conectado com sucesso!
[2025-11-09T12:00:05.001Z] Mantendo conexão ativa...
```

---

## 🆓 VPS Grátis Recomendados (com UDP)

### Oracle Cloud (Melhor Opção Grátis)
- **2 VMs gratuitas PERMANENTES**
- 1 GB RAM, 1 CPU por VM
- Suporta UDP
- https://www.oracle.com/cloud/free/

### Google Cloud Platform
- **$300 créditos grátis (90 dias)**
- Depois: e2-micro grátis por 1 ano
- https://cloud.google.com/free

### AWS EC2
- **t2.micro grátis por 12 meses**
- 750 horas/mês
- https://aws.amazon.com/free/

---

## 📝 Arquitetura do Projeto

```
minecraft-bot/
├── index.js          # Código principal do bot
├── config.json       # Configurações do servidor
├── .env              # Credenciais (NÃO COMMITAR!)
├── .env.example      # Exemplo de credenciais
├── package.json      # Dependências Node.js
├── README.md         # Esta documentação
└── .gitignore        # Arquivos ignorados pelo git
```

---

## 🔒 Segurança

- **NUNCA** compartilhe seu arquivo `.env`
- **NUNCA** commite credenciais no git
- O `.gitignore` já protege o `.env`
- Use senhas fortes na conta Microsoft
- Se publicar código, use `.env.example` vazio

---

## 📄 Licença

Código aberto para uso pessoal. Baseado em [bedrock-protocol](https://github.com/PrismarineJS/bedrock-protocol).

---

## 💡 Dicas

1. **Manter 24/7 no PC:** Configure o PC para não hibernar
2. **VPS é melhor:** Servidor dedicado garante uptime
3. **Aternos:** Servidores dormem após inatividade, bot acorda automaticamente
4. **Múltiplos bots:** Copie a pasta e altere `keepAlivePort` em cada

---

## 🆘 Suporte

**Problemas comuns já documentados acima!**

Se ainda tiver dúvidas:
1. Leia a seção "Solução de Problemas"
2. Verifique os logs do bot
3. Confirme que não está usando Replit
4. Teste conexão manual ao servidor primeiro

---

**Desenvolvido para manter servidores Aternos online 24/7 ⛏️**
