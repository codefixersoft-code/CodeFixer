import React, {useEffect, useState} from 'react';
import {EXAMPLES} from '../utils/analyzer.js';
export default function Editor({onAnalyze}) {
 const [language, setLanguage] = useState('javascript');
 const [code, setCode] = useState(EXAMPLES.javascript);
 const [filename, setFilename] = useState('ejemplo.js');
 const [error, setError] = useState('');
 function switchLanguage(next) {setLanguage(next);setCode(EXAMPLES[next]);setFilename(next==='python'?'ejemplo.py':'ejemplo.js');setError('');}
 async function loadFile(event) {
  const file = event.target.files?.[0]; if(!file) return;
  if (file.size > 100000) {setError('Máximo 100 KB por archivo.');return;}
  const ext=file.name.toLowerCase().split('.').pop();
  if (!['js','py'].includes(ext)) {setError('Solo se permiten archivos .js o .py.');return;}
  const next = ext==='py'?'python':'javascript';
  setLanguage(next);setFilename(file.name);
  // File.text() lee el archivo seleccionado en el navegador, sin subirlo a un servidor.
  setCode(await file.text());setError('');event.target.value='';
 }
 function submit() {if(!code.trim()){setError('Escribe código antes de analizar.');return;}onAnalyze({code,language,file:filename});}
 return <section className="content-page"><div className="section-head"><div><span className="eyebrow">CARGA Y ANÁLISIS</span><h1>Revisa tu código</h1><p>Pega un fragmento o selecciona un archivo desde tu computador.</p></div><span className="status">● Reglas locales</span></div>
 <div className="two-cols"><div className="panel editor-panel">
  <label htmlFor="lang">Lenguaje de programación</label><select id="lang" value={language} onChange={e=>switchLanguage(e.target.value)}><option value="javascript">JavaScript</option><option value="python">Python</option></select>
  <div className="editor-label"><strong>✎ Editor de código</strong><span>{filename}</span></div>
  <label className="sr-only" htmlFor="editor">Escribe tu código fuente</label>
  <textarea id="editor" className="code-input" spellCheck="false" value={code} onChange={e=>setCode(e.target.value)} rows={13}/>
  <div className="actions editor-actions"><label className="btn outline upload-label" htmlFor="upload">↑ Cargar archivo</label><input id="upload" type="file" accept=".js,.py" onChange={loadFile} className="sr-only"/><button className="btn tertiary" onClick={()=>{setCode(EXAMPLES[language]);setError('');}}>Restaurar ejemplo</button></div>
  {error&&<p className="error-message" role="alert">{error}</p>}
  <p className="hint">Solo comprueba patrones simples. No ejecuta el código ni ofrece análisis por IA.</p>
  <button className="btn primary full" onClick={submit}>▷ Analizar código</button>
 </div><aside className="panel guide"><h2>¿Cómo funciona?</h2><ol><li>Selecciona el lenguaje.</li><li>Escribe código o carga un archivo.</li><li>Presiona «Analizar código».</li><li>Lee cada sugerencia.</li><li>Descarga el reporte JSON.</li></ol><div className="tip"><strong>Importante</strong><p>La detección es didáctica y parcial. No sustituye herramientas reales como ESLint o Ruff.</p></div></aside></div>
 </section>;
}
