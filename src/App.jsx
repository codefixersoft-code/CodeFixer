import React, {useState} from 'react';
import Layout from './components/Layout.jsx';
import Welcome from './pages/Welcome.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Editor from './pages/Editor.jsx';
import Results from './pages/Results.jsx';
import History from './pages/History.jsx';
import Profile from './pages/Profile.jsx';
import {readData,saveData} from './utils/storage.js';
import {analyzeCode} from './utils/analyzer.js';

// App es el componente principal. useState mantiene datos que modifican la interfaz.
export default function App(){
 const [screen,setScreen]=useState('bienvenida');
 const [data,setData]=useState(()=>readData());
 const [result,setResult]=useState(null);
 const user=data.user || null;
 const history=data.history || [];
 function go(next){setScreen(next);window.scrollTo({top:0,behavior:'instant'});}
 function update(next){setData(next);saveData(next);}
 function login(nextUser){update({...data,user:nextUser});go('panel');}
 function logout(){update({...data,user:null});go('bienvenida');}
 function runAnalysis({code,language,file}){
   const entry={id:Date.now(),file,language,date:new Date().toISOString(),issues:analyzeCode(code,language)};
   // Solo guardamos resultados, no el código fuente del usuario.
   update({...data,history:[entry,...history].slice(0,30)});setResult(entry);go('resultados');
 }
 function clearHistory(){if(window.confirm('¿Deseas borrar el historial local?')){update({...data,history:[]});setResult(null);}}
 function viewResult(entry){setResult(entry);go('resultados');}
 const pages={
  bienvenida:<Welcome go={go}/>,
  login:<Auth key="login" mode="login" go={go} onAuth={login}/>,
  registro:<Auth key="registro" mode="registro" go={go} onAuth={login}/>,
  panel:<Dashboard user={user} history={history} go={go}/>,
  analizar:<Editor onAnalyze={runAnalysis}/>,
  resultados:<Results result={result} go={go}/>,
  historial:<History history={history} onSelect={viewResult} onClear={clearHistory}/>,
  perfil:<Profile user={user} onLogout={logout}/>
 };
 return <Layout screen={screen} go={go}>{pages[screen]}</Layout>;
}
