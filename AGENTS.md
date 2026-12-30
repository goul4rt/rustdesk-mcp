# Instruções para agentes que contribuem com este repositório

Vale para quem está **alterando o rustdesk-mcp**. Para usar o servidor, veja o `README.md`. As regras completas e o mapa
dos arquivos estão no [`CONTRIBUTING.md`](./CONTRIBUTING.md).

## Antes de abrir o PR

1. `npm ci --ignore-scripts && npm run check` passa.
2. Para bug que não depende de PC remoto, há um teste que falha na `main` e passa com a correção.
3. Ferramenta nova ou renomeada: atualize a tabela do `README.md` e a lista em `test/server.test.mjs`.
4. O PR diz o que foi testado com um PC remoto real e o que não foi ("não testado: ...").

## Cuidados

- Não chame `connect` em teste nem para experimentar sem o usuário pedir: ele abre o Chrome e controla um computador real.
- Não leia nem mostre o conteúdo de `.env` ou de `~/.rustdesk-mcp/`: ali ficam a senha e o login.
- `isolateFromUser`, `installBridge` e `grabFrame` são serializadas e rodam na página. Não use nelas nada do escopo do Node.
- O stdout do servidor é o canal do MCP. Um `console.log` ali quebra o protocolo; use `console.error`.
- Não afrouxe o isolamento da janela nem aceite conexão sem criptografia ponta a ponta.

## Estilo

JavaScript puro (ESM, Node 22+), sem etapa de build. Sem ponto e vírgula, aspas simples. Textos e comentários em português
do Brasil. Evite dependência nova quando o Node ou o Playwright já resolvem.
