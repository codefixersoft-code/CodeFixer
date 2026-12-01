import React from 'react';
import StatCard from '../components/StatCard.jsx';
export default function Results({result,go}) {
 function download() {
  if(!result) return;
  const blob=new Blob([JSON.stringify(result,null,2)],{type:'application/json'});
  const link=document.createElement('a'); const url=URL.createObjectURL(blob);
  link.href=url;link.download='codefixer-reporte.json';link.click();URL.revokeObjectURL(url);
 }
 return <section className="content-page"><div className="section-head"><div><span className="eyebrow">RESULTADOS DEL ANÁLISIS</span><h1>Informe de revisión</h1><p>{result ? `Archivo: ${result.file}`:'Analiza un código para ver resultados.'}</p></div><button className="btn outline" onClick={()=>go('analizar')}>← Volver al editor</button></div>
 <div className="stats"><StatCard icon="⚑" value={result?.issues.length ?? 0} label="Hallazgos"/><StatCard icon="▣" value={result?.language || '—'} label="Lenguaje"/><StatCard icon="◷" value={result?.date ? new Date(result.date).toLocaleDateString('es-CO'):'—'} label="Fecha"/></div>
 <div className="panel"><div className="panel-head"><h2>Problemas y sugerencias</h2><button className="btn tertiary" onClick={download} disabled={!result}>↓ Exportar JSON</button></div>
 {!result ? <p className="hint">No hay un resultado seleccionado.</p> : result.issues.length===0?<p className="hint">Ninguna regla demostrativa encontró coincidencias. Esto no garantiza que el código esté correcto.</p>:result.issues.map(issue=><article className="issue" key={issue.id}><div className="issue-top"><strong>{issue.type}</strong><span className={'severity '+issue.severity}>{issue.severity}</span><small>{issue.line?`Línea ${issue.line}`:'Archivo'}</small></div><p>{issue.message}</p><p className="suggestion">✓ Sugerencia: {issue.suggestion}</p></article>)}
 </div><div className="panel report-warning"><strong>Alcance</strong><p>Las sugerencias requieren revisión humana. Aplicar cambios, respaldar archivos, analizar proyectos completos y exportar PDF corresponden a etapas posteriores.</p></div></section>;
}
