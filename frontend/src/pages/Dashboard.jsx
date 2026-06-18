import React from 'react';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { DataTable } from '../components/DataTable';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export const Dashboard = () => {
  // Mock Data for the chart
  const chartData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
    datasets: [
      {
        fill: true,
        label: 'Revenus (TND)',
        data: [12000, 19000, 15000, 22000, 28000, 32000],
        borderColor: 'rgb(59, 130, 246)', // Tailwind blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { borderDash: [4, 4] } },
      x: { grid: { display: false } }
    }
  };

  // Mock Data for latest orders
  const latestOrders = [
    { id: 'ORD-1092', customer: 'Acme Corp', amount: '12,500 TND', status: 'delivered', date: 'Aujourd\'hui' },
    { id: 'ORD-1091', customer: 'TechSolutions', amount: '3,200 TND', status: 'shipped', date: 'Hier' },
    { id: 'ORD-1090', customer: 'Global Industries', amount: '45,000 TND', status: 'processing', date: 'Hier' },
    { id: 'ORD-1089', customer: 'SaaS Inc', amount: '1,500 TND', status: 'pending', date: '16 Juin' },
  ];

  const orderColumns = [
    { header: 'Référence', accessor: 'id' },
    { header: 'Client', accessor: 'customer' },
    { header: 'Montant', accessor: 'amount' },
    { header: 'Statut', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Date', accessor: 'date' },
  ];

  // Icons (Heroicons SVGs)
  const IconMoney = <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
  const IconCart = <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
  const IconUsers = <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
  const IconWarning = <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
          <p className="text-gray-500 mt-1">Bienvenue sur OrderOps. Voici l'état de votre activité aujourd'hui.</p>
        </div>
        <button className="btn btn-primary">
          + Nouvelle Commande
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Revenus Total" value="128,000 TND" subtitle="vs mois dernier" trend="12%" trendUp={true} icon={IconMoney} />
        <Card title="Commandes du mois" value="342" subtitle="vs mois dernier" trend="5%" trendUp={true} icon={IconCart} />
        <Card title="Nouveaux Clients" value="45" subtitle="vs mois dernier" trend="2%" trendUp={false} icon={IconUsers} />
        <Card title="Alertes Stock" value="12" subtitle="Produits en rupture" icon={IconWarning} />
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Évolution des Revenus</h2>
          <div className="h-72">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Mini Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Dernières Commandes</h2>
            <a href="/orders" className="text-sm text-primary-600 hover:text-primary-700 font-medium">Voir tout</a>
          </div>
          <div className="flex-1">
            <div className="space-y-4">
              {latestOrders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex justify-between items-center pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-gray-900">{order.id}</p>
                    <p className="text-sm text-gray-500">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{order.amount}</p>
                    <StatusBadge status={order.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full Table */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Commandes Récentes (Détaillé)</h2>
        <DataTable columns={orderColumns} data={latestOrders} />
      </div>
    </div>
  );
};
