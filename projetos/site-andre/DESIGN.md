---
name: André Amaral, design e gestão
description: Site de serviços montado como um talão de pedido de gráfica rápida que o visitante preenche.
colors:
  papel-azul: "#D3E3F4"
  papel-azul-sombra: "#BCD3EE"
  papel-branco: "#FFFFFF"
  via-rosa: "#F7D2DB"
  via-canario: "#FBEA97"
  tinta-impressa: "#1A3486"
  tinta-impressa-suave: "#4A5A8C"
  pauta: "#A9C1E6"
  caneta-bic: "#2430B5"
  numerador-vermelho: "#C81E2A"
typography:
  display:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "clamp(36px, 5.6vw, 62px)"
    fontWeight: 850
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "clamp(34px, 5vw, 58px)"
    fontWeight: 850
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 850
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  manuscrito:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1
rounded:
  caixa: "5px"
  papel: "6px"
  controle: "8px"
  botao: "10px"
spacing:
  margem-lateral: "max(20px, 4vw)"
  coluna: "1180px"
  linha-item: "58px"
components:
  botao-principal:
    backgroundColor: "{colors.tinta-impressa}"
    textColor: "{colors.papel-branco}"
    rounded: "{rounded.botao}"
    padding: "0 26px"
    height: "56px"
  botao-por-no-pedido:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-impressa}"
    rounded: "{rounded.controle}"
    padding: "0 16px"
    height: "44px"
  botao-por-no-pedido-ativo:
    backgroundColor: "{colors.tinta-impressa}"
    textColor: "{colors.papel-branco}"
  campo-manuscrito:
    textColor: "{colors.caneta-bic}"
    typography: "{typography.manuscrito}"
  folha:
    backgroundColor: "{colors.papel-branco}"
    rounded: "{rounded.papel}"
  parcela-carne:
    backgroundColor: "{colors.via-canario}"
    rounded: "{rounded.papel}"
---

# Design System: André Amaral, design e gestão

## Overview

**Creative North Star: "O talão de pedido"**

A página é um talão de pedido carbonado de gráfica rápida, o objeto que todo comércio do interior tem no balcão. O que é impresso sai numa tinta só, azul-marinho, em Libre Franklin. O que o visitante preenche sai em letra de caneta Bic. Cada folha é uma via de cor: branca para o pedido, rosa para a conta do prejuízo, canário para os planos (as parcelas do carnê) e azul de fundo, o papel da mesa.

A identidade anterior (cartaz de oferta amarelo e vermelho com título condensado) foi descartada e não volta. Também ficam de fora o portfólio escuro com gradiente e a grade de cards de serviço.

**Key Characteristics:**
- O talão é o carrinho: todo "pôr no pedido" da página soma no talão e na barra fixa.
- Uma tinta impressa e uma tinta de caneta; nenhuma terceira cor de texto.
- Papel de verdade feito com forma, não com textura: picote, numerador vermelho, vias empilhadas, pauta, pontilhado de tabela.

## Colors

Papéis de via de talão e duas tintas.

