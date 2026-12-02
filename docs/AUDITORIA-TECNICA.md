# Auditoria técnica — Thaís Moreira Personal

**Data:** 2 de dezembro de 2026  
**Escopo:** repositório React + Vite, interface de uma página e configuração de hospedagem Vercel disponível na integração.

## Resumo executivo

O projeto é uma landing page de página única. Não há checkout, login, carrinho, API, banco de dados ou formulários próprios no código analisado. Os fluxos críticos são navegação por âncoras, FAQ e encaminhamento ao WhatsApp.

As correções de código desta auditoria estão na branch `audit-prelaunch` para revisão e teste em preview. A branch `main` está conectada à produção no Vercel; commits nela acionam deploy automático.

## O que foi corrigido nesta rodada

- Menu adaptativo em tablets: entre 641 e 920 px os links não ficam mais ocultos sem um botão para abri-los.
- Menu com semântica `aria-controls`, estado `aria-expanded`, fechamento com Escape e devolução do foco ao botão.
- FAQ com regiões identificadas e relações `aria-controls` / `aria-labelledby`.
- Links externos em nova aba com `rel="noopener noreferrer"`.
- Controlador de animação de rolagem: substituído loop contínuo de `requestAnimationFrame` por atualizações agendadas em rolagem/redimensionamento.
- Movimento do hero: propriedades CSS atualizadas sem provocar renderização React a cada evento de ponteiro; valores iniciais definidos.
- Oito objetos decorativos passaram das imagens PNG para WebP. Os WebP usados somam cerca de 292 KB; os PNG equivalentes somavam cerca de 22,8 MB.
- Foto principal priorizada no carregamento; foto secundária com lazy loading.
- Preconnect e carregamento explícito das fontes; metadados Open Graph e Twitter adicionados.
- `robots.txt` adicionado.
- Página personalizada `404.html` adicionada.
- Headers de segurança de resposta adicionados em `vercel.json`.
- Dependências de produção fixadas em versões exatas; script estático `npm run audit` e workflow GitHub Actions incluídos.

## Resultado por área

### 1. Funcionalidade e conteúdo

**Verificado por inspeção estática:** uma página principal; uma tag H1; os links internos do menu correspondem a IDs presentes; FAQ controlado por estado; CTAs encaminham ao mesmo link wa.me.

**Não aplicável ao código existente:** checkout, login, carrinho, busca, filtros, agendamento interno, download e integrações CRM.

**Pendente de confirmação do responsável:** validar o número de WhatsApp codificado no link e o CREF exibido no rodapé. Não há formulário próprio para testar envio, e-mail ou anti-spam. Não foi feita uma interação real com o WhatsApp.

### 2. Responsividade

Foi identificada e corrigida uma falha de navegação em larguras tablet (641–920 px). As folhas de estilo possuem regras específicas para larguras até 920 px e 640 px.

**Testado em Chromium/Playwright:** larguras 320, 375, 414, 768, 920, 1024, 1280, 1440 e 1920 px; orientações retrato e paisagem em 375×375, 844×375, 768×1024 e 1024×768. Não houve rolagem horizontal. O menu abriu em 320, 375, 414, 768 e 920 px, exibiu os links, fechou com Escape e devolveu o foco ao botão. FAQ foi aberto com sucesso. As 26 instâncias de imagens presentes na página carregaram. Nenhum erro de console, requisição falha ou resposta HTTP 4xx/5xx foi observado no fluxo testado.

**Ainda pendente:** teste em dispositivos físicos, zoom do navegador, teclado virtual e validação nos navegadores Safari, Firefox e Edge.

### 3. Performance e Core Web Vitals

Otimizações estáticas realizadas: uso das versões WebP dos oito objetos, lazy loading da foto abaixo da dobra, prioridade/preload da foto do hero, preconnect de fontes e remoção de `@import` de fontes do CSS. O loop perpétuo de animação foi removido.

**Lighthouse local (Chromium headless, prévia):**

| Categoria | Mobile | Desktop |
|---|---:|---:|
| Performance | 90 | 99 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 92 | 92 |
| SEO | 66 | 66 |

