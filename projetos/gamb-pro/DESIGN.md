---
name: gamb· pro
description: Gestão de banca de apostas com a linguagem da arbitragem. O app apita, mostra cartão e tem VAR.
colors:
  casca-uniforme: "#15171A"
  casca-uniforme-2: "#26292E"
  giz: "#F1F2EE"
  folha: "#FFFFFF"
  superficie-2: "#E8EAE4"
  superficie-3: "#DDE0D8"
  tinta: "#15171A"
  tinta-2: "#3D424A"
  apagado: "#5F656E"
  linha: "#DADDD5"
  magenta-arbitro: "#B8106B"
  magenta-suave: "#FBE8F2"
  green: "#0A7340"
  green-suave: "#E2F3E9"
  red: "#C42A1C"
  red-suave: "#FBE7E4"
  cartao-amarelo: "#FFC400"
  cartao-vermelho: "#D9261C"
  aviso: "#8A5A00"
  aviso-suave: "#FFF2C7"
typography:
  placar:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "64px"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  valor:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.005em"
    fontFeature: "tnum"
  titulo-tela:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1
  titulo-folha:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.15
  corpo:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  etiqueta:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
rounded:
  etiqueta: "4px"
  escudo: "6px"
  folha: "10px"
  botao: "10px"
  fab: "14px"
  sheet: "14px"
spacing:
  folha-padding: "16px"
  nav-altura: "64px"
  lateral-desktop: "236px"
components:
  botao-principal:
    backgroundColor: "{colors.magenta-arbitro}"
    textColor: "{colors.folha}"
    rounded: "{rounded.botao}"
    padding: "0 18px"
    height: "46px"
  botao-escuro:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.folha}"
    rounded: "{rounded.botao}"
    height: "46px"
  botao-neutro:
    backgroundColor: "{colors.superficie-2}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.botao}"
    height: "46px"
  folha:
    backgroundColor: "{colors.folha}"
    rounded: "{rounded.folha}"
    padding: "16px"
  etiqueta:
    backgroundColor: "{colors.superficie-2}"
    textColor: "{colors.tinta-2}"
    rounded: "{rounded.etiqueta}"
    height: "22px"
  cartao-alerta-amarelo:
    backgroundColor: "{colors.cartao-amarelo}"
    rounded: "3px"
    width: "22px"
    height: "30px"
  cartao-alerta-vermelho:
    backgroundColor: "{colors.cartao-vermelho}"
    rounded: "3px"
    width: "22px"
    height: "30px"
  fab-nova-aposta:
    backgroundColor: "{colors.magenta-arbitro}"
    textColor: "{colors.folha}"
    rounded: "{rounded.fab}"
    width: "54px"
    height: "54px"
---

# Design System: gamb· pro

## Overview

**Creative North Star: "O juiz da sua banca"**

O gamb· apita. Quem aposta já conhece de cor a linguagem do campo: cartão amarelo é aviso, cartão vermelho é expulsão, suspensão é ficar fora, e o VAR é o replay que mostra o lance que ninguém viu. O app fala essa língua. Passou do limite de entradas do dia, leva amarelo. Bateu o stop do dia, leva vermelho. A pausa é suspensão. O raio-x é o VAR da banca: no grátis o juiz marca a falta (quanto vazou), no pro o VAR mostra o replay (onde vazou).

O app é de operação, então a arbitragem empresta só tipo, paleta, densidade e um gesto assinatura. Os controles seguem o padrão. A casca tem o preto do uniforme do árbitro. O chão é giz claro. As folhas são brancas, com borda fina. Os números vêm em Barlow Condensed, como numeração de camisa e placa do quarto árbitro.

O sistema recusa o painel de fintech genérico: cards em gradiente, anéis de progresso, números que contam sozinhos, bolhas decorativas e abertura orquestrada.

**Key Characteristics:**
- Casca preta (barra do topo, lateral no desktop, barra de navegação), com conteúdo em folhas brancas sobre giz.
- Placar do dia em números condensados grandes: G × R, resultado em reais e barra do stop.
- Cartões amarelo e vermelho só aparecem como alerta e nunca decoram.
- Magenta só para ação, seleção e pro.
- Verde e vermelho só para resultado de aposta.

## Colors

