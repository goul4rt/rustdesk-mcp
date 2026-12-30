# Segurança

Correções saem sempre na `main`, que é a versão instalada pelo `npm install -g`.

## Reportar uma vulnerabilidade

Use o [formulário privado do GitHub](https://github.com/goul4rt/rustdesk-mcp/security/advisories/new).
Não abra issue pública.

Interessam principalmente: vazamento da senha ou do login do RustDesk, entrada do usuário local chegando ao PC remoto pela
janela, conexão aceita sem criptografia ponta a ponta e execução de código na máquina que roda o servidor.

Falhas do próprio RustDesk devem ir para o [projeto deles](https://github.com/rustdesk/rustdesk/security).
