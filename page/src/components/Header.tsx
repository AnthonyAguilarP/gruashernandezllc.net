import React from 'react'

interface HeaderProps {
    scrolled: boolean
    onMobileMenuOpen: () => void
}

const services = [
    { href: '#servicios', label: 'Servicio de Grúa', emoji: '🚛' },
    { href: '#servicios', label: 'Remolque de Autos', emoji: '🚗' },
    { href: '#servicios', label: 'Servicio de Carretera', emoji: '🛣️' },
    { href: '#servicios', label: 'Cambio de Neumáticos', emoji: '🛞' },
    { href: '#servicios', label: 'Servicios de Baterías', emoji: '🔋' },
    { href: '#servicios', label: 'Autos Chatarras', emoji: '🚙' },
    { href: '#servicios', label: 'Dinero por Autos Chatarras', emoji: '💰' },
]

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

const Header: React.FC<HeaderProps> = ({ scrolled, onMobileMenuOpen }) => {
    return (
        <header className={`header${scrolled ? ' scrolled' : ''}`} id="header">
            <div className="header-top">
                <div className="container">
                    <div className="header-top-content">
                        <div className="contact-info">
                            <span className="contact-item-header">
                                <i className="fas fa-map-marker-alt"></i>
                                St Paul, MN 55109, EE. UU.
                            </span>
                            <span className="contact-item-header">
                                <i className="fas fa-envelope"></i>
                                gruashernandezllc@gmail.com
                            </span>
                            <span className="contact-item-header">
                                <i className="fas fa-phone"></i>
                                651-338-2428
                            </span>
                        </div>
                        <div className="social-links">
                            <a href="https://www.facebook.com/people/Gruas-Hernandez" target="_blank" rel="noopener noreferrer" className="social-link">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="header-main">
                <div className="container">
                    <div className="header-content">
                        <div className="logo">
                            <img src="/logo.png" alt="Gruas Hernandez LLC" className="desktop-logo" />
                        </div>

                        <nav className="main-nav">
                            <ul>
                                <li><a href="#inicio" className="nav-link" onClick={smoothScroll('#inicio')}>Inicio</a></li>
                                <li><a href="#empresa" className="nav-link" onClick={smoothScroll('#empresa')}>Empresa</a></li>
                                <li className="has-submenu">
                                    <a href="#servicios" className="nav-link" onClick={smoothScroll('#servicios')}>
                                        Servicios <i className="fas fa-chevron-down"></i>
                                    </a>
                                    <ul className="submenu">
                                        {services.map((s) => (
                                            <li key={s.label}>
                                                <a href={s.href}>
                                                    <span>{s.emoji}</span> {s.label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                                <li><a href="#galeria" className="nav-link" onClick={smoothScroll('#galeria')}>Galería</a></li>
                                <li><a href="#contacto" className="nav-link" onClick={smoothScroll('#contacto')}>Contacto</a></li>
                            </ul>
                        </nav>

                        <div className="header-actions">
                            <a href="tel:651-338-2428" className="btn btn-accent" id="btn-estimados">
                                <span>Estimados Gratis</span>
                                <i className="fas fa-arrow-right"></i>
                            </a>
                            <button className="mobile-menu-toggle" id="mobileMenuToggle" onClick={onMobileMenuOpen}>
                                <span></span>
                                <span></span>
                                <span></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
