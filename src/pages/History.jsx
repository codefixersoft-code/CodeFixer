import React from 'react';
export default function History({history,onSelect,onClear}) {
 return <section className="content-page"><div className="section-head"><div><span className="eyebrow">SEGUIMIENTO</span><h1>Historial de análisis</h1><p>Resultados almacenados en este navegador.</p></div><button className="btn outline" onClick={onClear} disabled={!history.length}>Borrar historial</button></div>
 <div className="panel">{!history.length?<p className="hint">Todavía no has realizado análisis.</p>:history.map(item=><button className="history-row history-button" key={item.id} onClick={()=>onSelect(item)}><strong>{item.file}</strong><span>{item.language} · {item.issues.length} hallazgo(s) · {new Date(item.date).toLocaleString('es-CO')}</span><span className="go-arrow">Ver →</span></button>)}</div>
 <p className="hint">Se utiliza localStorage. Los datos pueden perderse al borrar la información del navegador.</p></section>;
}
