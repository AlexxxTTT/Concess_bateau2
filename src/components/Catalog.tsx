import React, { useState } from 'react';
import { Search, Filter, DollarSign, Users, Zap, Package } from 'lucide-react';
import { boats } from '../data/boats';
// import { Boat } from '../types';

const Catalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'Tous les bateaux' },
    { value: 'sport', label: 'Sport' },
    { value: 'luxury', label: 'Luxe' },
    { value: 'fishing', label: 'Pêche' },
    { value: 'military', label: 'Militaire' }
  ];

  const priceRanges = [
    { value: 'all', label: 'Tous les prix' },
    { value: '0-50000', label: '0 - 50,000$' },
    { value: '50000-200000', label: '50,000 - 200,000$' },
    { value: '200000-500000', label: '200,000 - 500,000$' },
    { value: '500000+', label: '500,000$+' }
  ];

  const filteredBoats = boats.filter(boat => {
    const matchesSearch = boat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         boat.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || boat.category === selectedCategory;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(p => parseInt(p) || Infinity);
      matchesPrice = boat.price >= min && (max === Infinity ? true : boat.price <= max);
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      sport: 'bg-red-500',
      luxury: 'bg-purple-500',
      fishing: 'bg-green-500',
      military: 'bg-gray-500'
    };
    return colors[category as keyof typeof colors] || 'bg-blue-500';
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Notre <span className="text-blue-400">Catalogue</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez notre sélection premium de bateaux pour tous vos besoins nautiques
          </p>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher un bateau..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-300">
            {filteredBoats.length} bateau{filteredBoats.length > 1 ? 'x' : ''} trouvé{filteredBoats.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Boat Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBoats.map((boat) => (
            <div key={boat.id} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={boat.image} 
                  alt={boat.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${getCategoryColor(boat.category)}`}>
                    {boat.category.charAt(0).toUpperCase() + boat.category.slice(1)}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  {boat.inStock ? (
                    <span className="px-3 py-1 rounded-full bg-green-500 text-white text-sm font-semibold">
                      En stock
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-red-500 text-white text-sm font-semibold">
                      Rupture
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{boat.name}</h3>
                <p className="text-gray-400 mb-4">{boat.brand}</p>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{boat.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <Zap className="h-5 w-5 text-blue-400 mx-auto mb-1" />
                    <div className="text-white font-semibold">{boat.speed}</div>
                    <div className="text-gray-400 text-xs">km/h</div>
                  </div>
                  <div className="text-center">
                    <Users className="h-5 w-5 text-blue-400 mx-auto mb-1" />
                    <div className="text-white font-semibold">{boat.capacity}</div>
                    <div className="text-gray-400 text-xs">places</div>
                  </div>
                  <div className="text-center">
                    <Package className="h-5 w-5 text-blue-400 mx-auto mb-1" />
                    <div className="text-white font-semibold">{boat.inStock ? 'Oui' : 'Non'}</div>
                    <div className="text-gray-400 text-xs">dispo</div>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="flex justify-between items-center">
                  <div className="text-2xl font-bold text-blue-400">
                    {formatPrice(boat.price)}
                  </div>
                  <button 
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      boat.inStock 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!boat.inStock}
                  >
                    {boat.inStock ? 'Contacter' : 'Indisponible'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredBoats.length === 0 && (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Aucun bateau trouvé</h3>
            <p className="text-gray-400 mb-6">Essayez de modifier vos critères de recherche</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setPriceRange('all');
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;