import React from 'react';
// Componente reutilizable: todas las pantallas comparten menú y pie de página.
export default function Layout({ screen, go, children }) {
  const authenticatedPages = ['panel','analizar','resultados','historial','perfil'];
  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={() => go('bienvenida')} aria-label="Ir a bienvenida"><span className="mark">&gt;_</span> Code<span>Fixer</span><small>_</small></button>
      <span className="top-caption">Corrección de código en línea</span>
      <nav aria-label="Navegación principal" className="top-links">
        {authenticatedPages.slice(0,2).map(id => <button key={id} className={screen === id ? 'active' : ''} onClick={() => go(id)}>{id === 'panel' ? 'Panel' : 'Analizar'}</button>)}
        <button className={screen === 'historial' ? 'active' : ''} onClick={() => go('historial')}>Historial</button>
        <button className={screen === 'perfil' ? 'active' : ''} onClick={() => go('perfil')}>Perfil</button>
      </nav>
    </header>
    <main className="main-content" id="contenido">{children}</main>
    <footer className="footer">CODEFIXER · GA7-220501096-AA4-EV03 · Prototipo académico en React</footer>
    <nav className="mobile-nav" aria-label="Navegación móvil">
      {[['panel','Inicio'],['analizar','Analizar'],['historial','Historial'],['perfil','Perfil']].map(([id,title]) =>
        <button key={id} className={screen===id?'active':''} onClick={() => go(id)}>{title}</button>)}
    </nav>
  </div>;
}
