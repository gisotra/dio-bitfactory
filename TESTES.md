# Testes do meu jogo

| Cenário | Resultado esperado | Resultado observado | Status |
|---|---|---|---|
| Iniciar | Energia 0, meta 100 e geração habilitada | Conferido no navegador: 0 bits, meta 100 e botão ativo | Aprovado |
| Ação principal | Clique, Enter ou Espaço soma 10 bits | Clique, Enter e Espaço somaram 10 bits cada; teclado no botão não duplicou a ação | Aprovado |
| Pontuação/recursos | Progresso acompanha a energia e não passa da meta visual | Em 10 bits, barra e texto acessível indicaram 10/100; em 100, barra limitada à meta | Aprovado |
| Condição de fim | Ao alcançar 100 ou mais, mostra vitória e bloqueia geração | Após 10 ações, exibiu vitória em 100 e desabilitou geração; a condição usa `>= 100`. Com ganho fixo de 10, não há ação que ultrapasse 100 | Aprovado |
| Reiniciar | Energia volta a 0 e a geração é habilitada | Reinício por clique e Enter restaurou 0 e reabilitou geração | Aprovado |
| Console e build | Sem erros na interface; `npm run build` conclui | Build Vite concluído; sem erros de console/runtime após recarregar. Em viewport de 375 px não houve rolagem horizontal | Aprovado |
| Link público | Não publicado; publicação fora desta etapa | Não verificado | Fora do escopo |
