import React, { useState } from 'react';

// Componente LoginForm: maneja la autenticación del usuario
const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(username && password) { onLogin(username, password); }
    else { alert('Ingrese usuario y contraseña'); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Usuario" value={username} onChange={(e)=>setUsername(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e)=>setPassword(e.target.value)} />
      <button type="submit">Ingresar</button>
    </form>
  );
};

export default LoginForm;