import React, { useState } from 'react'

const galleryImages = [
    '/6.jpg', '/7.jpg', '/8.jpg', '/9.jpg',
    '/10.jpg', '/11.jpg', '/12.jpg', '/13.jpg',
    '/14.jpg', '/15.jpg', '/16.jpg', '/17.jpg',
]

const GallerySection: React.FC = () => {
    const [lightbox, setLightbox] = useState<string | null>(null)

    return (
        <section className="services section-padding" id="galeria">
            <div className="container">
                <div className="section-header text-center">
                    <span className="section-subtitle">Nuestro Trabajo</span>
                    <h2 className="section-title">
                        <span>Galería de </span>
                        <span className="highlight">servicios</span>
                    </h2>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem',
                    marginTop: '3rem',
                }}>
                    {galleryImages.map((src) => (
                        <div
                            key={src}
                            className="modern-card"
                            style={{ cursor: 'pointer', borderRadius: '1rem', overflow: 'hidden', height: '220px' }}
                            onClick={() => setLightbox(src)}
                        >
                            <img
                                src={src}
                                alt="Gruas Hernandez LLC"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.07)')}
                                onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {lightbox && (
                <div
                    style={{
                        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 9999, cursor: 'zoom-out',
                    }}
                    onClick={() => setLightbox(null)}
                >
                    <img src={lightbox} alt="Galería" style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: '1rem', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }} />
                    <button
                        onClick={() => setLightbox(null)}
                        style={{
                            position: 'fixed', top: '1.5rem', right: '1.5rem',
                            background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff',
                            borderRadius: '50%', width: '3rem', height: '3rem', fontSize: '1.5rem',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                    >
                        <i className="fas fa-times"></i>
                    </button>
                </div>
            )}
        </section>
    )
}

export default GallerySection
