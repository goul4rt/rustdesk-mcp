# Contribuindo

Obrigado pelo interesse! Issues e PRs podem ser em português ou inglês.

## Reportar um problema ou sugerir algo

Abra uma [issue](https://github.com/goul4rt/rustdesk-mcp/issues/new/choose). Antes de anexar um screenshot ou log,
**tire o ID do RustDesk, senhas e qualquer dado que apareça na tela remota**. Falha de segurança não vai em issue pública:
veja o [SECURITY.md](./SECURITY.md).

## Pegar uma issue

- Comente na issue dizendo que vai fazer. A reserva vale **7 dias** sem PR aberto; depois disso ela volta a ficar livre.
- Confira antes se não há PR aberto sobre o mesmo assunto.
- Correção pequena pode ir direto para o PR. Ferramenta nova ou mudança grande de comportamento: abra a issue antes.

## Preparar o ambiente

```bash
git clone https://github.com/goul4rt/rustdesk-mcp.git
cd rustdesk-mcp
npm ci --ignore-scripts
npm run check
```

`npm run check` não precisa de Chrome, login nem PC remoto. Para testar de verdade, rode `npm run login`, copie
`.env.example` para `.env` e registre o seu clone no agente com o comando `node /caminho/para/rustdesk-mcp/server.mjs`.

## Onde fica cada coisa

| Arquivo | Conteúdo |
| --- | --- |
| `server.mjs` | Ferramentas MCP, conexão e a ponte com o cliente web |
| `keys.mjs` | Tradução de atalhos (`ctrl+c`) para o formato do RustDesk |
| `login.mjs` | Janela de login e detecção de que ele foi salvo |
| `profile.mjs` | Caminhos em `~/.rustdesk-mcp/` e endereço do cliente web |
| `test/` | Testes com `node --test` |

O servidor não clica na interface do cliente web. Ele chama `window.setByName(...)` e escuta `onRgba` e `onGlobalEvent`,
a mesma ponte que a interface em Flutter usa. As funções `isolateFromUser`, `installBridge` e `grabFrame` rodam dentro da
página, então não enxergam variáveis do Node.

## Regras que não podem quebrar

- O teclado, o mouse e a área de transferência de quem assiste nunca chegam ao PC remoto pela janela.
- Conexão sem criptografia ponta a ponta é recusada.
- Senha e token de login nunca aparecem em log, mensagem de erro ou resposta de ferramenta.
- Nada além de mensagens MCP vai para o stdout do servidor. Para depurar, use `console.error`.

## Pull request

- Uma mudança por PR, com o que muda e por quê. Use `Closes #N` só se resolver a issue inteira.
- Diga como testou e em qual sistema. O que não rodou, escreva "não testado: ...".
- Bug vem com um teste que falha na `main` e passa com a correção, quando não depender de um PC remoto.
- Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `fix: ...`, `feat: ...`, `docs: ...`.

## Uso de IA

PR feito com ajuda de IA é bem-vindo, sem precisar declarar. Quem abre entende e responde pelo que mandou, e rodou as
verificações acima. O [`AGENTS.md`](./AGENTS.md) resume estas regras para o agente que você estiver usando.

## Licença das contribuições

Ao contribuir, você concorda em licenciar sua contribuição sob a [MIT](./LICENSE).
