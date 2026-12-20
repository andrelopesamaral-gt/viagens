# Surface brief: gamb· pro (app inteiro)

- Escopo: redesenho do app inteiro (início, apostas, análise, grade, planner, caixa, config, planos, folhas, paywall). Função, dados, licenças e textos de produto preservados.
- Modo: Operate (planos e paywall puxam pra Persuade dentro do mesmo sistema).
- Público e tarefa: apostador no celular registra, liquida e confere banca e limites em segundos; decide se assina o pro ao ver o raio-x.
- Prova: os números do próprio usuário (raio-x com o valor que vazou). Nada inventado.
- Restrições: JS existente renderiza as telas por strings; tokens antigos usados em estilos inline continuam existindo com valores novos. Fontes servidas de dentro do artifact.
- Perguntas: o usuário pediu pra não perguntar ("Não tenham dúvidas"); decisões assumidas.
- Lançador do impeccable indisponível (permissão negada): sem sorteio de conceito nem página de decisão.

## Direction contract

THESIS: o gamb· é o juiz da sua banca. Ele apita: cada alerta é um cartão amarelo ou vermelho, a pausa é suspensão, o raio-x é o VAR que mostra o replay de onde a banca vazou. Recusa o painel genérico de fintech com cards em gradiente e números contando.

OWN-WORLD: mundo da arbitragem. Casca na cor do uniforme preto do árbitro (#15171A); chão branco de giz (#F1F2EE) com folhas brancas de borda fina; magenta do uniforme de árbitro (#B8106B) pra ação, seleção e pro; verde de green (#0A7340) e vermelho de red (#C42A1C) só para resultado (escurecidos no build pra passar contraste AA); amarelo de cartão (#FFC400) só para alerta. Barlow pra texto e Barlow Condensed pros números e títulos, como numeração de camisa e placa de substituição. Cartões retangulares de canto pequeno marcam estado.

STORY: abre o app e vê o placar do dia (greens, reds, resultado e o quanto falta pro stop), os cartões que levou, a banca. Liquida uma aposta com um toque. Vê o raio-x dizer quanto vazou; no grátis o replay está borrado e o botão leva ao pro com teste de 7 dias.

FIRST VIEWPORT: celular 390 px. Barra preta com a marca, botão de cartões com contador e avatar. Abaixo, o placar do dia em uma folha: "hoje" com G×R em números condensados grandes, resultado em reais e %, barra do stop com o limite; a fileira de cartões logo embaixo (ou "sem cartão hoje"). Depois a banca total e três números. Barra de navegação preta embaixo com o botão magenta de nova aposta no centro.

FORM: Arbitragem: cartões, súmula e placa do quarto árbitro (candidato 1 de 7: arbitragem, volante de lotérica, programa do turfe, placar eletrônico de estádio, tabela de classificação do caderno de esportes, álbum de figurinhas, extrato de banco). seed: none (unavailable)

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Movimento assinatura: quando há alerta, o cartão sobe e assenta inclinado (como o juiz mostrando), uma vez por abertura do início; nada mais se move sozinho.
