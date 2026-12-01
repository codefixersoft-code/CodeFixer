import React, {useState} from 'react';
// Un solo formulario reutilizado para inicio de sesión y registro.
export default function Auth({ mode, go, onAuth }) {
 const isRegister = mode === 'registro';
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [confirm, setConfirm] = useState('');
 const [error, setError] = useState('');
 function submit(event) {
   event.preventDefault(); // Impide que el navegador recargue la página.
   if (isRegister && name.trim().length < 2) {setError('Escribe tu nombre.');return;}
   if (password.length < 6) {setError('Utiliza al menos 6 caracteres.');return;}
   if (isRegister && password !== confirm) {setError('Las contraseñas no coinciden.');return;}
   setError('');
   // En este prototipo NO se valida contra un servidor ni se guarda la contraseña.
   onAuth({name: isRegister ? name.trim() : email.split('@')[0], email});
 }
 return <section className="auth-wrap"><div className="auth-card">
  <span className="eyebrow">{isRegister?'NUEVA CUENTA':'ACCESO A CODEFIXER'}</span>
  <h1>{isRegister?'Únete a CodeFixer':'Bienvenido de nuevo'}</h1>
  <p>{isRegister?'Crea un perfil local para explorar la plataforma.':'Inicia sesión en la demostración.'}</p>
  <form onSubmit={submit}>
   {isRegister && <><label htmlFor="auth-name">Tu nombre</label><input id="auth-name" value={name} onChange={e=>setName(e.target.value)} placeholder="Tu nombre" required /></>}
   <label htmlFor="auth-email">Correo electrónico</label><input id="auth-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nombre@correo.com" required />
   <label htmlFor="auth-pass">Contraseña</label><input id="auth-pass" type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={6} placeholder="Mínimo 6 caracteres" required />
   {isRegister && <><label htmlFor="auth-confirm">Confirmar contraseña</label><input id="auth-confirm" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} required /></>}
   <p role="alert" className="error-message">{error}</p><button className="btn primary full" type="submit">{isRegister?'Crear cuenta':'Entrar'}</button>
  </form>
  <p className="hint">Demostración: no hay autenticación real ni almacenamiento de contraseñas.</p>
  <p className="auth-bottom">{isRegister?'¿Ya tienes cuenta?':'¿No tienes cuenta?'} <button className="text-btn" onClick={()=>go(isRegister?'login':'registro')}>{isRegister?'Iniciar sesión':'Crear cuenta'}</button></p>
 </div></section>;
}
