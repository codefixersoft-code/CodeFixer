import React from 'react';
export default function Profile({user,onLogout}) {
 return <section className="content-page"><span className="eyebrow">PERFIL DEMOSTRATIVO</span><h1>Mi perfil</h1><p>Información local de la sesión.</p>
 <div className="panel profile"><div className="avatar">CF</div><div><h2>{user?.name || 'Invitado'}</h2><p>{user?.email || 'Sin correo registrado'}</p></div><button className="btn outline" onClick={onLogout}>Cerrar sesión</button></div>
 <p className="hint">Las cuentas no se validan ni se almacenan en una base de datos. Nunca uses contraseñas reales para probar este frontend.</p></section>;
}
