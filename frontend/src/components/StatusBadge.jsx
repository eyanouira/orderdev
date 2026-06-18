import React from 'react';

export const StatusBadge = ({ status }) => {
  let colorClass = 'bg-gray-100 text-gray-800';
  let label = status;

  switch (status?.toLowerCase()) {
    case 'delivered':
      colorClass = 'bg-green-100 text-green-800 border-green-200';
      label = 'Livrée';
      break;
    case 'shipped':
      colorClass = 'bg-blue-100 text-blue-800 border-blue-200';
      label = 'Expédiée';
      break;
    case 'processing':
      colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-200';
      label = 'En cours';
      break;
    case 'confirmed':
      colorClass = 'bg-indigo-100 text-indigo-800 border-indigo-200';
      label = 'Confirmée';
      break;
    case 'pending':
      colorClass = 'bg-orange-100 text-orange-800 border-orange-200';
      label = 'En attente';
      break;
    case 'cancelled':
      colorClass = 'bg-red-100 text-red-800 border-red-200';
      label = 'Annulée';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {label}
    </span>
  );
};