### Primary
- **Magenta do árbitro** (#B8106B): botão principal, botão central de nova aposta, item ativo da navegação, links de ação e tudo que é pro (selo, CTA do paywall, borda do plano recomendado). No escuro vira #FF5BA8.

### Secondary
- **Green** (#0A7340) e **Red** (#C42A1C): resultado de aposta, lucro e prejuízo, botões rápidos de liquidar. Os dois foram escurecidos em relação ao plano inicial (#0B8A4C e #C9281B) para passar contraste AA sobre os fundos suaves. No escuro: #3DD68C e #FF6F61.
- **Cartão amarelo** (#FFC400) e **cartão vermelho** (#D9261C): só nos cartões de alerta.

### Neutral
- **Casca do uniforme** (#15171A, segundo tom #26292E): topo, lateral e barra de baixo.
- **Giz** (#F1F2EE): chão das telas.
- **Folha** (#FFFFFF): superfícies de conteúdo, com borda interna de 1px na cor **linha** (#DADDD5).
- **Superfícies 2 e 3** (#E8EAE4, #DDE0D8): botões neutros, etiquetas, faixa de cartões e trilho das barras.
- **Tinta** (#15171A), **tinta 2** (#3D424A) e **apagado** (#5F656E): texto, do principal ao secundário.

### Named Rules
**Regra do cartão.** Amarelo e vermelho de cartão só existem como alerta. Se não há alerta, a faixa diz "Sem cartão hoje" com o contorno vazio de um cartão.
**Regra do resultado.** Verde e vermelho só para green, red, lucro e prejuízo. Nunca para enfeite e nunca para marca.
**Regra do magenta.** Magenta é ação ou pro. Um elemento magenta parado, sem função, está errado.

## Typography

**Display e números:** Barlow Condensed 600 e 700, servida de dentro do app (fonts/, OFL).
**Texto:** Barlow 400, 500, 600 e 700, servida de dentro do app (fonts/, OFL).

Todo número usa algarismos tabulares, para as colunas de valores alinharem.

### Hierarchy
- **Placar** (Barlow Condensed 700, 64px/0.9): G e R do dia, cada número com o rótulo embaixo.
- **Valor** (Barlow Condensed 700, 44px): banca total e valor do raio-x.
- **Título de tela** (Barlow Condensed 700, 30px no celular, 36px no desktop): "boa tarde", "apostas", "planos".
- **Título de folha** (Barlow Condensed 700, 19px; 22px nos planos).
- **Corpo** (Barlow 400, 15px/1.45).
- **Etiqueta** (Barlow 600, 12px): estado da aposta, selo pro, faixas.

## Layout

No celular é uma coluna só, com barra preta no topo e barra preta embaixo: quatro abas com rótulo e o botão magenta de nova aposta no centro, que abre um leque de quatro ações. No desktop (1024px ou mais) a casca vira uma lateral preta de 236px com o botão "nova aposta", a navegação, a busca e o avatar. O início vira duas colunas: placar, banca, últimas apostas, raio-x e disciplina, gráfico; e ao lado casas, entrada rápida e metas.

## Elevation & Depth

Quase plano. As folhas têm borda interna de 1px e uma sombra mínima (0 1px 2px a 5%). Só três coisas sobem: o botão central (sombra magenta e anel da cor da casca), as folhas de baixo (sheet, com sombra para cima) e os cartões de alerta, que têm sombra própria porque são objetos segurados na mão.

## Shapes

Cantos pequenos e retos. Etiqueta 4px, escudo 6px, folha e botão 10px, botão central e sheet 14px. Escudo de time e de casa é um retângulo, e a cor do texto se escolhe pela luminância do fundo, para dar contraste em qualquer cor de casa.

## Components

- **Placar do dia:** título "hoje", entradas e limite, G × R, resultado em reais e %, barra do stop do dia (fica vermelha e diz "batido" quando passa), e a faixa de cartões logo embaixo.
- **Cartão de alerta:** retângulo de 22×30px inclinado −8°, amarelo ou vermelho, com o texto do motivo ao lado. Para usuário grátis, aparece uma linha travada com selo pro: "Cartão por sequência de reds, stake alta e exposição".
- **Botão de cartões** (no topo): ícone de dois cartões com contador de quantos cartões hoje.
- **Linha de aposta:** escudos empilhados, título, meta, botões rápidos green, red e mais, valor e etiqueta de estado.
- **Raio-x (VAR):** selo "VAR", valor que vazou em vermelho, lista do replay (borrada e escondida de leitor de tela no grátis) e CTA magenta "ver o replay: onde vazou".
- **Planos:** cabeça preta com "Pare de adivinhar onde a banca vaza.", o valor que vazou do próprio usuário e as duas faixas "grátis: o juiz marca a falta" e "pro: o VAR mostra o replay".

## Motion

Um gesto assinatura: quando há alerta, o cartão sobe e assenta inclinado, como o juiz mostrando (420ms, cubic-bezier(.23,1,.32,1), 60ms entre cartões), uma vez por abertura do início. Fora isso, só resposta a toque: pressão de botão (140ms), sheet subindo (260ms no celular, 220ms no desktop) e leque do botão central. Nada conta sozinho. Com movimento reduzido, tudo isso some.

## Do's and Don'ts

### Do:
- **Do** usar os números do próprio usuário como prova (o valor do raio-x, o stop, a stake média).
- **Do** manter amarelo e vermelho de cartão só para alerta, e verde e vermelho de resultado só para resultado.
- **Do** escolher a cor do texto do escudo pela luminância do fundo.
- **Do** deixar cuidado e jogo responsável no grátis: pausa, stop, limite de depósito e ajuda (CVV 188).

### Don't:
- **Don't** usar gradiente em card, anel de progresso, bolha ou número que conta sozinho.
- **Don't** imitar material: nada de cartão de plástico com brilho, grama ou textura de campo.
- **Don't** pôr etiqueta em caixa-alta acima de título.
- **Don't** prometer resultado, inventar depoimento ou número de usuários.
