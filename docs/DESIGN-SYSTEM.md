# Design system — Thaís Moreira Personal

## Conceito

**Ritmo real**: um editorial de movimento para uma profissional que trabalha com treino, presença e rotina possível. A página combina a sensação tátil de papel quente com a precisão de uma ficha de treino, usando círculos, linhas e marcações como linguagem de acompanhamento.

## Paleta 60 / 30 / 10

- **60% dominante — `#F4EFE8` / Areia clara**: fundo principal, respiro e sensação de espaço.
- **30% secundária — `#2D3A32` / Verde profundo**: superfícies estruturais, navegação, textos fortes e cenas de método.
- **10% destaque — `#E46B45` / Coral queimado**: CTAs, indicadores, pontos de foco e microdetalhes.

Variações derivadas: areia com transparência para bordas e ruído visual; verde em opacidades para camadas; coral com opacidade para halos e estados suaves. Neutros funcionais (`#171A17` e `#FFFDF8`) aparecem somente quando necessários para legibilidade e não competem com a identidade.

A combinação `#2D3A32` sobre `#F4EFE8` e `#FFFDF8` foi escolhida para texto principal. O coral é usado em áreas curtas e com texto verde profundo ou areia clara. Validar contraste novamente quando fotografias forem inseridas.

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
