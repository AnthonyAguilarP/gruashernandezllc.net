import React from 'react'

const servicesData = [
    {
        img: '/3.jpg',
        icon: 'fas fa-handshake',
        title: 'Compromiso',
        description: 'Nos comprometemos a brindar un servicio rápido, eficiente y honesto. Con 15 años de experiencia, trabajamos incansablemente para garantizar que cada cliente reciba el mejor trato posible.',
    },
    {
        img: '/4.jpg',
        icon: 'fas fa-eye',
        title: 'Visión',
        description: 'Nuestra visión es convertirnos en la empresa líder en servicios de grúa y asistencia vial en Minnesota, conocida por nuestra confiabilidad, profesionalismo y capacidad de respuesta.',
    },
    {
        img: '/5.jpg',
        icon: 'fas fa-bullseye',
        title: 'Misión',
        description: 'En Gruas Hernandez LLC, nuestra misión es proporcionar soluciones de remolque y asistencia en carretera con un enfoque en la seguridad, rapidez y satisfacción del cliente.',
    },
]

const ServicesSection: React.FC = () => {
    return (
        <section className="services section-padding" id="servicios">
            <div className="container">
                <div className="section-header text-center">
                    <span className="section-subtitle fade-in">Zelle, Venmo, Cash App, Efectivo</span>
                    <h2 className="section-title">
                        <span>Siempre estamos </span>
                        <span className="highlight">disponibles</span>
                        <span> ¡no importa la hora o el lugar!</span>
                    </h2>
                </div>

                <div className="services-grid">
                    {servicesData.map((service) => (
                        <div key={service.title} className="service-card modern-card">
                            <div className="service-image">
                                <img src={service.img} alt={service.title} />
                                <div className="service-overlay">
                                    <div className="service-icon">
                                        <i className={service.icon}></i>
                                    </div>
                                </div>
                            </div>
                            <div className="service-content">
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-description">{service.description}</p>
                                <div className="service-link">
                                    <span>Conocer más</span>
                                    <i className="fas fa-arrow-right"></i>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServicesSection
