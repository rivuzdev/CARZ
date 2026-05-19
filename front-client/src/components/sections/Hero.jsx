import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">6 UNIDADES DISPONIBLES AHORA</span>
          </div>
          
          <h1 className="hero-title">
            Tu próximo auto, <span className="hero-title-highlight">elegido<br />con criterio</span>
          </h1>
          
          <p className="hero-copy">
            Usados premium seleccionados, con garantía mecánica e inspección
            técnica completa. Atención personalizada, financiación a medida y
            toma de tu usado.
          </p>
          
          <div className="hero-actions">
            <Link to="/catalogo" className="btn-hero-primary">
              Ver catálogo <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="btn-hero-outline">
              <MessageCircle size={18} /> Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>
      
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">
                500<span className="stat-highlight">+</span>
              </div>
              <div className="stat-label">Autos vendidos</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-value">
                15 <span className="stat-highlight">años</span>
              </div>
              <div className="stat-label">En el mercado</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-value">
                4,9<span className="stat-highlight">/5</span>
              </div>
              <div className="stat-label">Calificación clientes</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-value">
                100<span className="stat-highlight">%</span>
              </div>
              <div className="stat-label">Garantía mecánica</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
