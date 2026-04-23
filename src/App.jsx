// src/App.jsx
/**
 * App
 * Componente principal que orquesta la lógica de la aplicación de Testimonios.
 *
 * Hooks utilizados:
 *  - useState  : controla el índice del testimonio actualmente visible.
 *  - useEffect : implementa el autoplay (avance automático cada 5 segundos).
 *                También limpia el intervalo cuando el componente se desmonta
 *                (cleanup function) para evitar memory leaks.
 *  - useRef    : guarda la referencia al intervalo de autoplay sin provocar
 *                re-renders, permitiendo pausarlo/reanudarlo al interactuar.
 *
 * ¿Cómo opera el ciclo de render en este componente?
 *  Cada vez que el usuario hace clic en un botón (o el autoplay avanza),
 *  setIndex actualiza el estado → React detecta el cambio → re-renderiza App
 *  con el nuevo índice → Testimonial recibe el nuevo `item` y muestra los datos
 *  actualizados. El useRef (autoplayRef) NO provoca re-renders porque es una
 *  referencia mutable externa al flujo reactivo.
 */

import React, { useState, useEffect, useRef } from 'react';
import testimonios from './data';
import Testimonial from './components/Testimonial';
import Controls from './components/Controls';
import './styles.css';

const AUTOPLAY_DELAY = 5000; // 5 segundos

export default function App() {
  // Estado: índice del testimonio visible
  const [index, setIndex] = useState(0);

  // Clave de animación: cambia con cada testimonio para relanzar la animación CSS
  const [animKey, setAnimKey] = useState(0);

  const length = testimonios.length;

  // Ref para el intervalo de autoplay (no provoca re-renders)
  const autoplayRef = useRef(null);

  // ─── Funciones de navegación ───────────────────────────────────────────────

  /** Avanza al siguiente testimonio (circular) */
  const next = () => {
    setIndex(prev => (prev + 1) % length);
    setAnimKey(k => k + 1);
  };

  /** Retrocede al testimonio anterior (circular) */
  const prev = () => {
    setIndex(prev => (prev - 1 + length) % length);
    setAnimKey(k => k + 1);
  };

  /** Selecciona un índice aleatorio distinto del actual */
  const random = () => {
    let r = Math.floor(Math.random() * length);
    if (r === index) r = (r + 1) % length;
    setIndex(r);
    setAnimKey(k => k + 1);
  };

  // ─── Autoplay ──────────────────────────────────────────────────────────────

  /**
   * useEffect: se ejecuta después del primer render y cada vez que `length`
   * cambia. Inicia el intervalo de autoplay y retorna una función de limpieza
   * que React llama al desmontar el componente (o antes del próximo efecto).
   */
  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      setIndex(i => (i + 1) % length);
      setAnimKey(k => k + 1);
    }, AUTOPLAY_DELAY);

    // Cleanup: evita que el intervalo siga corriendo si el componente se desmonta
    return () => clearInterval(autoplayRef.current);
  }, [length]);

  // ─── Manejo de interacción (pausa y reanuda autoplay) ──────────────────────

  /**
   * Cuando el usuario interactúa con los botones, se pausa el autoplay,
   * se ejecuta la acción y se reinicia el temporizador desde cero.
   * Esto mejora la UX: el usuario no ve un salto inmediato tras hacer clic.
   */
  const handleUserAction = (actionFn) => {
    clearInterval(autoplayRef.current);
    actionFn();
    autoplayRef.current = setInterval(() => {
      setIndex(i => (i + 1) % length);
      setAnimKey(k => k + 1);
    }, AUTOPLAY_DELAY);
  };

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <main className="app">
      {/* Encabezado decorativo */}
      <header className="app-header">
        <p className="app-label">Lo que dicen nuestros clientes</p>
        <h1 className="app-title">Testimonios</h1>
        <div className="app-title-line" aria-hidden="true" />
      </header>

      {/* Tarjeta de testimonio */}
      <div className="card-wrapper">
        <Testimonial
          item={testimonios[index]}
          animKey={animKey}
        />
      </div>

      {/* Controles de navegación */}
      <Controls
        onPrev={() => handleUserAction(prev)}
        onNext={() => handleUserAction(next)}
        onRandom={() => handleUserAction(random)}
        current={index}
        total={length}
      />
    </main>
  );
}