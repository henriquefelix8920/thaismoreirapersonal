import { useEffect, useRef, useState } from 'react'

const INSTAGRAM_URL = 'https://www.instagram.com/thaismoreirapersonal/'
const OBJECTS = {
  halter: '/images/objects/halter.webp',
  kettlebell: '/images/objects/kettlebell.webp',
  cronometro: '/images/objects/cronometro.webp',
  garrafa: '/images/objects/garrafa.webp',
  corda: '/images/objects/corda.webp',
  faixa: '/images/objects/faixa-elastica.webp',
  tenis: '/images/objects/tenis.webp',
  prancheta: '/images/objects/prancheta.webp',
}

const services = [
  {
    number: '01',
    eyebrow: 'Acompanhamento',
    title: 'Consultoria semipresencial',
    text: 'Um plano de treino pensado para a sua rotina, com direção para você saber o que fazer e presença para não caminhar no escuro.',
    detail: 'Para quem precisa de autonomia com suporte.',
    icon: 'prancheta',
  },
  {
    number: '02',
    eyebrow: 'Proximidade',
    title: 'Personal trainer',
    text: 'Treinar com atenção muda a experiência. O movimento fica mais consciente, o plano mais ajustado e a constância mais possível.',
    detail: 'Para quem quer acompanhamento de perto.',
    icon: 'halter',
  },
  {
    number: '03',
    eyebrow: 'Clareza',
    title: 'Avaliação física',
    text: 'Antes de acelerar, vale entender o ponto de partida. Uma leitura mais clara ajuda a transformar intenção em próximos passos.',
    detail: 'Para quem quer começar com direção.',
    icon: 'cronometro',
  },
]

const steps = [
  {
    number: '01',
    title: 'Entender',
    text: 'A sua rotina, seus objetivos e o momento que você está vivendo entram na conversa antes do treino.',
  },
  {
    number: '02',
    title: 'Orientar',
    text: 'O plano ganha forma com exercícios e escolhas que fazem sentido para o seu corpo e para o seu tempo.',
  },
  {
    number: '03',
    title: 'Sustentar',
    text: 'Acompanhamento é criar espaço para ajustar a rota sem transformar cada desvio em motivo para desistir.',
  },
]

const audiences = [
  ['01', 'Sua agenda vive mudando', 'Você quer treinar, mas precisa de um plano que não dependa de uma semana perfeita.'],
  ['02', 'Você está recomeçando', 'Depois de muitas tentativas, procura uma forma mais gentil e consistente de continuar.'],
  ['03', 'Falta direção', 'Você até se movimenta, mas sente que poderia aproveitar melhor o seu esforço com orientação.'],
]

const faqs = [
  ['Como funciona a consultoria semipresencial?', 'A consultoria combina orientação e acompanhamento para que o treino faça sentido dentro da sua rotina. O primeiro passo é conversar sobre o seu momento e entender qual formato de acompanhamento se encaixa melhor.'],
  ['Preciso estar em uma cidade específica?', 'O formato ideal depende do serviço e da forma de acompanhamento escolhida. Fale pelo Instagram para confirmar a disponibilidade e o formato indicado para você.'],
  ['Nunca treinei. Posso começar?', 'Sim. Começar não exige saber tudo antes. A avaliação e a conversa inicial ajudam a transformar o primeiro passo em um caminho possível, com orientação.'],
  ['E se eu já tiver parado várias vezes?', 'O método não parte da ideia de uma rotina perfeita. A proposta é entender o que cabe agora e construir consistência a partir da vida real.'],
]

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.14 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </div>
  )
}

function useSceneMotion() {
  const sceneRefs = useRef([])
  const progressRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const viewport = window.innerHeight
      sceneRefs.current.forEach((node) => {
        if (!node) return
        const rect = node.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const distance = Math.abs(viewport / 2 - center)
        const focus = Math.max(0, Math.min(1, 1 - distance / (viewport * 0.9)))
        node.style.setProperty('--focus', focus.toFixed(3))
        node.classList.toggle('is-near', focus > 0.15)
      })
      if (progressRef.current) {
        const total = document.documentElement.scrollHeight - viewport
        const progress = total > 0 ? window.scrollY / total : 0
        progressRef.current.style.setProperty('--page-progress', progress.toFixed(3))
      }
      frame = window.requestAnimationFrame(update)
    }
    frame = window.requestAnimationFrame(update)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const registerScene = (node) => {
    if (node && !sceneRefs.current.includes(node)) sceneRefs.current.push(node)
  }

  return { registerScene, progressRef }
}

