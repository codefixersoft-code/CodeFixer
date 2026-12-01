import React from 'react';
// props: recibe los datos desde el componente padre y los muestra.
export default function StatCard({ icon, value, label }) {
  return <article className="stat"><span className="stat-icon">{icon}</span><strong>{value}</strong><small>{label}</small></article>;
}
