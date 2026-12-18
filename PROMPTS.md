# Diário de trabalho

| Etapa | Pedido ao Copilot | O que ele sugeriu | Minha decisão | Resultado observado |
|---|---|---|---|---|
| Planejamento | `[[PLAN]] Leia INSTRUCOES.md. Planeje o Bit Factory: energia inicia em zero, clique gera energia, objetivo de 100, vitória e reinício. Sugira melhoria opcional de gerador, separada em etapa posterior. Use o template existente, sem dependências novas. Não altere arquivos.` | Implementar primeiro o núcleo no template; manter a melhoria do gerador como etapa posterior. | Confirmar +10 por clique conforme BRIEF.md e incluir Enter/Espaço; adiar a melhoria do gerador. | Plano registrado na sessão, sem alterações no repositório durante o planejamento. |
| Confirmação de escopo | Confirmei a interpretação de núcleo +10 por clique e controles de teclado habilitados. | Separar as regras de melhoria do gerador do núcleo. | Manter clique, Enter e Espaço como ações de geração; não incluir compra de melhorias nesta etapa. | Escopo confirmado antes da implementação. |
| Núcleo jogável | `pode implementar o plano` | Construir o núcleo, testar os controles, vitória, bloqueio e reinício; não adicionar dependências. | Implementar o núcleo aprovado; manter a melhoria opcional para depois. | Build Vite aprovado; clique, Enter, Espaço, vitória em 100, bloqueio e reinício verificados no navegador. Nenhum erro de console/runtime observado. |
| Registro do diário | `poderia registrar todos os prompts deste projeto em PROMPTS.mds` | Registrar os pedidos e decisões reais neste diário existente (`PROMPTS.md`). | Usar o arquivo do template e não inventar prompts para etapas não solicitadas. | Pedidos e decisões desta conversa registrados. |

Nota: a melhoria de gerador foi mencionada no pedido de planejamento, mas não houve solicitação para implementá-la; permanece como etapa opcional futura.
