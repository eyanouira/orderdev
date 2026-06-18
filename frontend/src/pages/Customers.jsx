import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Modal } from '../components/Modal';
import { DataTable } from '../components/DataTable';

export const Customers = () => {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Acme Corp', email: 'contact@acme.com', phone: '+212 661-123456', city: 'Casablanca', country: 'Tunisie', orders: 12, total: '142,500 TND' },
    { id: 2, name: 'TechSolutions', email: 'info@techsol.com', phone: '+212 662-234567', city: 'Tunis', country: 'Tunisie', orders: 5, total: '38,200 TND' },
    { id: 3, name: 'Global Industries', email: 'purchase@global.com', phone: '+212 663-345678', city: 'Sfax', country: 'Tunisie', orders: 28, total: '520,000 TND' },
    { id: 4, name: 'SaaS Inc', email: 'ops@saas.io', phone: '+33 1-234-5678', city: 'Paris', country: 'France', orders: 3, total: '12,000 TND' },
    { id: 5, name: 'DevNet Ltd', email: 'devnet@example.com', phone: '+212 664-456789', city: 'Sousse', country: 'Tunisie', orders: 8, total: '65,000 TND' },
    { id: 6, name: 'Maroc Telecom', email: 'supply@iam.ma', phone: '+212 665-567890', city: 'Casablanca', country: 'Maroc', orders: 19, total: '280,000 TND' },
  ]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    country: 'Tunisie',
  });

  const handleAddCustomer = () => {
    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }

    const newCustomer = {
      id: Math.max(...customers.map(c => c.id), 0) + 1,
      ...formData,
      orders: 0,
      total: '0 TND',
    };

    setCustomers([...customers, newCustomer]);
    toast.success('Client ajouté avec succès !');
    setShowModal(false);
    setFormData({ name: '', email: '', phone: '', city: '', country: 'Tunisie' });
  };

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: 'Client', accessor: 'name', cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
            {row.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{row.name}</p>
            <p className="text-xs text-gray-400">{row.email}</p>
          </div>
        </div>
      )
    },
    { header: 'Téléphone', accessor: 'phone' },
    {
      header: 'Localisation', accessor: 'city', cell: (row) => (
        <div className="flex items-center gap-1.5 text-gray-600">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {row.city}, {row.country}
        </div>
      )
    },
    {
      header: 'Commandes', accessor: 'orders', cell: (row) => (
        <span className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-semibold">{row.orders}</span>
      )
    },
    { header: 'CA Total', accessor: 'total', cell: (row) => <span className="font-bold text-green-700">{row.total}</span> },
    {
      header: 'Actions', accessor: 'id', cell: () => (
        <div className="flex gap-2">
          <button className="text-xs text-primary-600 font-medium hover:underline">Voir</button>
          <button className="text-xs text-red-400 font-medium hover:underline">Supprimer</button>
        </div>
      )
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-500 mt-1">{filtered.length} client(s) enregistré(s)</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">+ Nouveau Client</button>
      </div>

      {/* Modal Nouveau Client */}
      <Modal isOpen={showModal} title="Ajouter un Client" onClose={() => setShowModal(false)}>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="Nom de l'entreprise"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="+216 XX XXX XXX"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="Tunis"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pays</label>
            <select
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
            >
              <option>Tunisie</option>
              <option>Algérie</option>
              <option>Maroc</option>
              <option>France</option>
              <option>Belgique</option>
              <option>Suisse</option>
              <option>Autre</option>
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
              onClick={handleAddCustomer}
              className="flex-1 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Ajouter
            </button>
          </div>
        </form>
      </Modal>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Clients', value: customers.length, icon: '👥', color: 'bg-blue-50 text-blue-700' },
          { label: 'Tunisie', value: customers.filter(c => c.country === 'Tunisie').length, icon: '🇹🇳', color: 'bg-green-50 text-green-700' },
          { label: 'International', value: customers.filter(c => c.country !== 'Tunisie').length, icon: '🌍', color: 'bg-purple-50 text-purple-700' },
        ].map((stat, i) => (
          <div key={i} className={`rounded-xl p-4 ${stat.color} flex items-center gap-4`}>
            <span className="text-3xl">{stat.icon}</span>
            <div>
              <p className="text-sm font-medium opacity-75">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher par nom, email ou ville..."
            className="input-field pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={filtered} />
    </div>
  );
};
