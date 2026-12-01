import React from 'react';
export default function Welcome({go}) {
 return <section className="welcome-grid">
  <div className="hero-copy"><span className="eyebrow">● APRENDE · DETECTA · MEJORA</span>
   <h1>Tu código puede <em>mejorar.</em></h1>
   <p>Revisa errores frecuentes y consulta sugerencias fáciles de comprender. CODEFIXER acompaña tus primeros pasos como programador.</p>
   <div className="actions"><button className="btn primary" onClick={()=>go('registro')}>Comenzar gratis ↗</button><button className="btn outline" onClick={()=>go('login')}>Iniciar sesión</button></div>
   <div className="features"><span>✓ Diseño adaptable</span><span>✓ Revisión educativa</span><span>✓ Interfaz clara</span></div>
  </div>
  <div className="code-art"><div className="window-heading">● ● ● <span>ejemplo.js</span></div><pre>{"01  function saludar(nombre) {\n02    var mensaje = 'Hola ' + nombre;\n03    console.log(mensaje)\n04  }"}</pre><div className="success-banner">✓ Ejemplo listo para analizar</div></div>
 </section>;
}
