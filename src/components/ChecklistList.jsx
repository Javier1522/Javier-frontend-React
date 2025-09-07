import React from 'react';
import ChecklistItem from './ChecklistItem';

// Componente ChecklistList: lista de ítems de chequeo
const ChecklistList = ({ items }) => {
  return (
    <div>
      {items.map((item, idx) => <ChecklistItem key={idx} item={item} />)}
    </div>
  );
};

export default ChecklistList;