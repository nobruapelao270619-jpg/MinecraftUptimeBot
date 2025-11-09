# 🎮 Minecraft Bedrock Bot - Keep Server Online 24/7

Este é um bot de Minecraft Bedrock Edition que conecta ao seu servidor e fica online 24/7 para mantê-lo ativo.

## 📋 Funcionalidades

- ✅ Conecta ao servidor Minecraft Bedrock usando autenticação Microsoft
- ✅ Mantém conexão ativa 24/7
- ✅ Reconexão automática em caso de queda
- ✅ Interface web para monitorar status
- ✅ Sistema de keep-alive integrado
- ✅ Logs detalhados de atividade

## ⚙️ Configuração

### 1. Configure as Credenciais Microsoft

1. Clique no ícone de **cadeado (🔒)** na barra lateral esquerda do Replit (Secrets)
2. Adicione as seguintes variáveis:
   - `MICROSOFT_EMAIL`: Seu email da conta Microsoft
   - `MICROSOFT_PASSWORD`: Sua senha da conta Microsoft

**Importante:** Suas credenciais são armazenadas de forma segura e nunca são expostas no código.

### 2. Configure o Servidor

Edite o arquivo `config.json` para definir:

```json
{
  "botName": "boton",
  "serverName": "Crias7.aternos.me",
  "serverAddress": "Crias7.aternos.me",
  "serverPort": 19132,
  "version": "1.21.50",
  "reconnectDelay": 5000,
  "keepAlivePort": 5000
}
```

- **botName**: Nome que o bot usará no servidor
- **serverAddress**: Endereço do servidor Aternos
- **serverPort**: Porta do servidor (padrão: 19132)
- **version**: Versão do Minecraft Bedrock
- **reconnectDelay**: Tempo em ms para reconectar após desconexão

### 3. Execute o Bot

O bot já está configurado para iniciar automaticamente. Você verá:

- Interface web na aba de visualização mostrando o status
- Logs no console mostrando a atividade do bot

## 📊 Monitoramento

- **Interface Web**: Mostra status ONLINE/OFFLINE e informações do servidor
- **Endpoint /ping**: `http://seu-repl.replit.dev/ping` retorna JSON com status
- **Logs**: Console mostra todas as ações do bot

## 🔄 Como Funciona

1. Bot autentica com sua conta Microsoft
2. Conecta ao servidor Bedrock especificado
3. Permanece conectado e parado no servidor
4. Se desconectar, tenta reconectar automaticamente
5. Servidor HTTP mantém o Repl ativo 24/7

## ⚠️ Importante

- O bot precisa de uma conta Microsoft válida
- O servidor deve aceitar conexões Bedrock Edition
- Para manter 24/7, considere usar Replit Always On ou um serviço de uptime externo

## 📝 Logs

O bot mostra:
- ✓ Conexões bem-sucedidas
- ✗ Erros e desconexões
- 🔄 Tentativas de reconexão
- 💬 Mensagens do chat (se habilitado)

## 🛠️ Solução de Problemas

**Bot não conecta:**
- Verifique se as credenciais Microsoft estão corretas nos Secrets
- Confirme se o servidor está online
- Verifique se o endereço e porta estão corretos

**Desconexões frequentes:**
- Pode ser instabilidade do servidor Aternos
- Bot reconectará automaticamente

**Erro de autenticação:**
- Verifique email e senha
- Certifique-se que a conta não tem autenticação de dois fatores bloqueando

## 📄 Licença

Este projeto é de código aberto para uso pessoal.
