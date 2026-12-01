import React from 'react';
import StatCard from '../components/StatCard.jsx';
export default function Dashboard({ user, history, go }) {
 const total = history.reduce((sum,entry)=>sum+entry.issues.length,0);
 return <section className="content-page">
  <div className="section-head"><div><span className="eyebrow">RESUMEN DE ACTIVIDAD</span><h1>Hola, {user?.name || 'programador'} 👋</h1><p>Todo listo para analizar tu siguiente fragmento.</p></div><span className="status">● Modo educativo</span></div>
  <div className="stats"><StatCard icon="✓" value={total} label="Hallazgos registrados"/><StatCard icon="⌘" value={history.length} label="Análisis realizados"/><StatCard icon="↗" value={history[0]?.language || '—'} label="Último lenguaje"/></div>
  <button className="launch-card" onClick={()=>go('analizar')}><span><strong>Analizar nuevo código</strong><small>Escribe o carga un archivo y examina posibles problemas.</small></span><span className="plus">+</span></button>
  <div className="panel"><div className="panel-head"><h2>Actividad reciente</h2><button className="text-btn" onClick={()=>go('historial')}>Ver historial ↗</button></div>
  {history.length ? history.slice(0,3).map(item=><div className="history-row" key={item.id}><strong>{item.file}</strong><span>{item.language} · {item.issues.length} hallazgo(s)</span></div>):<p className="hint">Aún no hay análisis guardados.</p>}</div>
 </section>;
}
