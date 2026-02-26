import React from 'react'

const CTASection: React.FC = () => {
    return (
        <section className="cta section-padding">
            <div className="cta-background">
                <div className="cta-overlay"></div>
                <div className="cta-particles"></div>
            </div>
            <div className="container">
                <div className="cta-content">
                    <div className="cta-contact">
                        <a href="tel:651-338-2428" className="cta-phone pulse">
                            <i className="fas fa-phone"></i>
                        </a>
                        <div className="cta-info">
                            <span className="cta-label">¡LLAMANOS!</span>
                            <a href="tel:651-338-2428" className="cta-number">651-338-2428</a>
                        </div>
                    </div>
                    <div className="cta-text">
                        <h2 className="cta-title">
                            ¡Reserva Tu Servicio de Grúa <span className="highlight">Fácilmente</span>!
                        </h2>
                        <p className="cta-subtitle">No esperes más, estamos listos para ayudarte.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CTASection
