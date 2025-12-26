import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, Filter, MapPin, Star } from 'lucide-react';
import VendorCard from '../components/common/VendorCard';
import MenuItemCard from '../components/common/MenuItemCard';
import { mockVendors } from '../data/mockData';
import { GhanaianDish } from '../types';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'vendors' | 'dishes'>('vendors');
  const [selectedDish, setSelectedDish] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const ghanaianDishes: GhanaianDish[] = [
    'Waakye', 'Fufu', 'Banku', 'Jollof Rice', 'Kelewele', 'Red Red',
    'Tuo Zaafi', 'Kontomire Stew', 'Palm Nut Soup', 'Groundnut Soup',
    'Light Soup', 'Tilapia', 'Grilled Chicken', 'Kenkey', 'Bofrot', 'Koko'
  ];

  const regions = [...new Set(mockVendors.map(vendor => vendor.location.region))];

  const filteredResults = useMemo(() => {
    let filtered = mockVendors.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vendor.dishes.some(dish => dish.toLowerCase().includes(searchTerm.toLowerCase())) ||
                           vendor.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDish = !selectedDish || vendor.dishes.includes(selectedDish);
      const matchesRegion = !selectedRegion || vendor.location.region === selectedRegion;
      const matchesPriceRange = !selectedPriceRange || vendor.priceRange === selectedPriceRange;
      
      return matchesSearch && matchesDish && matchesRegion && matchesPriceRange;
    });

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviewCount - a.reviewCount;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price':
          const priceOrder = { cheap: 1, moderate: 2, premium: 3 };
          return priceOrder[a.priceRange] - priceOrder[b.priceRange];
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedDish, selectedRegion, selectedPriceRange, sortBy]);

  const allMenuItems = useMemo(() => {
    return mockVendors.flatMap(vendor => 
      vendor.menuItems.map(item => ({
        ...item,
        vendorName: vendor.name,
        vendorId: vendor.id,
        vendorRating: vendor.rating
      }))
    ).filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Search Food & Vendors</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Find your favorite Ghanaian dishes or discover new vendors in your area
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Main Search */}
          <div className="flex-1">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for dishes, vendors, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
              />
            </div>
          </div>

          {/* Search Type Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSearchType('vendors')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                searchType === 'vendors'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Vendors
            </button>
            <button
              onClick={() => setSearchType('dishes')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                searchType === 'dishes'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Dishes
            </button>
          </div>
        </div>
      </div>

      {/* Quick Dish Search */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Popular Dishes</h2>
        <div className="flex flex-wrap gap-2">
          {ghanaianDishes.slice(0, 8).map(dish => (
            <button
              key={dish}
              onClick={() => {
                setSelectedDish(dish === selectedDish ? '' : dish);
                setSearchType('vendors');
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedDish === dish
                  ? 'bg-green-600 text-white'
                  : 'bg-green-50 text-green-700 hover:bg-green-100'
              }`}
            >
              {dish}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      {searchType === 'vendors' && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Regions</option>
                {regions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Prices</option>
                <option value="cheap">Budget Friendly</option>
                <option value="moderate">Moderate</option>
                <option value="premium">Premium</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviews</option>
                <option value="name">Name A-Z</option>
                <option value="price">Price: Low to High</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDish('');
                  setSelectedRegion('');
                  setSelectedPriceRange('');
                  setSortBy('rating');
                }}
                className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {searchType === 'vendors' ? 'Vendors' : 'Dishes'}
            {searchTerm && (
              <span className="text-lg font-normal text-gray-600 ml-2">
                for "{searchTerm}"
              </span>
            )}
          </h2>
          <p className="text-gray-600">
            {searchType === 'vendors' 
              ? `${filteredResults.length} vendor${filteredResults.length !== 1 ? 's' : ''} found`
              : `${allMenuItems.length} dish${allMenuItems.length !== 1 ? 'es' : ''} found`
            }
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {searchType === 'vendors' ? (
        filteredResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResults.map(vendor => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No vendors found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters.</p>
          </div>
        )
      ) : (
        allMenuItems.length > 0 ? (
          <div className="space-y-6">
            {allMenuItems.map(item => (
              <div key={`${item.vendorId}-${item.id}`} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <img
                      src={item.imageUrl || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'}
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="md:w-2/3">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                      <span className="text-xl font-bold text-green-600">GHS {item.price}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Available at:</p>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{item.vendorName}</span>
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 ml-1">{item.vendorRating}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                          Order Now
                        </button>
                        <button className="px-4 py-2 border border-green-600 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          View Vendor
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No dishes found</h3>
            <p className="text-gray-600">Try searching for different keywords.</p>
          </div>
        )
      )}

      {/* Search Tips */}
      {!searchTerm && (
        <div className="mt-12 bg-blue-50 rounded-xl p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Search Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Find Vendors</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Search by vendor name or location</li>
                <li>• Filter by price range and region</li>
                <li>• Sort by rating or number of reviews</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Find Dishes</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Search for specific dish names</li>
                <li>• Browse by popular Ghanaian dishes</li>
                <li>• Compare prices across vendors</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;