| Métrica | Mobile | Desktop |
|---|---:|---:|
| FCP | 1,6 s | 0,5 s |
| LCP | 3,5 s | 0,8 s |
| TBT | 90 ms | 20 ms |
| CLS | 0,00 | 0,00 |
| Speed Index | 1,8 s | 0,9 s |

O teste móvel apontou oportunidades estimadas de cerca de 771 ms em redirecionamentos e 150 ms em JavaScript não utilizado. Parte do tempo de redirecionamento é efeito do acesso temporário protegido da prévia, não uma medição do domínio público.

**PageSpeed Insights oficial:** a API respondeu HTTP 429 porque a quota diária do projeto usado para a consulta está configurada em zero. Por isso, as notas acima são do Lighthouse local e não devem ser chamadas de notas PSI. Não houve medição de INP de campo/CrUX: a prévia protegida e marcada como noindex não fornece dados públicos representativos de usuários reais. 

**Limitações que afetam a interpretação:** o Vercel injeta `X-Robots-Tag: noindex` em prévias; isso explica a auditoria Lighthouse de indexabilidade e parte da nota SEO 66. O Vercel também injeta `vercel.live/_next-live/feedback/feedback.js`; a CSP do site bloqueia esse script de preview, e o Lighthouse registra esse bloqueio em erros de console/Issues, reduzindo a nota de boas práticas. Não se recomenda afrouxar a CSP para esse script de diagnóstico. Os scores de SEO e boas práticas precisam ser repetidos no domínio público, sem o wrapper de preview.

### 4. SEO técnico

- Documento em português do Brasil (`lang="pt-BR"`), title e meta description definidos.
- Uma tag H1 e hierarquia de títulos conferidas por inspeção.
- Open Graph e Twitter Cards básicos adicionados.
- Favicon SVG e `robots.txt` presentes.
- Página 404 marcada como `noindex, follow`; verificada com resposta HTTP 404 e identidade visual própria.
- `robots.txt` e favicon verificados com HTTP 200.

**Lighthouse na prévia:** SEO 66, com falha de indexabilidade causada pelo header `X-Robots-Tag: noindex` injetado pela Vercel nos deployments de preview. Não deve ser tratado como resultado da futura versão pública.

**Pendente:** definir domínio público final antes de canonical, sitemap com URLs absolutas, imagem OG dedicada e envio ao Search Console/Bing Webmaster Tools. Não há hreflang porque há apenas português. Dados estruturados foram adiados para não inventar endereço, área de atendimento, dados legais ou avaliações.

### 5. Acessibilidade

Correções/recursos encontrados: idioma do documento, skip link, textos alternativos nas fotos, alt vazio nos objetos puramente decorativos, foco visível, suporte a redução de movimento, menu com Escape, botões de FAQ associados às respostas.

A paleta foi conferida numericamente nos principais pares: vinho sobre rosa pastel aproximadamente 7,05:1; rosa claro sobre vinho aproximadamente 13,60:1; vinho escuro de contraste sobre pink aproximadamente 4,84:1.

**Testado com axe-core (WCAG 2.1 A/AA + boas práticas):** zero violações automáticas em mobile (375 px) e desktop (1280 px), com 40 regras aprovadas em cada viewport. O primeiro passe encontrou duas violações (nome acessível do logo e landmark do CTA flutuante); ambas foram corrigidas e a segunda execução ficou sem violações. Navegação por teclado confirmou link skip visível no primeiro Tab, foco visível e acionamento por Enter até o conteúdo principal. Menu com Escape e FAQ também foram testados.

A verificação automática de contraste permaneceu como avaliação incompleta em alguns elementos, então zero violações axe não equivale a certificação WCAG. Ainda falta teste com leitor de tela (NVDA/VoiceOver/TalkBack) e validação manual de contraste nos estados fotográficos e interativos.

### 6. Segurança e privacidade

Headers adicionados no Vercel: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options e Permissions-Policy. Não foi encontrado backend, banco, área autenticada ou formulário próprio no repositório.

**Validado na prévia:** respostas HTTP incluem CSP, HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options e Permissions-Policy. CSP permite os endpoints Google Fonts necessários e não gerou erros de rede no Playwright. O workflow GitHub Actions concluiu `npm audit --audit-level=high`, auditoria estática e build com sucesso.

