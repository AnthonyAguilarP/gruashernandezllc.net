import React from 'react'

const marqueeText = [
    '¿Necesitas remolque o asistencia en carretera?',
    '¡Contáctanos ahora y recibe atención rápida y profesional!',
    'Servicio 24/7 disponible',
]

const MarqueeSection: React.FC = () => {
    // Duplicate for seamless loop
    const items = [...marqueeText, ...marqueeText]

    return (
        <section className="marquee-section">
            <div className="marquee-container">
                <div className="marquee-content">
                    {items.map((text, i) => (
                        <React.Fragment key={i}>
                            <span className="marquee-text">{text}</span>
                            <span className="marquee-separator">•</span>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MarqueeSection
