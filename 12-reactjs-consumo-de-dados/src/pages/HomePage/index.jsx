import './styles.css'
import { Link } from 'react-router-dom'

export default function HomePage() {
    return (
        <section className="home-page">
            <div className="home-hero">
                <span className="home-eyebrow">GESTÃO SENAI</span>
                <h1>Seus clientes, organizados em um só lugar.</h1>
                <p>Cadastre e consulte as informações dos seus clientes de forma simples e rápida.</p>
                <div className="home-actions">
                    <Link className="home-button primary" to="/cadastrar">Cadastrar cliente <span aria-hidden="true">→</span></Link>
                    <Link className="home-button secondary" to="/clientes">Ver clientes</Link>
                </div>
                <div className="home-decoration" aria-hidden="true">
                    <span className="home-decoration-card card-back"></span>
                    <span className="home-decoration-card card-front">
                        <span className="home-avatar">+</span>
                        <span className="home-decoration-lines"><i></i><i></i></span>
                        <span className="home-decoration-check">✓</span>
                    </span>
                </div>
            </div>
            <div className="home-feature">
                <span className="home-feature-icon" aria-hidden="true">01</span>
                <div>
                    <h2>Cadastro simples</h2>
                    <p>Guarde nome, e-mail e telefone para encontrar cada contato quando precisar.</p>
                </div>
            </div>
        </section>
    )
}