**Pendente:** repetir a validação no domínio público, revisar permissões da conta GitHub/Vercel, 2FA e configurações de backup; publicar política de privacidade com os dados reais do controlador e canal de contato. Não foi adicionado banner de cookies porque não há analytics ou tracker de terceiros no código examinado; reavaliar caso sejam instaladas ferramentas de rastreamento.

### 7. Analytics e monitoramento

Não foram encontrados scripts GA4 nem eventos de conversão no código. A consulta de erros de runtime da Vercel para os últimos sete dias não retornou erros.

**Pendente:** decidir ferramenta de analytics e configurar consentimento/eventos; configurar alertas externos de uptime e erros; criar/verificar Search Console e monitorar indexação. Ausência de erros no painel não substitui teste sintético nem monitoramento de disponibilidade.

### 8. Backup e publicação

O histórico Git oferece versionamento do código e a Vercel mantém histórico de deployments. Não há banco de dados no projeto. Não foi executado backup independente nem teste de restauração.

A Vercel identifica o projeto como produção e a implantação mais recente consultada estava em estado READY. A proteção SSO do projeto está habilitada para domínios Vercel padrão; não foi possível validar visualmente a página pelo acesso público. Não há domínio próprio anexado no projeto consultado.

**Pendente antes do go-live público:** escolher/anexar domínio final, decidir a política de proteção SSO, confirmar SSL/redirects no domínio, validar preview sem expor deployment protegido, executar smoke test desktop/mobile, PageSpeed/Lighthouse e backup externo. Não remover SSO nem criar links de compartilhamento sem autorização.

## Comandos de verificação

```bash
npm ci
npm run audit
npm run build
npm run preview
```

O workflow em `.github/workflows/quality.yml` executa instalação limpa, auditoria estática e build em pushes/PRs. Os resultados do workflow ainda precisam ser conferidos no GitHub Actions após a execução.

## Pendências que exigem o proprietário do site

1. Confirmar número WhatsApp e CREF.
2. Definir domínio público e destino do redirecionamento www/apex.
3. Decidir se SSO deve permanecer ativado no preview e no domínio público.
4. Fornecer informações reais para política de privacidade e dados estruturados (endereço/área de atendimento e contato, se aplicável).
5. Conectar Google Search Console/Bing e a ferramenta de analytics aprovada.
6. Aprovar execução dos testes visuais no preview e posterior merge para produção.


## Resultados de testes da prévia — 2 de dezembro de 2026

- **Deploy de teste:** Vercel Preview `audit-prelaunch`, deployment READY. SSO do projeto permaneceu ativado; um link temporário de prévia foi usado para as medições.
- **Playwright/Chromium:** oito larguras obrigatórias verificadas (320, 375, 414, 768, 1024, 1280, 1440 e 1920 px), além de 920 px. Zero overflow horizontal.
- **Orientação:** retrato e paisagem testados em 375×375, 844×375, 768×1024 e 1024×768; sem overflow.
- **Interações:** menu mobile, Escape, retorno de foco, skip link, FAQ e âncoras internas testados. CTA WhatsApp conferido estaticamente quanto ao destino e `noopener noreferrer`; não foi enviada mensagem.
- **Assets e erros:** 26 imagens carregadas, zero âncoras internas quebradas, zero erros de console, zero requisições falhas e zero respostas HTTP 4xx/5xx durante o fluxo automatizado.
- **Axe-core:** 0 violações em 375 px e 1280 px; 40 regras aprovadas por viewport. Verificação de contraste permaneceu incompleta em determinados elementos.
- **Lighthouse local:** performance 90 mobile / 99 desktop; acessibilidade 100/100; boas práticas 92/92; SEO 66/66. Métricas e limitações constam acima.
- **PageSpeed Insights:** API não executada devido à quota diária zero (HTTP 429); scores PSI oficiais não disponíveis nesta rodada.
- **404:** URL inexistente devolveu HTTP 404 com página personalizada. `robots.txt` e favicon devolveram HTTP 200.

A validação foi feita em Chromium de laboratório. Não representa teste em dispositivos físicos, leitores de tela, Safari/Firefox/Edge nem dados de campo (CrUX/INP). Repetir Lighthouse/PSI e verificar indexabilidade depois de anexar o domínio público e retirar a proteção de preview de acordo com a política de lançamento.
