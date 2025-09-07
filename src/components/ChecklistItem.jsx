import React from 'react';

// Componente ChecklistItem: representa un ítem individual
const ChecklistItem = ({ item }) => {
  return <div><input type="checkbox" /> {item}</div>;
};

export default ChecklistItem;