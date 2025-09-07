import React from 'react';

// Componente Button: botón reutilizable
const Button = ({ label, onClick }) => <button onClick={onClick}>{label}</button>;

export default Button;