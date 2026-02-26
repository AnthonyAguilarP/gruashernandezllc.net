import React, { useState } from 'react'

interface MobileMenuProps {
    isOpen: boolean
    onClose: () => void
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

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
    const [submenuOpen, setSubmenuOpen] = useState(false)

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        onClose()
        if (href.startsWith('#')) {
            e.preventDefault()
            setTimeout(() => {
                const el = document.querySelector(href)
                if (el) {
                    const header = document.querySelector('.header') as HTMLElement
                    const offset = header ? header.offsetHeight : 160
                    window.scrollTo({ top: (el as HTMLElement).offsetTop - offset, behavior: 'smooth' })
                }
            }, 300)
        }
    }

    return (
        <div className={`mobile-menu${isOpen ? ' active' : ''}`} id="mobileMenu">
            <div className="mobile-menu-header">
                <img src="/logo.png" alt="Gruas Hernandez LLC" className="mobile-logo" />
                <button className="mobile-menu-close" id="mobileMenuClose" onClick={onClose}>
                    <i className="fas fa-times"></i>
                </button>
            </div>
            <nav className="mobile-nav">
                <ul>
                    <li><a href="#inicio" onClick={(e) => handleLinkClick(e, '#inicio')}>Inicio</a></li>
                    <li><a href="#empresa" onClick={(e) => handleLinkClick(e, '#empresa')}>Empresa</a></li>
                    <li className="has-submenu">
                        <a href="#servicios" onClick={(e) => { e.preventDefault(); setSubmenuOpen(!submenuOpen) }}>
                            Servicios <i className={`fas fa-chevron-down`} style={{ transform: submenuOpen ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s' }}></i>
                        </a>
                        <ul className={`mobile-submenu${submenuOpen ? ' open' : ''}`}>
                            {services.map((s) => (
                                <li key={s.label}>
                                    <a href={s.href} onClick={(e) => handleLinkClick(e, s.href)}>
                                        {s.emoji} {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </li>
                    <li><a href="#galeria" onClick={(e) => handleLinkClick(e, '#galeria')}>Galería</a></li>
                    <li><a href="#contacto" onClick={(e) => handleLinkClick(e, '#contacto')}>Contacto</a></li>
                </ul>
            </nav>
        </div>
    )
}

export default MobileMenu
