import React, { useState, useEffect, useRef, useCallback } from 'react'

interface Slide {
    bg: string
    badge: { icon: string; text: string }
    title: string[]
    highlight: number
    text: React.ReactNode
    action: { href: string; label: string; icon: string }
    contact: { href: string; icon: string; label: string; sub: string }
    stats: Array<{ number: string; suffix?: string; label: string }>
}

const slides: Slide[] = [
    {
        bg: '/hero.png',
        badge: { icon: 'fas fa-map-marker-alt', text: 'En St Paul, MN 55109' },
        title: ['Gruas', 'Hernandez', 'LLC'],
        highlight: 1,
        text: (<>Nos enorgullece ofrecer servicios <strong>rápidos, confiables y profesionales</strong>. Sabemos lo estresante que puede ser quedarse varado en la carretera</>),
        action: { href: '#empresa', label: 'Conocer Más', icon: 'fas fa-arrow-right' },
        contact: { href: 'tel:651-338-2428', icon: 'fas fa-phone', label: '¡Llámanos ahora!', sub: '651-338-2428' },
        stats: [
            { number: '15', suffix: '+', label: 'Años' },
            { number: '24/7', label: 'Disponible' },
            { number: '100', suffix: '%', label: 'Confiable' },
        ],
    },
    {
        bg: '/hero2.png',
        badge: { icon: 'fas fa-credit-card', text: 'Zelle, Venmo, Cash App, Efectivo' },
        title: ['+15 años de', 'experiencia', 'en el sector'],
        highlight: 1,
        text: (<>Estamos disponibles <strong>las 24 horas del día, los 7 días de la semana</strong>, ¡para ayudarte cuando más lo necesites!</>),
        action: { href: '#galeria', label: 'Ver Galería', icon: 'fas fa-images' },
        contact: { href: 'mailto:gruashernandezllc@gmail.com', icon: 'fas fa-envelope', label: '¡Contáctanos!', sub: 'Email' },
        stats: [
            { number: 'Variados', label: 'Servicios' },
            { number: 'MN', label: 'Minnesota' },
            { number: '★★★★★', label: 'Calidad' },
        ],
    },
]

const HeroSection: React.FC = () => {
    const [current, setCurrent] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const showSlide = useCallback((index: number) => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrent(index)
        setTimeout(() => setIsAnimating(false), 1000)
    }, [isAnimating])

    const next = useCallback(() => {
        showSlide((current + 1) % slides.length)
    }, [current, showSlide])

    const prev = useCallback(() => {
        showSlide((current - 1 + slides.length) % slides.length)
    }, [current, showSlide])

    const startInterval = useCallback(() => {
        intervalRef.current = setInterval(() => {
            setCurrent(c => (c + 1) % slides.length)
        }, 7000)
    }, [])

    const stopInterval = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current)
    }, [])

    useEffect(() => {
        startInterval()
        return stopInterval
    }, [startInterval, stopInterval])

    const smoothScroll = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (href.startsWith('#')) {
            e.preventDefault()
            const el = document.querySelector(href)
            if (el) {
                const header = document.querySelector('.header') as HTMLElement
                const offset = header ? header.offsetHeight : 160
                window.scrollTo({ top: (el as HTMLElement).offsetTop - offset, behavior: 'smooth' })
            }
        }
    }

    return (
        <section className="hero" id="inicio" onMouseEnter={stopInterval} onMouseLeave={startInterval}>
            <div className="hero-background">
                <div className="hero-particles"></div>
                <div className="hero-gradient"></div>
                <div className="animated-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
            </div>

            <div className="hero-slider">
                {slides.map((slide, i) => (
                    <div
                        key={i}
                        className={`hero-slide${i === current ? ' active' : ''}`}
                        style={{ '--bg-image': `url(${slide.bg})` } as React.CSSProperties}
                    >
                        <div className="container">
                            <div className="hero-content">
                                <div className="hero-badge">
                                    <i className={slide.badge.icon}></i>
                                    <span>{slide.badge.text}</span>
                                </div>
                                <h1 className="hero-title">
                                    {slide.title.map((line, li) => (
                                        <span key={li} className={`title-line${li === slide.highlight ? ' highlight' : ''}`}>{line}</span>
                                    ))}
                                </h1>
                                <p className="hero-text">{slide.text}</p>
                                <div className="hero-actions">
                                    <a href={slide.action.href} className="btn btn-primary hero-btn" onClick={smoothScroll(slide.action.href)}>
                                        <span>{slide.action.label}</span>
                                        <i className={slide.action.icon}></i>
                                    </a>
                                    <div className="hero-contact">
                                        <a href={slide.contact.href} className="contact-btn pulse">
                                            <i className={slide.contact.icon}></i>
                                        </a>
                                        <div className="contact-info-hero">
                                            <span className="contact-label">{slide.contact.label}</span>
                                            <span className="contact-number">{slide.contact.sub}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="hero-stats">
                                    {slide.stats.map((stat, si) => (
                                        <div key={si} className="stat-item-hero">
                                            <span className="stat-number-hero">{stat.number}</span>
                                            {stat.suffix && <span className="stat-plus">{stat.suffix}</span>}
                                            <span className="stat-label-hero">{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="hero-controls">
                <button className="hero-nav-btn hero-prev" id="heroPrev" onClick={() => { prev(); stopInterval(); startInterval() }}>
                    <i className="fas fa-chevron-left"></i>
                </button>
                <div className="hero-indicators">
                    {slides.map((_, i) => (
                        <span
                            key={i}
                            className={`indicator${i === current ? ' active' : ''}`}
                            data-slide={i}
                            onClick={() => { showSlide(i); stopInterval(); startInterval() }}
                        ></span>
                    ))}
                </div>
                <button className="hero-nav-btn hero-next" id="heroNext" onClick={() => { next(); stopInterval(); startInterval() }}>
                    <i className="fas fa-chevron-right"></i>
                </button>
            </div>

            <div className="scroll-indicator">
                <div className="scroll-text">Desliza para explorar</div>
                <div className="scroll-arrow">
                    <i className="fas fa-chevron-down"></i>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
