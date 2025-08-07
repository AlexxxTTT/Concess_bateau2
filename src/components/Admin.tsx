import React, { useState } from 'react';
import { Shield, Users, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { Application } from '../types';

interface AdminProps {
  onNavigate: (page: string) => void;
}

const Admin: React.FC<AdminProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  // Données simulées des candidatures
  const [applications, setApplications] = useState<Application[]>([
    {
      id: '1',
      userId: '2',
      username: 'player1',
      position: 'vendeur',
      experience: 'J\'ai 3 ans d\'expérience dans la vente automobile et 2 ans dans le secteur nautique.',
      motivation: 'Je souhaite rejoindre votre équipe car j\'ai une passion pour les bateaux et j\'ai l\'expérience nécessaire pour conseiller au mieux vos clients.',
      status: 'pending',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      userId: '3',
      username: 'mechanic_pro',
      position: 'mecanicien',
      experience: 'Mécanicien naval depuis 5 ans, spécialisé dans les moteurs hors-bord et les systèmes hydrauliques.',
      motivation: 'Votre réputation dans le secteur m\'attire. Je cherche un environnement où je peux mettre à profit mes compétences techniques.',
      status: 'approved',
      createdAt: '2024-01-10'
    },
    {
      id: '3',
      userId: '4',
      username: 'sales_expert',
      position: 'directeur-commercial',
      experience: '8 ans d\'expérience commerciale dont 4 en management d\'équipe. Résultats constants au-dessus des objectifs.',
      motivation: 'Je veux diriger une équipe commerciale dynamique et contribuer au développement de Los Santos Marine.',
      status: 'rejected',
      createdAt: '2024-01-08'
    }
  ]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <Shield className="mx-auto h-16 w-16 text-red-400 mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Accès refusé</h2>
          <p className="text-gray-400 mb-8">
            Vous n'avez pas les permissions nécessaires pour accéder à cette page.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  const handleStatusChange = (applicationId: string, newStatus: 'approved' | 'rejected') => {
    setApplications(prev => 
      prev.map(app => 
        app.id === applicationId 
          ? { ...app, status: newStatus }
          : app
      )
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-400" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-400" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'approved':
        return 'Approuvée';
      case 'rejected':
        return 'Rejetée';
      default:
        return 'Inconnu';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 border-yellow-500 text-yellow-400';
      case 'approved':
        return 'bg-green-500/10 border-green-500 text-green-400';
      case 'rejected':
        return 'bg-red-500/10 border-red-500 text-red-400';
      default:
        return 'bg-gray-500/10 border-gray-500 text-gray-400';
    }
  };

  const stats = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    approved: applications.filter(app => app.status === 'approved').length,
    rejected: applications.filter(app => app.status === 'rejected').length
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Shield className="mx-auto h-12 w-12 text-blue-400 mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">
            Administration
          </h1>
          <p className="text-xl text-gray-300">
            Gestion des candidatures et des employés
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total</p>
                <p className="text-3xl font-bold text-white">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">En attente</p>
                <p className="text-3xl font-bold text-yellow-400">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-400" />
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Approuvées</p>
                <p className="text-3xl font-bold text-green-400">{stats.approved}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Rejetées</p>
                <p className="text-3xl font-bold text-red-400">{stats.rejected}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-400" />
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700">
            <h2 className="text-2xl font-semibold text-white flex items-center space-x-2">
              <Users className="h-6 w-6 text-blue-400" />
              <span>Candidatures</span>
            </h2>
          </div>

          <div className="divide-y divide-gray-700">
            {applications.map((application) => (
              <div key={application.id} className="p-6 hover:bg-gray-750 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {application.username}
                    </h3>
                    <p className="text-gray-400">
                      Poste : <span className="text-blue-400 capitalize">{application.position.replace('-', ' ')}</span>
                    </p>
                    <p className="text-gray-400 text-sm">
                      Candidature du {new Date(application.createdAt).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span className="text-sm font-medium">{getStatusText(application.status)}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-white font-medium mb-2">Expérience :</h4>
                    <p className="text-gray-300 text-sm">{application.experience}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium mb-2">Motivation :</h4>
                    <p className="text-gray-300 text-sm">{application.motivation}</p>
                  </div>
                </div>

                {application.status === 'pending' && (
                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={() => handleStatusChange(application.id, 'approved')}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Approuver</span>
                    </button>
                    <button
                      onClick={() => handleStatusChange(application.id, 'rejected')}
                      className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Rejeter</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {applications.length === 0 && (
            <div className="text-center py-16">
              <FileText className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Aucune candidature</h3>
              <p className="text-gray-400">Les nouvelles candidatures apparaîtront ici</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;