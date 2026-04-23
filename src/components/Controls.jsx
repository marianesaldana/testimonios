// src/components/Controls.jsx
import React from 'react';

/**
 * Controls
 * Componente presentacional (UI-only).
 * Responsabilidad: mostrar los botones de navegación y delegar
 * la lógica al componente padre mediante callbacks (lifting state up).
 *
 * Props:
 *  - onPrev    {Function}: callback para ir al testimonio anterior
 *  - onNext    {Function}: callback para ir al siguiente testimonio
 *  - onRandom  {Function}: callback para ir a un testimonio aleatorio
 *  - current   {number}: índice actual (para mostrar indicadores)
 *  - total     {number}: total de testimonios
 */
export default function Controls({ onPrev, onNext, onRandom, current, total }) {
  return (
    <div className="controls-wrapper">
      {/* Botones de navegación */}
      <div className="controls" role="group" aria-label="Controles de testimonios">
        <button
          onClick={onPrev}
          aria-label="Anterior"
          className="btn-control"
          title="Testimonio anterior"
        >
          ◀
        </button>

        <button
          onClick={onRandom}
          aria-label="Aleatorio"
          className="btn-control btn-random"
          title="Testimonio aleatorio"
        >
          🎲
        </button>

        <button
          onClick={onNext}
          aria-label="Siguiente"
          className="btn-control"
          title="Siguiente testimonio"
        >
          ▶
        </button>
      </div>

      {/* Indicadores de posición (dots) */}
      <div className="dots" role="tablist" aria-label="Testimonios">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`dot${i === current ? ' dot--active' : ''}`}
            role="tab"
            aria-selected={i === current}
            aria-label={`Testimonio ${i + 1}`}
          />
        ))}
      </div>

      {/* Contador numérico */}
      <p className="counter" aria-live="polite">
        {current + 1} / {total}
      </p>
    </div>
  );
}