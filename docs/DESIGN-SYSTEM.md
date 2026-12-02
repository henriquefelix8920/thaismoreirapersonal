# Design system — Thaís Moreira Personal

## Conceito

**Ritmo real**: um editorial de movimento para uma profissional que trabalha com treino, presença e rotina possível. A página combina a sensação tátil de papel quente com a precisão de uma ficha de treino, usando círculos, linhas e marcações como linguagem de acompanhamento.

## Paleta 60 / 30 / 10

- **60% dominante — #FF8EC7 / Rosa chiclete**: fundo principal, grandes áreas de respiro e base da composição.
- **30% secundária — #FF1E8A / Rosa pink**: faixas, CTAs, superfícies de destaque e elementos de médio porte.
- **10% destaque — #52042B / Vinho-magenta escuro**: tipografia, seções escuras, contornos e detalhes de contraste.

Variações funcionais permanecem dentro da mesma família: rosa muito claro (#FFF1F8) para molduras e superfícies de leitura; transparências do vinho para bordas e sombras; transparências do rosa pastel e do pink para halos e estados suaves. O vinho é a cor principal de texto sobre fundos rosa, preservando legibilidade e contraste.

A aplicação respeita a proporção como direção visual: o rosa chiclete ocupa a maior parte dos fundos, o pink concentra a energia em chamadas e blocos de destaque, e o vinho aparece em áreas menores para ancorar a composição.

## Tipografia

- **Display:** `DM Serif Display`, com fallback Georgia. Títulos grandes, humanos e editoriais.
- **Interface e corpo:** `Manrope`, com fallback system-ui. Leitura, navegação, labels e números.
- Escala fluida: `clamp(3.4rem, 8vw, 8.8rem)` para o hero; `clamp(2.4rem, 5vw, 5.4rem)` para títulos de seção; corpo de 1rem a 1.15rem.
- A relação entre título, subtítulo e corpo usa uma aproximação flexível da proporção áurea sem forçar tamanhos pequenos.

## Layout

- Largura máxima: 1240px.
- Padding lateral: `clamp(1.25rem, 4vw, 4.5rem)`.
- Grade principal assimétrica: texto em 5/12, composição visual em 7/12; em mobile, uma coluna.
- Seções principais são painéis com bordas suaves e transformações próprias para a transição cinematográfica.
- Raio principal: 28px; raio de controles: 999px; borda: 1px sólida com opacidade.

## Elementos de assinatura

1. Círculos concêntricos que sugerem medida, respiração e progressão.
2. Labels em caixa alta com tracking generoso, como anotações de uma ficha.
3. Traço coral que atravessa a página e vira indicador de caminho.
4. Miniobjetos 3D de treino usados como ícones editoriais: eles substituem setas, símbolos de ação e indicadores de estado sem perder a função de cada controle.

## Interação e acessibilidade

- Todos os links e botões têm foco visível e área confortável.
- Accordions usam `button`, `aria-expanded` e conteúdo associado.
- Movimento respeita `prefers-reduced-motion: reduce`.
- A navegação funciona com teclado e âncoras nativas.
- O hover não é necessário para acessar informação.
- A camada 2.5D é decorativa: o conteúdo permanece no fluxo e legível sem JavaScript.

## Responsive

- Desktop: profundidade e sticky ativos; movimento com amplitude maior.
- Tablet: reduz escala, rotação e deslocamento.
- Mobile: fluxo vertical, menos sobreposição, composição 2.5D reduzida e sticky convertido em blocos normais quando necessário.
