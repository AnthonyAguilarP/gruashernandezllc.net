import React from 'react'

const FloatingButtons: React.FC = () => {
    return (
        <div className="floating-actions">
            <a href="https://wa.me/16513382428" className="floating-btn whatsapp" target="_blank" rel="noopener noreferrer" id="btn-whatsapp">
                <i className="fab fa-whatsapp"></i>
                <span className="floating-tooltip">WhatsApp</span>
            </a>
            <a href="tel:651-338-2428" className="floating-btn phone" id="btn-phone-float">
                <i className="fas fa-phone"></i>
                <span className="floating-tooltip">Llamar</span>
            </a>
            <a href="https://www.facebook.com/people/Gruas-Hernandez" className="floating-btn facebook" target="_blank" rel="noopener noreferrer" id="btn-facebook">
                <i className="fab fa-facebook-f"></i>
                <span className="floating-tooltip">Facebook</span>
            </a>
        </div>
    )
}

export default FloatingButtons