function App() {
  const { registerScene, progressRef } = useSceneMotion()
  const [activeFaq, setActiveFaq] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    setPointer({ x, y })
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell" ref={progressRef}>
      <header className={`site-header ${menuOpen ? 'menu-is-open' : ''}`}>
        <a className="wordmark" href="#inicio" onClick={closeMenu} aria-label="Thaís Moreira Personal, início">
          <span className="wordmark-mark">T<span className="wordmark-dot">.</span></span>
          <span className="wordmark-text">Thaís Moreira<small>personal trainer</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((state) => !state)}>
          <span />
          <span />
        </button>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#metodo" onClick={closeMenu}>Método</a>
          <a href="#formatos" onClick={closeMenu}>Formatos</a>
          <a href="#para-voce" onClick={closeMenu}>Para você</a>
          <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
          <a className="nav-cta" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>Falar no Instagram <img className="micro-object micro-object-xs" src={OBJECTS.prancheta} alt="" /></a>
        </nav>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero scene-panel scene-hero" ref={registerScene} data-motion="depth">
          <div className="hero-grain" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <Reveal className="eyebrow"><span className="eyebrow-line" /> Consultoria de treino semipresencial</Reveal>
              <Reveal className="hero-title-wrap" delay={100}>
                <h1>O seu corpo<br /><em>não precisa</em><br />de uma vida perfeita.</h1>
              </Reveal>
              <Reveal className="hero-support" delay={220}>
                <p>Precisa de um plano que acompanhe a vida real — e de alguém que ajude você a continuar.</p>
                <div className="hero-actions">
                  <a className="button button-primary" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Começar uma conversa <img className="micro-object micro-object-sm" src={OBJECTS.tenis} alt="" /></a>
                  <a className="text-link" href="#metodo">Conhecer o método <img className="micro-object micro-object-sm" src={OBJECTS.faixa} alt="" /></a>
                </div>
              </Reveal>
            </div>

            <div className="hero-visual" onPointerMove={handlePointerMove} style={{ '--pointer-x': pointer.x, '--pointer-y': pointer.y }} aria-label="Thaís Moreira correndo ao ar livre" role="img">
              <div className="hero-visual-note note-top">MOVIMENTO<br /><strong>com sentido</strong></div>
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-orbit orbit-three" />
              <div className="hero-axis axis-vertical" />
              <div className="hero-axis axis-horizontal" />
              <div className="hero-photo-frame">
                <div className="hero-photo-wash" />
                <img src="/images/thais-correndo.webp" alt="Thaís Moreira correndo em um parque" />
                <div className="hero-photo-caption"><span>01 / presença</span><strong>ritmo real</strong></div>
              </div>
              <div className="hero-visual-note note-bottom">CREF8762<br /><strong>THAÍS MOREIRA</strong></div>
              <div className="hero-stamp">ESTILO DE VIDA<br /><b>QUE MUDA O CORPO</b></div>
            </div>
          </div>
          <div className="hero-scroll-note"><span className="scroll-line" /> role para descobrir</div>
        </section>

        <div className="ticker" aria-label="Mensagem da marca">
          <div className="ticker-track"><span>ESTILO DE VIDA QUE MUDA O CORPO</span><img className="ticker-object" src={OBJECTS.corda} alt="" /><span>ESTILO DE VIDA QUE MUDA O CORPO</span><img className="ticker-object" src={OBJECTS.corda} alt="" /><span>ESTILO DE VIDA QUE MUDA O CORPO</span><img className="ticker-object" src={OBJECTS.corda} alt="" /></div>
        </div>

        <section className="section scene-panel scene-light" ref={registerScene} data-motion="drop">
          <div className="container split-grid">
            <Reveal className="section-intro">
              <span className="section-index">01 / o ponto de partida</span>
              <h2>Você não precisa <em>recomeçar</em> toda segunda.</h2>
            </Reveal>
            <div className="problem-copy">
              <Reveal delay={100}><p className="lead">Entre uma semana cheia, uma pausa inesperada e aquela sensação de “agora vai”, o treino costuma virar mais uma cobrança.</p></Reveal>
              <Reveal delay={180}><p>Mas consistência não nasce de encaixar uma rotina ideal. Nasce quando o movimento encontra espaço na rotina que existe hoje.</p></Reveal>
              <Reveal delay={260} className="quote-mark"><span>“</span><p>O plano certo não pesa mais.<br /><strong>Ele organiza o caminho.</strong></p></Reveal>
            </div>
          </div>
          <div className="signal-row container">
            <Reveal delay={100}><div className="signal"><span>01</span><strong>sem tempo</strong><small>A agenda pede adaptação.</small></div></Reveal>
            <Reveal delay={180}><div className="signal"><span>02</span><strong>sem direção</strong><small>O esforço pede clareza.</small></div></Reveal>
            <Reveal delay={260}><div className="signal"><span>03</span><strong>sem constância</strong><small>O recomeço pede suporte.</small></div></Reveal>
          </div>
        </section>

        <section id="metodo" className="section method-section scene-panel scene-dark" ref={registerScene} data-motion="depth">
          <div className="method-ambient ambient-a" aria-hidden="true" />
          <div className="method-ambient ambient-b" aria-hidden="true" />
          <div className="container method-grid">
            <div className="method-sticky">
              <Reveal className="section-intro">
                <span className="section-index light-index">02 / o método</span>
                <h2>Um plano que <em>muda com você.</em></h2>
                <p className="dark-intro">A proposta é simples: olhar para o seu momento com atenção e transformar intenção em ação possível.</p>
              </Reveal>
              <div className="method-dial" aria-hidden="true"><span>THAÍS<br />MOREIRA</span><b><img src={OBJECTS.faixa} alt="" /></b></div>
            </div>
            <div className="step-list">
              {steps.map((step, index) => (
                <Reveal className="step" delay={index * 120} key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                  <span className="step-arrow"><img className="micro-object micro-object-sm" src={OBJECTS.tenis} alt="" /></span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="formatos" className="section scene-panel scene-light formats-section" ref={registerScene} data-motion="drop">
          <div className="container">
            <div className="section-heading-row">
              <Reveal className="section-intro"><span className="section-index">03 / como posso ajudar</span><h2>Escolha o próximo <em>movimento.</em></h2></Reveal>
              <Reveal className="heading-aside" delay={140}><p>Três caminhos para começar com mais clareza. A conversa inicial ajuda a encontrar o formato mais coerente para a sua rotina.</p></Reveal>
            </div>
            <div className="service-list">
              {services.map((service, index) => (
                <Reveal className={`service-card ${index === 1 ? 'service-card-featured' : ''}`} delay={index * 100} key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <div className="service-content"><span className="service-eyebrow">{service.eyebrow}</span><h3>{service.title}</h3><p>{service.text}</p><small>{service.detail}</small></div>
                  <span className="service-link"><img className="micro-object micro-object-md" src={OBJECTS[service.icon]} alt="" /></span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="para-voce" className="section scene-panel scene-coral audience-section" ref={registerScene} data-motion="depth">
          <div className="container audience-grid">
            <div className="audience-showcase">
              <Reveal className="section-intro"><span className="section-index coral-index">04 / talvez seja você</span><h2>O treino pode caber no seu <em>agora.</em></h2><a className="button button-dark" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Conversar sobre o meu momento <img className="micro-object micro-object-sm" src={OBJECTS.garrafa} alt="" /></a></Reveal>
              <Reveal className="couple-photo" delay={160}><img src="/images/thais-casal.webp" alt="Thaís Moreira e seu marido em um momento de movimento ao ar livre" /><span>vida em movimento <b><img className="micro-object micro-object-xs" src={OBJECTS.garrafa} alt="" /></b></span></Reveal>
            </div>
            <div className="audience-list">
              {audiences.map(([number, title, text], index) => (
                <Reveal className="audience-item" delay={index * 120} key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><b><img className="micro-object micro-object-sm" src={OBJECTS.kettlebell} alt="" /></b></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="duvidas" className="section scene-panel scene-light faq-section" ref={registerScene} data-motion="drop">
          <div className="container faq-grid">
            <Reveal className="section-intro"><span className="section-index">05 / antes de começar</span><h2>Algumas respostas para você <em>seguir.</em></h2><p>Se a sua dúvida não estiver aqui, o melhor caminho é conversar diretamente pelo Instagram.</p></Reveal>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => {
                const isOpen = activeFaq === index
                return <Reveal className={`faq-item ${isOpen ? 'is-open' : ''}`} delay={index * 70} key={question}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setActiveFaq(isOpen ? null : index)}><span>{question}</span><b><img className={`micro-object micro-object-sm ${isOpen ? 'is-active' : ''}`} src={isOpen ? OBJECTS.kettlebell : OBJECTS.cronometro} alt="" /></b></button>
                  <div className="faq-answer" aria-hidden={!isOpen}><p>{answer}</p></div>
                </Reveal>
              })}
            </div>
          </div>
        </section>

        <section className="final-cta scene-panel scene-dark" ref={registerScene} data-motion="depth">
          <div className="cta-ring ring-large" aria-hidden="true" /><div className="cta-ring ring-small" aria-hidden="true" />
          <div className="container final-cta-inner">
            <Reveal><span className="section-index light-index">06 / seu próximo passo</span><h2>Comece pelo que é <em>possível.</em></h2><p>Uma conversa pode ser o espaço entre querer mudar e finalmente encontrar um caminho que faça sentido.</p><a className="button button-coral" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Falar com Thaís no Instagram <img className="micro-object micro-object-sm" src={OBJECTS.prancheta} alt="" /></a></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid"><a className="wordmark footer-wordmark" href="#inicio"><span className="wordmark-mark">T<span className="wordmark-dot">.</span></span><span className="wordmark-text">Thaís Moreira<small>personal trainer</small></span></a><p>Estilo de vida que muda o corpo.</p><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram <img className="micro-object micro-object-xs" src={OBJECTS.tenis} alt="" /></a><span className="footer-legal">CREF8762 · © {new Date().getFullYear()}</span></div>
      </footer>
    </div>
  )
}

export default App
