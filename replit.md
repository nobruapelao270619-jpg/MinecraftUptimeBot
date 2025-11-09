# Minecraft Bedrock Bot - Documentação do Projeto

## Visão Geral
Bot para Minecraft Bedrock Edition que conecta a servidores e mantém conexão ativa 24/7 para evitar que servidores (como Aternos) entrem em modo sleep por inatividade.

## Estado Atual
**Data:** 2025-11-09

O projeto está **completo e funcional**, mas com uma limitação importante de infraestrutura:

### ⚠️ Limitação Crítica do Replit
- **Minecraft Bedrock usa protocolo RakNet sobre UDP na porta 19132**
- **Replit bloqueia todas as conexões UDP de saída**
- **Este bot NÃO pode rodar no Replit devido a essa limitação de infraestrutura**
- Erro observado: "Ping timed out" ao tentar conectar

### Mudanças Recentes
- **2025-11-09**: Implementação completa do bot com bedrock-protocol
- **2025-11-09**: Instalação de cmake, gcc, gnumake para compilar raknet-native
- **2025-11-09**: Descoberta da limitação UDP do Replit
- **2025-11-09**: Documentação completa com alternativas de hospedagem
- **2025-11-09**: Correção do sistema de monitoramento para usar flag isConnected
- **2025-11-09**: Atualização de mensagens de erro para referenciar .env

## Arquitetura do Projeto

### Componentes Principais

#### 1. Bot de Minecraft (index.js)
- **Biblioteca:** bedrock-protocol (Node.js)
- **Autenticação:** Microsoft OAuth via prismarine-auth
- **Recursos:**
  - Conexão automática ao servidor Bedrock
  - Autenticação Microsoft
  - Reconexão automática com delay configurável
  - Rastreamento de estado de conexão (isConnected)
  - Tratamento robusto de erros
  - Logs detalhados com timestamps

#### 2. Servidor HTTP Keep-Alive
- **Framework:** Express.js
- **Porta:** 5000 (configurável)
- **Endpoints:**
  - `GET /` - Painel web de monitoramento
  - `GET /ping` - API JSON com status de conexão
- **Recursos:**
  - Auto-refresh a cada 5 segundos
  - Status visual (ONLINE/OFFLINE)
  - Informações do servidor e bot

#### 3. Sistema de Configuração
- **config.json:** Configurações do servidor e bot
- **.env:** Credenciais Microsoft (não versionado)
- **package.json:** Dependências Node.js

### Dependências
```json
{
  "bedrock-protocol": "^3.11.0",
  "prismarine-auth": "^2.5.0",
  "express": "^4.18.2",
  "dotenv": "^16.3.1"
}
```

### Ferramentas de Build Necessárias
- cmake
- gcc
- gnumake
- pkg-config
- python3
- zlib

## Estrutura de Arquivos
```
/
├── index.js           # Código principal do bot
├── config.json        # Configurações (servidor, porta, versão)
├── .env               # Credenciais Microsoft (gitignored)
├── .env.example       # Template de credenciais
├── package.json       # Dependências Node.js
├── .gitignore        # Arquivos ignorados (node_modules, .env)
├── README.md         # Documentação completa para usuário
└── replit.md         # Esta documentação (histórico do projeto)
```

## Configuração do Servidor

### Servidor Alvo do Usuário
- **Nome:** Crias7.aternos.me
- **Endereço:** Crias7.aternos.me
- **Porta:** 19132
- **Tipo:** Minecraft Bedrock Edition
- **Versão:** 1.21.x (atualizar conforme necessário)

### Credenciais (armazenadas em Secrets/ENV)
- MICROSOFT_EMAIL
- MICROSOFT_PASSWORD

## Soluções Alternativas Documentadas

### Opção 1: Execução Local
- Instalar Node.js no computador
- Clonar/baixar projeto
- Configurar .env
- Executar `npm start`
- Manter computador ligado 24/7

### Opção 2: VPS/Cloud
**Plataformas recomendadas com suporte UDP:**
- Oracle Cloud (2 VMs grátis permanentes)
- Google Cloud ($300 créditos, 90 dias)
- AWS EC2 (t2.micro grátis 12 meses)
- DigitalOcean ($5/mês)
- Gitpod (dev environment com UDP)
- GitHub Codespaces (horas grátis mensais)

**Setup no VPS:**
1. Instalar Node.js
2. Clonar projeto
3. Configurar .env
4. Instalar PM2 (`npm install -g pm2`)
5. Executar: `pm2 start npm --name minecraft-bot -- start`
6. Auto-start: `pm2 startup` e `pm2 save`

### Opção 3: Relay UDP-to-TCP (Avançado)
- Requer VPS externo com suporte UDP
- Usar bedrock-protocol relay
- Complexo, adiciona latência
- Não documentado em detalhes (usuário avançado)

## Preferências do Usuário

