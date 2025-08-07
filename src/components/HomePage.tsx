import React from 'react';
import { Anchor, Users, Shield, Award } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const features = [
    {
      icon: <Anchor className="h-12 w-12 text-blue-400" />,
      title: 'Plus grand catalogue',
      description: 'La plus grande sélection de bateaux de Los Santos, des jet skis aux yachts de luxe.'
    },
    {
      icon: <Users className="h-12 w-12 text-blue-400" />,
      title: 'Service client premium',
      description: 'Notre équipe d\'experts est disponible 24/7 pour vous accompagner dans votre achat.'
    },
    {
      icon: <Shield className="h-12 w-12 text-blue-400" />,
      title: 'Garantie totale',
      description: 'Tous nos bateaux sont garantis et vérifiés par nos mécaniciens certifiés.'
    },
    {
      icon: <Award className="h-12 w-12 text-blue-400" />,
      title: 'Prix compétitifs',
      description: 'Les meilleurs prix du marché avec des facilités de paiement flexibles.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200)'
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Los Santos <span className="text-blue-400">Marine</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Le concessionnaire maritime de référence de Los Santos. Découvrez notre collection exclusive de bateaux pour tous vos besoins.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('catalog')}
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 text-lg font-semibold"
            >
              Voir le Catalogue
            </button>
            <button 
              onClick={() => onNavigate('apply')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-gray-900 transform hover:scale-105 transition-all duration-200 text-lg font-semibold"
            >
              Nous Rejoindre
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Pourquoi nous choisir ?</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Depuis 2015, nous sommes le leader du secteur maritime à Los Santos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
                <div className="flex justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">500+</div>
              <div className="text-blue-200 text-lg">Bateaux vendus</div>
            </div>
            <div>
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">150+</div>
              <div className="text-blue-200 text-lg">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-200 text-lg">Support client</div>
            </div>
            <div>
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">98%</div>
              <div className="text-blue-200 text-lg">Taux de satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Rejoignez notre équipe
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Nous recherchons des vendeurs passionnés et des mécaniciens expérimentés pour rejoindre notre équipe dynamique.
          </p>
          <button 
            onClick={() => onNavigate('apply')}
            className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 text-lg font-semibold"
          >
            Postuler Maintenant
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;