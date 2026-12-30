# rustdesk-mcp

[![CI](https://github.com/goul4rt/rustdesk-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/goul4rt/rustdesk-mcp/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-yellow.svg)](./LICENSE)
[![PRs bem-vindos](https://img.shields.io/badge/PRs-bem--vindos-brightgreen.svg)](./CONTRIBUTING.md)

Servidor [MCP](https://modelcontextprotocol.io) que permite a um agente de IA ver e controlar a tela de um PC remoto pelo
[RustDesk](https://rustdesk.com). O agente recebe screenshots e usa mouse e teclado. Funciona com Claude Code, Codex,
Gemini CLI, Cursor, OpenCode e outros clientes MCP que rodem servidores locais.

No PC remoto basta o RustDesk aberto: não é preciso instalar agente, script nem servidor MCP lá. Do seu lado, o
servidor usa o cliente web oficial (<https://rustdesk.com/web/>) numa janela do Chrome.

> **EN:** MCP server that lets AI agents see and control a remote PC through RustDesk's official web client. The remote
> side only needs RustDesk running. Works with any MCP client that supports local (stdio) servers.

## Para que serve

- Operar programas com interface gráfica que não têm API nem linha de comando.
- Executar tarefas em outro computador descrevendo o que você quer em linguagem natural.
- Ler o que está na tela remota, com zoom para textos pequenos, e trocar entre vários monitores.

Ao conectar, abre uma janela com a tela remota ao vivo, a ação em andamento e um círculo no último clique.
Ela é só para assistir: o teclado, o mouse e a área de transferência do seu computador não passam por ela.
**Fechar a janela encerra a sessão.**

## Instalação

Você precisa de macOS, Node 22 ou mais recente, git e Google Chrome. O macOS é exigência só do login:
Windows e Linux dependem da [issue #1](https://github.com/goul4rt/rustdesk-mcp/issues/1).

### 1. Instalar e entrar no RustDesk

```bash
npm install -g --allow-git=root github:goul4rt/rustdesk-mcp
rustdesk-mcp login
```

O `--allow-git=root` é necessário a partir do npm 12, que bloqueia pacotes vindos do git por padrão. Para atualizar,
rode o primeiro comando de novo.

O login é uma vez só. Entre com Google ou GitHub. É grátis, e o servidor público do RustDesk exige isso de quem controla. O login fica em
`~/.rustdesk-mcp/`, num perfil de Chrome separado do seu.

### 2. Informar o PC remoto

Crie o arquivo `~/.rustdesk-mcp/.env`:

```bash
RUSTDESK_ID=123456789
# Opcional. Sem senha, cada conexão espera até 2 min por um clique em "Aceitar" no PC remoto.
RUSTDESK_PASSWORD=
```

Se puser a senha, restrinja a leitura: `chmod 600 ~/.rustdesk-mcp/.env`. O arquivo vale para todos os agentes.
Variáveis de ambiente com os mesmos nomes têm prioridade sobre ele.

### 3. Registrar no seu agente

**Claude Code**

```bash
claude mcp add rustdesk --scope user -- rustdesk-mcp
```

**Codex**

```bash
codex mcp add rustdesk -- rustdesk-mcp
```

Se for conectar sem senha, ponha `tool_timeout_sec = 180` em `[mcp_servers.rustdesk]`, no `~/.codex/config.toml`, para
dar tempo de alguém aceitar no PC remoto.

**Gemini CLI**

```bash
gemini mcp add --scope user rustdesk rustdesk-mcp
```

**OpenCode**, no `opencode.json`:

```json
{
  "mcp": {
    "rustdesk": {
      "type": "local",
      "command": ["rustdesk-mcp"]
    }
  }
}
```

**Cursor** (`~/.cursor/mcp.json`) e outros clientes que usam `mcpServers`:

```json
{
  "mcpServers": {
    "rustdesk": {
      "command": "rustdesk-mcp"
    }
  }
}
```

Se o agente não encontrar o comando, use o caminho completo que `which rustdesk-mcp` mostra.

Depois é só pedir: *"conecte no PC remoto e me diga o que está na tela"*.

## Ferramentas

| Ferramenta | O que faz |
| --- | --- |
| `connect` | Conecta ao PC remoto e devolve a tela |
| `screenshot` | Captura a tela; com `region`, dá zoom num trecho |
| `click` | Clica com o botão esquerdo, direito ou do meio, de 1 a 3 vezes |
| `move` | Move o mouse sem clicar |
| `drag` | Arrasta com o botão esquerdo |
| `scroll` | Rola para cima ou para baixo |
| `type` | Digita texto no campo em foco |
| `key` | Pressiona uma tecla ou atalho, como `ctrl+c` ou `win+r` |
| `switch_display` | Troca o monitor remoto |
| `disconnect` | Encerra a sessão |

As coordenadas são sempre as do último screenshot de tela cheia. Cada ação devolve a tela resultante.

## Segurança e limites

- Use apenas em computadores que você tem autorização para controlar.
- Tudo que aparece na tela remota vai para o modelo como imagem.
- O agente age com as permissões de quem está logado no PC remoto. Acompanhe a janela e mantenha a confirmação de ferramentas ligada no seu cliente.
- O tráfego passa pelos servidores públicos do RustDesk, com criptografia ponta a ponta. Conexão sem ela é recusada.
- O cliente web é uma prévia servida pelo rustdesk.com: se mudarem a ponte JS (`setByName`), o MCP quebra.
- Sem suporte a 2FA, transferência de arquivos e terminal remoto.
- No Windows, telas do UAC só respondem se o RustDesk estiver instalado como serviço.
- Só um agente por vez: o perfil do Chrome não abre duas vezes.

Achou uma falha de segurança? Veja o [SECURITY.md](./SECURITY.md).

## Contribuir

Comece pelas issues marcadas como
[good first issue](https://github.com/goul4rt/rustdesk-mcp/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
e pelo [CONTRIBUTING.md](./CONTRIBUTING.md).

## Licença

[MIT](./LICENSE). Projeto independente, sem vínculo com o RustDesk.
