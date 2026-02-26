import React from 'react'

const testimonials = [
    {
        text: '"El servicio de Gruas Hernandez LLC fue excelente. Llegaron rápidamente cuando mi auto se descompuso en la carretera. Los recomiendo 100%."',
        name: 'Carlos M.',
        role: 'Cliente Satisfecho',
    },
    {
        text: '"Gracias a Gruas Hernandez LLC, me deshice de un auto chatarra y recibí dinero en efectivo el mismo día. ¡Súper fácil!"',
        name: 'Lorena G.',
        role: 'Cliente Satisfecha',
    },
    {
        text: '"Tuve una emergencia con la batería de mi auto, y ellos me ayudaron en minutos. Muy profesionales y amables."',
        name: 'Juan R.',
        role: 'Cliente Satisfecho',
    },
]

const TestimonialsSection: React.FC = () => {
    return (
        <section className="testimonials section-padding">
            <div className="container">
                <div className="section-header text-center">
                    <span className="section-subtitle fade-in">Testimonios</span>
                    <h2 className="section-title">
                        <span>Opiniones de los </span>
                        <span className="highlight">clientes</span>
                    </h2>
                    <p className="section-description">
                        Recibimos tu llamada o mensaje las 24 horas del día. Nuestro equipo responderá
                        de manera inmediata, listo para brindarte la mejor solución.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t) => (
                        <div key={t.name} className="testimonial-card modern-testimonial">
                            <div className="testimonial-header">
                                <div className="testimonial-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <i key={i} className="fas fa-star"></i>
                                    ))}
                                </div>
                                <div className="quote-mark">
                                    <i className="fas fa-quote-right"></i>
                                </div>
                            </div>
                            <p className="testimonial-text">{t.text}</p>
                            <div className="testimonial-author">
                                <img src="/logo.png" alt={t.name} className="author-avatar" />
                                <div className="author-info">
                                    <h4 className="author-name">{t.name}</h4>
                                    <span className="author-role">{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TestimonialsSection
