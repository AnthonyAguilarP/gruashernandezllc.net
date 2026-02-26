import React from 'react'

interface PreloaderProps {
    hidden: boolean
}

const Preloader: React.FC<PreloaderProps> = ({ hidden }) => {
    return (
        <div className={`preloader${hidden ? ' hidden' : ''}`} id="preloader">
            <div className="preloader-inner">
                <div className="loader-container">
                    <div className="loader"></div>
                    <div className="loader-text">
                        <span className="loader-letter">G</span>
                        <span className="loader-letter">R</span>
                        <span className="loader-letter">U</span>
                        <span className="loader-letter">A</span>
                        <span className="loader-letter">S</span>
                    </div>
                </div>
                <p className="preloader-subtitle">Hernandez LLC</p>
            </div>
        </div>
    )
}

export default Preloader
