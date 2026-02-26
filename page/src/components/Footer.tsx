import React from 'react'

const footerServices = [
    'Servicio de Grúa',
    'Remolque de Autos',
    'Servicio de Carretera',
    'Cambio de Neumáticos',
    'Servicios de Baterías',
    'Autos Chatarras',
    'Dinero por Autos Chatarras',
]

const marqueeItems = ['¡Hacemos el trabajo pesado por ti!', 'Solicita nuestra ayuda ahora mismo']

const Footer: React.FC = () => {
    return (
        <footer className="footer" id="contacto">
            <div className="footer-marquee">
                <div className="marquee-container">
                    <div className="marquee-content">
                        {[...marqueeItems, ...marqueeItems].map((text, i) => (
                            <React.Fragment key={i}>
                                <span className="marquee-text">{text}</span>
                                <span className="marquee-separator">•</span>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-about">
                            <img src="/logo.png" alt="Gruas Hernandez LLC" className="footer-logo" />
                            <p className="footer-description">
                                ¡Llámanos Ahora! - ¡Servicio de Grúa 24/7 a tu disposición!
                                No esperes más, estamos listos para ayudarte.
                            </p>
                            <div className="footer-social">
                                <a href="https://www.facebook.com/people/Gruas-Hernandez" target="_blank" rel="noopener noreferrer" className="social-link">
                                    <i className="fab fa-facebook-f"></i>
                                </a>
                            </div>
                        </div>

                        <div className="footer-services">
                            <h3 className="footer-title">Servicios</h3>
                            <ul className="footer-links">
                                {footerServices.map((service) => (
                                    <li key={service}>
                                        <a href="#servicios" onClick={(e) => {
                                            e.preventDefault()
                                            const el = document.querySelector('#servicios')
                                            if (el) {
                                                const h = document.querySelector('.header') as HTMLElement
                                                window.scrollTo({ top: (el as HTMLElement).offsetTop - (h?.offsetHeight || 160), behavior: 'smooth' })
                                            }
                                        }}>{service}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h3 className="footer-title">Detalles de contactos</h3>
                            <div className="contact-info">
                                <div className="contact-item">
                                    <i className="fas fa-clock"></i>
                                    <span>Disponibles 24-7</span>
                                </div>
                                <div className="contact-item">
                                    <i className="fas fa-phone"></i>
                                    <a href="tel:651-338-2428">651-338-2428</a>
                                </div>
                                <div className="contact-item">
                                    <i className="fas fa-envelope"></i>
                                    <a href="mailto:gruashernandezllc@gmail.com">gruashernandezllc@gmail.com</a>
                                </div>
                                <div className="contact-item">
                                    <i className="fas fa-map-marker-alt"></i>
                                    <span>St Paul, MN 55109, EE. UU.</span>
                                </div>
                                <div className="contact-item">
                                    <i className="fas fa-wallet"></i>
                                    <span>Zelle, Venmo, Cash App, Efectivo</span>
                                </div>
                            </div>
                        </div>

                        <div className="footer-map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2822.7806761080233!2d-93.2982646!3d44.9537029!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDU3JzEzLjMiTiA5M8KwMTcnNTMuOCJX!5e0!3m2!1sen!2sus!4v1635959404807!5m2!1sen!2sus"
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                title="Ubicación Gruas Hernandez LLC"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>© 2025 Gruas Hernandez LLC. Todos los derechos reservados.</p>
                        <div className="footer-bottom-links">
                            <a href="https://socialwebdigitalsolution.com/" target="_blank" rel="noopener noreferrer">Privacidad</a>
                            <a href="https://socialwebdigitalsolution.com/" target="_blank" rel="noopener noreferrer">Términos</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
