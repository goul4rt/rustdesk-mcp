# rustdesk-mcp

Servidor [MCP](https://modelcontextprotocol.io) que permite a um agente de IA, como o Claude, ver e controlar a tela de
um PC remoto pelo [RustDesk](https://rustdesk.com). O agente recebe screenshots e usa mouse e teclado.

No PC remoto basta o RustDesk aberto: não é preciso instalar agente, script nem servidor MCP lá. Do seu lado, o
servidor usa o cliente web oficial (<https://rustdesk.com/web/>) numa janela do Chrome.

## Para que serve

- Operar programas com interface gráfica que não têm API nem linha de comando.
- Executar tarefas em outro computador descrevendo o que você quer em linguagem natural.
- Ler o que está na tela remota, com zoom para textos pequenos, e navegar entre vários monitores.

Ao conectar, abre uma janela com a tela remota ao vivo, a ação em andamento e um círculo no último clique.
Ela é só para assistir: o teclado, o mouse e a área de transferência do seu computador não passam por ela.
**Fechar a janela encerra a sessão.**

## Requisitos

- Node 22 ou mais recente.
- Google Chrome.
- macOS para o `npm run login`, que usa o caminho do Chrome nesse sistema. Em outro, ajuste a constante `CHROME` em `login.mjs`.
- RustDesk aberto no PC remoto.

## Instalar

```bash
git clone https://github.com/goul4rt/rustdesk-mcp.git
cd rustdesk-mcp
npm ci --ignore-scripts
cp .env.example .env
npm run login
```

1. No `.env`, preencha `RUSTDESK_ID` e, se quiser, `RUSTDESK_PASSWORD`.
   Sem senha, cada conexão espera até 2 min por um clique em "Aceitar" no PC remoto.
2. No `npm run login`, entre com Google ou GitHub (grátis, uma vez só). O servidor público do RustDesk exige isso de quem controla.
   O login fica em `~/.rustdesk-mcp/`, num perfil de Chrome separado do seu.

Depois, registre o servidor no seu cliente MCP. No Claude Code:

```bash
claude mcp add rustdesk -- node /caminho/para/rustdesk-mcp/server.mjs
```

Em clientes configurados por JSON:

```json
{
  "mcpServers": {
    "rustdesk": {
      "command": "node",
      "args": ["/caminho/para/rustdesk-mcp/server.mjs"]
    }
  }
}
```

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
- A senha fica só no `.env`, que está no `.gitignore`.
- O tráfego passa pelos servidores públicos do RustDesk, com criptografia ponta a ponta. Conexão sem ela é recusada.
- O cliente web é uma prévia servida pelo rustdesk.com: se mudarem a ponte JS (`setByName`), o MCP quebra.
- Sem suporte a 2FA, transferência de arquivos e terminal remoto.
- No Windows, telas do UAC só respondem se o RustDesk estiver instalado como serviço.

Projeto independente, sem vínculo com o RustDesk.
