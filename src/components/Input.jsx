import React from 'react';

// Componente Input: campo de texto reutilizable
const Input = ({ value, onChange, placeholder }) => <input value={value} onChange={onChange} placeholder={placeholder} />;

export default Input;