import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Modal } from '../components/Modal';
import { DataTable } from '../components/DataTable';

export const Products = () => {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop Pro 15"', sku: 'LPT-001', category: 'Informatique', price: '12,500 TND', stock: 8, min_stock: 5, status: 'ok' },
    { id: 2, name: 'Souris Ergonomique', sku: 'MUS-042', category: 'Accessoires', price: '350 TND', stock: 3, min_stock: 10, status: 'low' },
    { id: 3, name: 'Écran 4K 27"', sku: 'SCR-012', category: 'Informatique', price: '4,200 TND', stock: 15, min_stock: 3, status: 'ok' },
    { id: 4, name: 'Clavier Mécanique', sku: 'KBD-007', category: 'Accessoires', price: '890 TND', stock: 0, min_stock: 5, status: 'out' },
    { id: 5, name: 'Casque Bluetooth', sku: 'AUD-033', category: 'Audio', price: '1,200 TND', stock: 22, min_stock: 8, status: 'ok' },
    { id: 6, name: 'Webcam HD', sku: 'CAM-019', category: 'Accessoires', price: '650 TND', stock: 4, min_stock: 5, status: 'low' },
    { id: 7, name: 'SSD 1TB', sku: 'SSD-088', category: 'Stockage', price: '1,100 TND', stock: 30, min_stock: 10, status: 'ok' },
    { id: 8, name: 'Switch 24 ports', sku: 'NET-055', category: 'Réseau', price: '3,800 TND', stock: 5, min_stock: 2, status: 'ok' },
  ]);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Informatique',
    price: '',
    stock: '',
    min_stock: '5',
  });

  const handleAddProduct = () => {
    if (!formData.name || !formData.price || !formData.stock) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }

    const newProduct = {
      id: Math.max(...products.map(p => p.id), 0) + 1,
      ...formData,
      price: `${formData.price} TND`,
      stock: parseInt(formData.stock),
      min_stock: parseInt(formData.min_stock),
      status: parseInt(formData.stock) === 0 ? 'out' : parseInt(formData.stock) <= parseInt(formData.min_stock) ? 'low' : 'ok',
    };

    setProducts([...products, newProduct]);
    toast.success('Produit ajouté avec succès !');
    setShowModal(false);
    setFormData({ name: '', sku: '', category: 'Informatique', price: '', stock: '', min_stock: '5' });
  };

  const getStockBadge = (product) => {
    if (product.status === 'out') return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">Rupture</span>;
    if (product.status === 'low') return <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold">⚠ Stock bas</span>;
    return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">En stock</span>;
  };

  const getStockBar = (stock, min) => {
    const pct = Math.min((stock / (min * 2)) * 100, 100);
    const color = stock === 0 ? 'bg-red-500' : stock <= min ? 'bg-orange-400' : 'bg-green-500';
    return (
      <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
        <div className={`${color} h-1.5 rounded-full transition-all`} style={{ width: `${pct}%` }}></div>
      </div>
    );
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { header: 'Produit', accessor: 'name', cell: (row) => (
      <div>
        <p className="font-semibold text-gray-900">{row.name}</p>
        <p className="text-xs text-gray-400">{row.sku}</p>
      </div>
    )},
    { header: 'Catégorie', accessor: 'category', cell: (row) => (
      <span className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">{row.category}</span>
    )},
    { header: 'Prix', accessor: 'price', cell: (row) => <span className="font-bold text-gray-900">{row.price}</span> },
    { header: 'Stock', accessor: 'stock', cell: (row) => (
      <div className="min-w-[80px]">
        <span className="text-sm font-medium">{row.stock} unités</span>
        {getStockBar(row.stock, row.min_stock)}
      </div>
    )},
    { header: 'Statut', accessor: 'status', cell: (row) => getStockBadge(row) },
    { header: 'Actions', accessor: 'id', cell: () => (
      <div className="flex gap-2">
        <button className="text-xs text-primary-600 font-medium hover:underline">Modifier</button>
        <button className="text-xs text-red-400 font-medium hover:underline">Supprimer</button>
      </div>
    )},
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Produits</h1>
          <p className="text-gray-500 mt-1">{filtered.length} produit(s) dans le catalogue</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">+ Nouveau Produit</button>
      </div>

      {/* Modal Nouveau Produit */}
      <Modal isOpen={showModal} title="Ajouter un Produit" onClose={() => setShowModal(false)}>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="Ex: Laptop Pro 15"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
            <input
              type="text"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="LPT-001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
            >
              <option>Informatique</option>
              <option>Accessoires</option>
              <option>Audio</option>
              <option>Stockage</option>
              <option>Réseau</option>
              <option>Autre</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prix (TND) *</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
            <input
              type="number"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock minimum</label>
            <input
              type="number"
              value={formData.min_stock}
              onChange={(e) => setFormData({ ...formData, min_stock: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              placeholder="5"
            />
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
              onClick={handleAddProduct}
              className="flex-1 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Ajouter
            </button>
          </div>
        </form>
      </Modal>

      {/* Stock alerts */}
      {products.filter(p => p.status !== 'ok').length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center gap-3">
          <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-orange-800 text-sm font-medium">
            ⚠ {products.filter(p => p.status !== 'ok').length} produit(s) ont un stock critique ou en rupture.
          </p>
        </div>
      )}

      {/* Search & View Toggle */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4">
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher un produit, SKU, catégorie..."
            className="input-field pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-gray-200">
          <button onClick={() => setView('grid')} className={`px-3 py-1.5 text-sm ${view === 'grid' ? 'bg-primary-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
            ▦ Grille
          </button>
          <button onClick={() => setView('list')} className={`px-3 py-1.5 text-sm ${view === 'list' ? 'bg-primary-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
            ☰ Liste
          </button>
        </div>
      </div>

      {/* Grid View */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded text-xs font-medium">{p.category}</span>
                {getStockBadge(p)}
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-xs text-gray-400 mb-3">{p.sku}</p>
              <p className="text-xl font-bold text-primary-600 mb-3">{p.price}</p>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Stock</span>
                  <span className="font-semibold">{p.stock}/{p.min_stock * 2} unités</span>
                </div>
                {getStockBar(p.stock, p.min_stock)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <DataTable columns={columns} data={filtered} />
      )}
    </div>
  );
};
