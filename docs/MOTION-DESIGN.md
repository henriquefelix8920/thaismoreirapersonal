# Motion design — Ritmo real

## Motor

A implementação usa CSS transforms e um controlador pequeno em `requestAnimationFrame`, sem biblioteca pesada. O controlador escreve `--focus` em cada painel principal conforme a posição do painel na viewport. A transformação é aplicada à raiz visual da seção, incluindo fundo, borda e conteúdo, para criar a passagem física entre cenas.

## Storyboard

### 1. Hero — entrada coreografada e 2.5D

- Eyebrow entra primeiro; headline, apoio e CTAs entram em cascata.
- A composição gráfica tem círculos em velocidades diferentes e um cartão central que reage levemente ao ponteiro.
- O eixo visual rosa pink acompanha o scroll com `scaleY`, enquanto os anéis fazem parallax vertical.
- Fallback: composição estática e todos os elementos visíveis.

### 2. Problema — transição A: aproximação do fundo

- Painel começa recuado com escala aproximada de 0.94, deslocamento vertical curto e rotateX negativo.
- Conforme o centro da seção atravessa o centro da viewport, `--focus` vai a 1 e o painel chega ao primeiro plano.
- Todo o painel se move, não apenas os cards.
- Dentro dele, os três sinais entram com stagger via IntersectionObserver.

### 3. Método — transição B: descida de cima para baixo

- Painel começa acima do eixo visual, com pequena inclinação e escala 0.95.
- O scroll traz a superfície do vinho-magenta escuro para o centro, como uma folha de treino que desce à mesa.
- Cena sticky: no desktop, a coluna visual fica temporariamente fixa enquanto cada passo recebe destaque conforme entra em vista.

### 4. Formatos — transição A: aproximação do fundo

- Cards de oferta acompanham o painel; o primeiro recebe uma escala ligeiramente maior no foco.
- Uma linha rosa pink faz a passagem entre cartões.
- Reveal staggered nos cards, disparado ao entrar na viewport.

### 5. Para você — transição B: descida de cima para baixo

- As etiquetas de contexto descem em sequência e as linhas de conexão aparecem com clip-path.
- No mobile, deslocamento e rotação são reduzidos para manter leitura.

### 6. FAQ / CTA — transição A: aproximação do fundo

- O bloco de dúvidas entra com a mesma lógica de painel recuado, mas com amplitude menor.
- O CTA final possui microinteração de seta e um brilho rosa pink sutil no press/hover.

## Fallbacks

- `prefers-reduced-motion: reduce` remove transforms, parallax, reveals e flutuações; a página fica estática e integral.
- Sem JavaScript, o CSS mantém opacidade 1 e o conteúdo no fluxo.
- Em telas menores de 720px, o controlador preserva somente pequenas variações de escala e deslocamento.
