import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';

export const Orders = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [allOrders, setAllOrders] = useState([
    { id: 'ORD-1092', customer: 'Acme Corp', amount: '12,500 TND', status: 'delivered', date: '18 Jun 2026', items: 5 },
    { id: 'ORD-1091', customer: 'TechSolutions', amount: '3,200 TND', status: 'shipped', date: '17 Jun 2026', items: 2 },
    { id: 'ORD-1090', customer: 'Global Industries', amount: '45,000 TND', status: 'processing', date: '17 Jun 2026', items: 12 },
    { id: 'ORD-1089', customer: 'SaaS Inc', amount: '1,500 TND', status: 'pending', date: '16 Jun 2026', items: 1 },
    { id: 'ORD-1088', customer: 'DevNet Ltd', amount: '8,900 TND', status: 'confirmed', date: '15 Jun 2026', items: 3 },
    { id: 'ORD-1087', customer: 'Cloud Corp', amount: '22,300 TND', status: 'cancelled', date: '14 Jun 2026', items: 7 },
    { id: 'ORD-1086', customer: 'Maroc Telecom', amount: '5,100 TND', status: 'delivered', date: '13 Jun 2026', items: 2 },
    { id: 'ORD-1085', customer: 'StartupMa', amount: '750 TND', status: 'pending', date: '12 Jun 2026', items: 1 },
  ]);
  const [formData, setFormData] = useState({
    customer: '',
    amount: '',
    status: 'pending',
    items: '',
  });

  const statusFilters = [
    { key: 'all', label: 'Toutes' },
    { key: 'pending', label: 'En attente' },
    { key: 'confirmed', label: 'Confirmées' },
    { key: 'processing', label: 'En cours' },
    { key: 'shipped', label: 'Expédiées' },
    { key: 'delivered', label: 'Livrées' },
    { key: 'cancelled', label: 'Annulées' },
  ];

  const handleAddOrder = () => {
    if (!formData.customer || !formData.amount || !formData.items) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }

    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      id: `ORD-${orderNumber}`,
      customer: formData.customer,
      amount: `${formData.amount} TND`,
      status: formData.status,
      date: new Date().toLocaleDateString('fr-FR'),
      items: parseInt(formData.items),
    };

    setAllOrders([newOrder, ...allOrders]);
    toast.success('Commande créée avec succès !');
    setShowModal(false);
    setFormData({ customer: '', amount: '', status: 'pending', items: '' });
  };

  const filtered = allOrders.filter(o => {
    const matchStatus = filter === 'all' || o.status === filter;
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const columns = [
    { header: 'Référence', accessor: 'id' },
    { header: 'Client', accessor: 'customer' },
    { header: 'Articles', accessor: 'items', cell: (row) => <span className="font-medium">{row.items} article(s)</span> },
    { header: 'Montant', accessor: 'amount', cell: (row) => <span className="font-semibold text-gray-900">{row.amount}</span> },
    { header: 'Statut', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Date', accessor: 'date' },
    {
      header: 'Actions', accessor: 'id', cell: (row) => (
        <div className="flex gap-2">
          <button className="text-xs text-primary-600 hover:text-primary-800 font-medium">Voir</button>
          <button className="text-xs text-gray-400 hover:text-red-600 font-medium">Supprimer</button>
        </div>
      )
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Commandes</h1>
          <p className="text-gray-500 mt-1">{filtered.length} commande(s) trouvée(s)</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary whitespace-nowrap">+ Nouvelle Commande</button>
      </div>

      {/* Modal Nouvelle Commande */}
      <Modal isOpen={showModal} title="Créer une Commande" onClose={() => setShowModal(false)}>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
            <input
              type="text"
              value={formData.customer}
              onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="Nom du client"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Montant (TND) *</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre d'articles *</label>
            <input
              type="number"
              value={formData.items}
              onChange={(e) => setFormData({ ...formData, items: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
            >
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmée</option>
              <option value="processing">En cours</option>
              <option value="shipped">Expédiée</option>
              <option value="delivered">Livrée</option>
              <option value="cancelled">Annulée</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleAddOrder}
              className="flex-1 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Créer
            </button>
          </div>
        </form>
      </Modal>

      {/* Filters Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher par client ou référence..."
            className="input-field pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statusFilters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f.key
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total commandes', value: allOrders.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'En attente', value: allOrders.filter(o => o.status === 'pending').length, color: 'bg-orange-50 text-orange-700' },
          { label: 'Livrées', value: allOrders.filter(o => o.status === 'delivered').length, color: 'bg-green-50 text-green-700' },
          { label: 'Annulées', value: allOrders.filter(o => o.status === 'cancelled').length, color: 'bg-red-50 text-red-700' },
        ].map((stat, i) => (
          <div key={i} className={`rounded-xl p-4 ${stat.color}`}>
            <p className="text-sm font-medium opacity-75">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <DataTable columns={columns} data={filtered} />
    </div>
  );
};
