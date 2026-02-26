import React, { useEffect, useRef, useState } from 'react'

const statsData = [
    { icon: 'fas fa-handshake', target: 100, symbol: '%', label: 'Responsabilidad' },
    { icon: 'fas fa-shield-alt', target: 100, symbol: '%', label: 'Seguridad' },
    { icon: 'fas fa-clock', target: 100, symbol: '%', label: 'Puntualidad' },
    { icon: 'fas fa-star', target: 100, symbol: '%', label: 'Calidad y Rapidez' },
]

function useCounter(target: number, triggered: boolean) {
    const [value, setValue] = useState(0)
    useEffect(() => {
        if (!triggered) return
        let start = 0
        const duration = 2500
        const steps = 60
        const increment = target / steps
        const timer = setInterval(() => {
            start += increment
            if (start >= target) {
                setValue(target)
                clearInterval(timer)
            } else {
                setValue(Math.ceil(start))
            }
        }, duration / steps)
        return () => clearInterval(timer)
    }, [triggered, target])
    return value
}

const StatItem: React.FC<{ icon: string; target: number; symbol: string; label: string; triggered: boolean }> = ({
    icon, target, symbol, label, triggered
}) => {
    const value = useCounter(target, triggered)
    return (
        <div className="stat-item modern-stat">
            <div className="stat-icon">
                <i className={icon}></i>
            </div>
            <div className="stat-content">
                <span className="stat-number">{value}</span>
                <span className="stat-symbol">{symbol}</span>
            </div>
            <div className="stat-label">{label}</div>
        </div>
    )
}

const StatsSection: React.FC = () => {
    const [triggered, setTriggered] = useState(false)
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setTriggered(true) },
            { threshold: 0.3 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section className="stats section-padding" ref={ref}>
            <div className="stats-background">
                <div className="stats-overlay"></div>
            </div>
            <div className="container">
                <div className="stats-grid">
                    {statsData.map((s) => (
                        <StatItem key={s.label} {...s} triggered={triggered} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default StatsSection