### Primary
- **Tinta impressa** (#1A3486): todo texto impresso, réguas, bordas de controle e botão principal.
- **Caneta Bic** (#2430B5): só o que é "escrito à mão" (nome do cliente, valores digitados, totais, vistos, números dos passos) e o anel de foco.

### Secondary
- **Numerador vermelho** (#C81E2A): número do talão, carimbo do diagnóstico, total do prejuízo, selo do plano destacado.

### Neutral
- **Papel azul** (#D3E3F4) e **sombra do papel azul** (#BCD3EE): fundo da página e faixas.
- **Papel branco** (#FFFFFF): talão, tabela de preços, ficha, observações.
- **Via rosa** (#F7D2DB): a conta do prejuízo.
- **Via canário** (#FBEA97): parcelas do carnê, etiquetas de destaque, seleção de texto.
- **Tinta suave** (#4A5A8C): texto de apoio; passa de 4,5:1 em todos os papéis.
- **Pauta** (#A9C1E6): linhas de item e separadores tracejados.

### Named Rules
**A regra das duas tintas.** Impresso em tinta azul-marinho, preenchido em caneta. Nenhum texto em cinza neutro nem em preto.
**A regra da via.** Cada tipo de conteúdo tem sua cor de papel; não se pinta uma folha com a cor de outra.

## Typography

**Impressa:** Libre Franklin (400 a 900), a gótica dos formulários. Números tabulares em toda a página.
**Manuscrita:** Kalam 700, a letra de quem preenche o pedido.

### Hierarchy
- **Display** (850, clamp 36–62px, 1.05, -0.015em): o título do talão, até 15ch.
- **Headline** (850, clamp 34–58px, 1.05): títulos de seção.
- **Title** (850, 22px, 1.15): títulos de bloco, conta, plano, grupo da tabela.
- **Body** (400, 17px, 1.55): texto corrido; apoio em 15–16px.
- **Manuscrito** (Kalam 700, 23–46px): valores, nomes e totais. Nunca parágrafo.

## Layout

Coluna central de 1180px com margem lateral `max(20px, 4vw)`; o talão tem 860px. Linhas de item com 58px de altura mínima. Breakpoints usados: 1240, 1100, 980, 900, 860, 820, 760, 700, 640, 560 e 420px. Abaixo de 1100px a amostra grampeada sai do canto e entra no fluxo. `scroll-padding-bottom: 110px` para que nada focado fique sob a barra do pedido.

## Elevation & Depth

Folhas sobre a mesa: sombra suave e deslocada para baixo, nunca halo.
- **Folha:** `0 1px 0 rgba(26,52,134,.08), 0 18px 40px -22px rgba(26,52,134,.45)`.
- **Amostra grampeada:** `0 14px 26px -12px rgba(10,20,50,.55)`, girada.
- **Barra do pedido:** `0 14px 34px -10px rgba(10,22,70,.5)` mais contorno de 2px em tinta.
- **Vias empilhadas:** a rosa e a canário saem por baixo do talão, deslocadas.

## Shapes

Caixa de marcar 5px, papel 6px, controle 8px, botão principal 10px. Picote é fileira de furos na cor do fundo mais linha tracejada. O canhoto do carnê é separado por tracejado vertical. Tabelas de preço usam pontilhado entre nome e valor.

## Components

- **Talão (assinatura):** picote com o Nº vermelho, título, campo "Cliente:" manuscrito, itens com caixa de marcar, total manuscrito com sublinhado duplo, botão do WhatsApp. Itens vindos de outras seções entram como linhas extras com botão de tirar.
- **Caixa de marcar:** quadrado com borda de tinta; o visto é um traço de caneta desenhado.
- **Botão principal:** tinta cheia, texto branco, 56px, ícone do WhatsApp; no toque, leve redução de escala (160ms, ease-out forte).
- **Pôr no pedido:** contorno de 2px em tinta; ativo vira tinta cheia com "No pedido" (`aria-pressed`).
- **Campo manuscrito:** sem caixa, só a linha de base; no foco a linha vira caneta.
- **Parcela de carnê:** papel canário, canhoto com o valor mensal, valor entre duas réguas.
- **Carimbo:** borda vermelha, girado, com a nota e o estado do diagnóstico.
- **Barra do pedido:** fixa embaixo, aparece só com itens no pedido e o talão fora da tela.

## Do's and Don'ts

### Do:
- **Do** usar #1A3486 em todo texto impresso e #2430B5 (Kalam) só no que é preenchido.
- **Do** fazer toda ação de compra entrar no talão (`data-add`) e sair pelo WhatsApp com a mensagem itemizada.
- **Do** marcar como exemplo toda peça demonstrativa, como a amostra grampeada.
- **Do** manter um só momento de movimento na abertura (o talão sobe 12px em 520ms), partindo de conteúdo já visível, com `prefers-reduced-motion` respeitado.

### Don't:
- **Don't** pôr rótulo pequeno acima de título; o número do talão mora no picote.
- **Don't** imitar textura de papel com ruído, dobras ou manchas.
- **Don't** usar vermelho em texto pequeno sobre papel azul ou rosa.
- **Don't** inventar depoimentos, números de clientes ou resultados.
- **Don't** voltar ao amarelo e vermelho de cartaz nem ao título condensado do site anterior.
