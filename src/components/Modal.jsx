import React from 'react';

// Componente Modal: ventana emergente
const Modal = ({ message, onClose }) => {
  return (
    <div className="modal">
      <p>{message}</p>
      <button onClick={onClose}>Cerrar</button>
    </div>
  );
};

export default Modal;