import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">
          <div className="nav-logo-box">AP</div>
          <span className="nav-brand-text">AutoPanel</span>
        </Link>
        
        <nav>
          <ul className="nav-links">
            <li><NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Inicio</NavLink></li>
            <li><NavLink to="/catalogo" className="nav-link">Catálogo</NavLink></li>
            <li><NavLink to="/por-que-elegirnos" className="nav-link">Por qué elegirnos</NavLink></li>
            <li><NavLink to="/contacto" className="nav-link">Contacto</NavLink></li>
          </ul>
        </nav>
        
        <div className="nav-actions">
          <a href="tel:0800123456" className="nav-phone">
            <Phone size={18} />
            Llamar
          </a>
          <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="btn-primary">
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
