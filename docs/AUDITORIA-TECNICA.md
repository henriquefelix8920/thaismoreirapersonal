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

**Pendente:** teste visual real nos breakpoints 320, 375, 414, 768, 1024, 1280, 1440 e 1920 px, orientação retrato/paisagem, zoom e teclado virtual. Não foi possível executar navegador automatizado nesta sessão.

### 3. Performance e Core Web Vitals

Otimizações estáticas realizadas: uso das versões WebP dos oito objetos, lazy loading da foto abaixo da dobra, prioridade/preload da foto do hero, preconnect de fontes e remoção de `@import` de fontes do CSS. O loop perpétuo de animação foi removido.

**Sem medição:** não foram obtidas notas PageSpeed/Lighthouse nem medições de LCP, CLS ou INP. Não reportar pontuações até executar PageSpeed Insights e Lighthouse em ambiente público e navegador real. O peso total do diretório de assets ainda inclui as versões PNG originais não referenciadas; removê-las exige confirmar a política de retenção dos originais.

### 4. SEO técnico

- Documento em português do Brasil (`lang="pt-BR"`), title e meta description definidos.
- Uma tag H1 e hierarquia de títulos conferidas por inspeção.
- Open Graph e Twitter Cards básicos adicionados.
- Favicon SVG e `robots.txt` presentes.
- Página 404 marcada como `noindex, follow`.

**Pendente:** definir domínio público final antes de canonical, sitemap com URLs absolutas, imagem OG dedicada e envio ao Search Console/Bing Webmaster Tools. Não há hreflang porque há apenas português. Dados estruturados foram adiados para não inventar endereço, área de atendimento, dados legais ou avaliações.

### 5. Acessibilidade

Correções/recursos encontrados: idioma do documento, skip link, textos alternativos nas fotos, alt vazio nos objetos puramente decorativos, foco visível, suporte a redução de movimento, menu com Escape, botões de FAQ associados às respostas.

A paleta foi conferida numericamente nos principais pares: vinho sobre rosa pastel aproximadamente 7,05:1; rosa claro sobre vinho aproximadamente 13,60:1; vinho escuro de contraste sobre pink aproximadamente 4,84:1.

**Pendente:** auditoria visual completa de todos os estados, teste com leitor de tela (NVDA/VoiceOver/TalkBack) e navegação manual por teclado em navegador real. As imagens com legendas receberam camada de fundo para aumentar a legibilidade, mas fotografias variáveis exigem validação visual.

### 6. Segurança e privacidade

Headers adicionados no Vercel: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options e Permissions-Policy. Não foi encontrado backend, banco, área autenticada ou formulário próprio no repositório.

**Pendente:** validar os headers efetivos na resposta HTTP do domínio público; executar `npm audit`/SCA após instalação das dependências; revisar permissões da conta GitHub/Vercel, 2FA e configurações de backup; publicar política de privacidade com os dados reais do controlador e canal de contato. Não foi adicionado banner de cookies porque não há analytics ou tracker de terceiros no código examinado; reavaliar caso sejam instaladas ferramentas de rastreamento.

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
