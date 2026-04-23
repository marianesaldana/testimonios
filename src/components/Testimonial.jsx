// src/components/Testimonial.jsx
import React from 'react';

/**
 * Testimonial
 * Componente puramente presentacional.
 * Responsabilidad: mostrar los datos de un testimonio individual.
 * No contiene lógica de navegación ni estado.
 *
 * Props:
 *  - item {Object}: objeto con { nombre, cargo, texto, foto }
 *  - animKey {number|string}: clave para forzar re-animación al cambiar testimonio
 */
export default function Testimonial({ item, animKey }) {
  const { nombre, cargo, texto, foto } = item;

  return (
    <article className="testimonial-card" key={animKey}>
      {/* Comilla decorativa */}
      <span className="quote-icon" aria-hidden="true">"</span>

      {/* Texto del testimonio */}
      <p className="testimonial-text">{texto}</p>

      {/* Separador */}
      <div className="testimonial-divider" aria-hidden="true" />

      {/* Información de la persona */}
      <div className="testimonial-author">
        <img
          src={foto}
          alt={`Foto de ${nombre}`}
          className="testimonial-photo"
        />
        <div className="testimonial-info">
          <h3 className="testimonial-name">{nombre}</h3>
          <p className="testimonial-role">{cargo}</p>
        </div>
      </div>
    </article>
  );
}