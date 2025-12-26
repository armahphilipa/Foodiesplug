import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Phone, CheckCircle } from 'lucide-react';
import { Vendor } from '../../types';

interface VendorCardProps {
  vendor: Vendor;
}

const VendorCard: React.FC<VendorCardProps> = ({ vendor }) => {
  const getPriceRangeColor = (priceRange: string) => {
    switch (priceRange) {
      case 'cheap': return 'text-green-600 bg-green-100';
      case 'moderate': return 'text-yellow-600 bg-yellow-100';
      case 'premium': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriceRangeText = (priceRange: string) => {
    switch (priceRange) {
      case 'cheap': return 'Budget Friendly';
      case 'moderate': return 'Moderate';
      case 'premium': return 'Premium';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img
          src={vendor.imageUrl || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'}
          alt={vendor.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriceRangeColor(vendor.priceRange)}`}>
            {getPriceRangeText(vendor.priceRange)}
          </span>
        </div>
        {vendor.isVerified && (
          <div className="absolute top-3 left-3">
            <CheckCircle className="w-6 h-6 text-green-500 bg-white rounded-full" />
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
            {vendor.name}
          </h3>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{vendor.rating}</span>
            <span className="text-sm text-gray-500">({vendor.reviewCount})</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{vendor.description}</p>
        
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{vendor.location.city}, {vendor.location.region}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Phone className="w-4 h-4 mr-1" />
          <span>{vendor.phone}</span>
        </div>
        
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Popular Dishes:</p>
          <div className="flex flex-wrap gap-1">
            {vendor.dishes.slice(0, 3).map((dish) => (
              <span
                key={dish}
                className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full"
              >
                {dish}
              </span>
            ))}
            {vendor.dishes.length > 3 && (
              <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-full">
                +{vendor.dishes.length - 3} more
              </span>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Link
            to={`/vendor/${vendor.id}`}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors"
          >
            View Menu
          </Link>
          <Link
            to={`/map/${vendor.id}`}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors"
          >
            Directions
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VendorCard;