### Língua
- **Português Brasileiro** (documentação e comunicação)

### Requisitos Específicos
- Bot deve ficar parado no servidor (sem movimento)
- Objetivo: manter servidor Aternos online 24/7
- Conta Microsoft: emanoelfrancisco2706@gmail.com (credenciais em Secrets)

### Configuração Desejada
- Nome do bot: "boton"
- Servidor: Crias7.aternos.me:19132
- Versão: 1.21.121.1 (atualizar quando nova versão sair)

## Decisões Técnicas

### Por que bedrock-protocol?
- Única biblioteca Node.js madura para Minecraft Bedrock
- Mantida ativamente pela PrismarineJS
- Suporta autenticação Microsoft
- Suporta versões 1.16+ até 1.21+
- Comunidade ativa e documentação

### Por que não funciona no Replit?
- Minecraft Bedrock **requer** UDP (RakNet)
- Replit bloqueia UDP de saída por design
- Confirmado por:
  - Logs de erro: "Ping timed out"
  - FAQ oficial da bedrock-protocol
  - Discussão GitHub #364 da bedrock-protocol

### Alternativas Consideradas e Rejeitadas

#### Minecraft Java Edition (mineflayer)
- ❌ Servidor do usuário é Bedrock, não Java
- Java usa TCP (funcionaria no Replit)
- Mas não conectaria ao servidor Bedrock

#### GeyserMC Proxy
- ❌ Requer que servidor tenha Geyser instalado
- Servidor Aternos padrão não tem
- Usuário não mencionou ter controle sobre plugins

#### UDP Relay/Proxy
- ✅ Tecnicamente viável
- ❌ Muito complexo para usuário
- ❌ Requer VPS adicional
- ❌ Adiciona latência
- Não implementado por complexidade

## Status de Implementação

### ✅ Completo
- [x] Setup do projeto Node.js
- [x] Instalação de dependências (bedrock-protocol, express, dotenv)
- [x] Instalação de ferramentas de build (cmake, gcc, make)
- [x] Implementação do bot com autenticação Microsoft
- [x] Sistema de reconexão automática
- [x] Rastreamento de estado de conexão (isConnected)
- [x] Servidor HTTP keep-alive na porta 5000
- [x] Painel de monitoramento web
- [x] Endpoint API /ping
- [x] Tratamento de erros robusto
- [x] Logs com timestamps
- [x] Configuração via config.json e .env
- [x] .gitignore configurado
- [x] Workflow configurado
- [x] Documentação completa (README.md)
- [x] Documentação de alternativas de hospedagem
- [x] Instruções para VPS (PM2, systemd)
- [x] Instruções para execução local

### ⚠️ Limitações Conhecidas
- Não funciona no Replit (UDP bloqueado)
- Requer migração para ambiente com suporte UDP
- client.status não é definido pela bedrock-protocol (corrigido com flag manual isConnected)

## Próximos Passos Potenciais

### Para o Usuário
1. Escolher plataforma de hospedagem (local ou VPS)
2. Seguir guia de setup no README.md
3. Configurar credenciais no .env
4. Executar bot e verificar conexão
5. Se VPS, configurar PM2 para persistência

### Melhorias Futuras (Não Implementadas)
- [ ] Suporte a múltiplos servidores simultaneamente
- [ ] Dashboard web mais avançado com gráficos
- [ ] Notificações via webhook quando bot desconectar
- [ ] Comandos básicos que bot pode executar
- [ ] Rotação automática para simular presença
- [ ] Suporte a proxy/VPN
- [ ] Interface de configuração web
- [ ] Logs persistentes em arquivo

## Notas de Segurança
- Credenciais armazenadas em .env (não versionado)
- .env incluído no .gitignore
- Secrets do Replit configurados (MICROSOFT_EMAIL, MICROSOFT_PASSWORD)
- Nunca logar credenciais no console
- README avisa para não commitar .env

## Lições Aprendidas
1. **Sempre verificar limitações de infraestrutura antes de implementar**
   - Replit bloqueia UDP, essencial para Bedrock
   - Descoberto após implementação completa

2. **bedrock-protocol requer compilação nativa**
   - raknet-native precisa cmake, gcc, make
   - Replit pode fornecer via Nix packages

3. **client.status não é confiável**
   - bedrock-protocol não define client.status
   - Implementar rastreamento manual com flags

4. **Documentação clara sobre limitações é crucial**
   - README deve avisar sobre impossibilidade no Replit
   - Fornecer alternativas viáveis

## Recursos Externos
- bedrock-protocol: https://github.com/PrismarineJS/bedrock-protocol
- prismarine-auth: https://github.com/PrismarineJS/prismarine-auth
- Node.js: https://nodejs.org
- PM2: https://pm2.keymetrics.io

## Autor
Implementado por Replit Agent em 2025-11-09 para usuário com servidor Minecraft Bedrock Aternos.
