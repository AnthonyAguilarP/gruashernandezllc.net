import React, { useEffect, useRef, useState } from 'react'

const AboutSection: React.FC = () => {
    const [counted, setCounted] = useState(false)
    const [count, setCount] = useState(0)
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !counted) {
                    setCounted(true)
                    let start = 0
                    const end = 15
                    const duration = 2000
                    const step = duration / end
                    const timer = setInterval(() => {
                        start++
                        setCount(start)
                        if (start >= end) clearInterval(timer)
                    }, step)
                }
            },
            { threshold: 0.3 }
        )
        if (sectionRef.current) observer.observe(sectionRef.current)
        return () => observer.disconnect()
    }, [counted])

    return (
        <section className="about section-padding" id="empresa" ref={sectionRef}>
            <div className="container">
                <div className="about-content">
                    <div className="about-images">
                        <div className="about-img-main">
                            <img src="/1.jpg" alt="Gruas Hernandez LLC" className="reveal-img" />
                            <div className="img-overlay"></div>
                        </div>
                        <div className="about-img-secondary">
                            <img src="/2.jpg" alt="Servicio de Grúa" className="reveal-img" />
                        </div>
                        <div className="experience-badge">
                            <div className="experience-number">{counted ? count : 0}</div>
                            <div className="experience-plus">+</div>
                            <p>Años de experiencia</p>
                        </div>
                        <div className="decorative-elements">
                            <div className="dot-pattern"></div>
                            <div className="geometric-shape"></div>
                        </div>
                    </div>

                    <div className="about-text">
                        <div className="section-header">
                            <span className="section-subtitle fade-in">En St Paul, MN 55109</span>
                            <h2 className="section-title fade-in">
                                <span>Gruas Hernandez </span>
                                <span className="highlight">LLC</span>
                            </h2>
                        </div>

                        <div className="about-description fade-in">
                            <p className="quote">
                                <i className="fas fa-quote-left quote-icon"></i>
                                Cada servicio que ofrezco está respaldado por la experiencia y el conocimiento
                                necesarios para garantizar que tu vehículo esté en buenas manos.
                            </p>
                        </div>

                        <div className="about-text-content fade-in">
                            <p>Nos comprometemos a brindar un servicio <strong>rápido, eficiente y honesto</strong>.
                                Con 15 años de experiencia, trabajamos incansablemente para garantizar que cada cliente
                                reciba el mejor trato posible, independientemente de la hora o las circunstancias.</p>
                            <p>Cada vehículo es tratado como si fuera nuestro, y cada cliente como parte de nuestra familia.</p>
                        </div>

                        <div className="about-features fade-in">
                            <div className="feature-item">
                                <i className="fas fa-shield-alt"></i>
                                <span>Servicio Confiable</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-clock"></i>
                                <span>Disponible 24/7</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-award"></i>
                                <span>15+ Años Experiencia</span>
                            </div>
                        </div>

                        <div className="about-actions fade-in">
                            <a href="#galeria" className="btn btn-primary" onClick={(e) => {
                                e.preventDefault()
                                const el = document.querySelector('#galeria')
                                if (el) {
                                    const h = document.querySelector('.header') as HTMLElement
                                    window.scrollTo({ top: (el as HTMLElement).offsetTop - (h?.offsetHeight || 160), behavior: 'smooth' })
                                }
                            }}>
                                <span>Ver Galería</span>
                                <i className="fas fa-arrow-right"></i>
                            </a>
                            <a href="tel:651-338-2428" className="btn btn-outline">
                                <i className="fas fa-phone"></i>
                                <span>Llamar Ahora</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection
