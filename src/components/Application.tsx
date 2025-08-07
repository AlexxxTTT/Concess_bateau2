import React, { useState } from 'react';
import { Send, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ApplicationProps {
  onNavigate: (page: string) => void;
}

const Application: React.FC<ApplicationProps> = ({ onNavigate }) => {
  const { user, isAuthenticated } = useAuth();
  const [position, setPosition] = useState('');
  const [experience, setExperience] = useState('');
  const [motivation, setMotivation] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const positions = [
    { value: 'vendeur', label: 'Vendeur' },
    { value: 'mecanicien', label: 'Mécanicien' },
    { value: 'directeur-commercial', label: 'Directeur Commercial' },
    { value: 'responsable-stock', label: 'Responsable Stock' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation d'envoi de candidature
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1500);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <Briefcase className="mx-auto h-16 w-16 text-blue-400 mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Connexion requise</h2>
          <p className="text-gray-400 mb-8">
            Vous devez être connecté pour postuler à un emploi.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => onNavigate('login')}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Se connecter
            </button>
            <button
              onClick={() => onNavigate('register')}
              className="w-full px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Créer un compte
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-green-500 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            <Send className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Candidature envoyée !</h2>
          <p className="text-gray-400 mb-8">
            Votre candidature a été envoyée avec succès. Notre équipe RH vous contactera dans les plus brefs délais.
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

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <Briefcase className="mx-auto h-12 w-12 text-blue-400 mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">
            Rejoignez notre équipe
          </h1>
          <p className="text-xl text-gray-300">
            Nous recherchons des talents passionnés pour rejoindre Los Santos Marine
          </p>
        </div>

        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white mb-2">
              Bonjour {user?.username} !
            </h2>
            <p className="text-gray-400">
              Remplissez ce formulaire pour postuler à un poste chez nous.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="position" className="block text-sm font-medium text-gray-300 mb-2">
                Poste souhaité *
              </label>
              <select
                id="position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                required
                className="w-full px-3 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Sélectionnez un poste</option>
                {positions.map(pos => (
                  <option key={pos.value} value={pos.value}>
                    {pos.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-2">
                Expérience professionnelle *
              </label>
              <textarea
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                required
                rows={4}
                className="w-full px-3 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Décrivez votre expérience dans le domaine nautique ou commercial..."
              />
            </div>

            <div>
              <label htmlFor="motivation" className="block text-sm font-medium text-gray-300 mb-2">
                Lettre de motivation *
              </label>
              <textarea
                id="motivation"
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                required
                rows={6}
                className="w-full px-3 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Expliquez pourquoi vous souhaitez rejoindre notre équipe..."
              />
            </div>

            <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4">
              <h3 className="text-blue-400 font-semibold mb-2">Ce que nous offrons :</h3>
              <ul className="text-blue-300 text-sm space-y-1">
                <li>• Salaire compétitif + commissions</li>
                <li>• Formation complète</li>
                <li>• Évolution de carrière</li>
                <li>• Ambiance de travail conviviale</li>
                <li>• Horaires flexibles</li>
              </ul>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {isLoading ? (
                <span>Envoi en cours...</span>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Envoyer ma candidature</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-8 bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-white font-semibold mb-3">Processus de recrutement :</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">1</div>
              <span className="text-gray-300">Candidature en ligne</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">2</div>
              <span className="text-gray-400">Entretien téléphonique (24-48h)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">3</div>
              <span className="text-gray-400">Entretien en personne</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">4</div>
              <span className="text-gray-400">Intégration et formation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Application;