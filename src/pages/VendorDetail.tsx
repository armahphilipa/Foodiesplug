import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Star, 
  Clock, 
  CheckCircle, 
  ArrowLeft,
  ShoppingCart,
  Heart
} from 'lucide-react';
import { mockVendors, mockReviews } from '../data/mockData';
import MenuItemCard from '../components/common/MenuItemCard';
import { MenuItem } from '../types';

const VendorDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('menu');
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);

  const vendor = mockVendors.find(v => v.id === id);
  const vendorReviews = mockReviews.filter(r => r.vendorId === id);

  if (!vendor) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vendor Not Found</h1>
          <Link to="/vendors" className="text-green-600 hover:text-green-700">
            ← Back to Vendors
          </Link>
        </div>
      </div>
    );
  }

  const addToCart = (item: MenuItem) => {
    setCart([...cart, item]);
    // You could show a toast notification here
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link 
        to="/vendors" 
        className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Vendors
      </Link>

      {/* Vendor Header */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
        <div className="relative h-64 md:h-80">
          <img
            src={vendor.imageUrl || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={vendor.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl md:text-4xl font-bold">{vendor.name}</h1>
              {vendor.isVerified && (
                <CheckCircle className="w-8 h-8 text-green-400" />
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                <span>{vendor.rating} ({vendor.reviewCount} reviews)</span>
              </div>
              <span className="px-2 py-1 bg-white bg-opacity-20 rounded-full">
                {getPriceRangeText(vendor.priceRange)}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-6 right-6 p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
          >
            <Heart className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-white'}`} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <p className="text-gray-600 mb-4">{vendor.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {vendor.dishes.map(dish => (
                  <span
                    key={dish}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                  >
                    {dish}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-3 text-green-600" />
                <div>
                  <p className="font-medium">{vendor.location.address}</p>
                  <p className="text-sm">{vendor.location.city}, {vendor.location.region}</p>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600">
                <Phone className="w-5 h-5 mr-3 text-green-600" />
                <span>{vendor.phone}</span>
              </div>
              
              <div className="flex items-center text-gray-600">
                <Clock className="w-5 h-5 mr-3 text-green-600" />
                <span>Open Daily 8:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-md mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'menu', label: 'Menu', count: vendor.menuItems.length },
              { id: 'reviews', label: 'Reviews', count: vendorReviews.length },
              { id: 'info', label: 'Information' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Menu Tab */}
          {activeTab === 'menu' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Our Menu</h2>
                {cart.length > 0 && (
                  <div className="flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg">
                    <ShoppingCart className="w-4 h-4" />
                    <span>{cart.length} items in cart</span>
                  </div>
                )}
              </div>
              
              {vendor.menuItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vendor.menuItems.map(item => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onAddToCart={addToCart}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Menu items coming soon!</p>
                </div>
              )}
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
              
              {vendorReviews.length > 0 ? (
                <div className="space-y-6">
                  {vendorReviews.map(review => (
                    <div key={review.id} className="border-b border-gray-200 pb-6">
                      <div className="flex items-start space-x-4">
                        <img
                          src={review.userAvatar || 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'}
                          alt={review.userName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-gray-900">{review.userName}</h3>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600 mb-2">{review.comment}</p>
                          <p className="text-sm text-gray-500">
                            {review.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                </div>
              )}
            </div>
          )}

          {/* Information Tab */}
          {activeTab === 'info' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Vendor Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 text-green-600 mr-3" />
                      <span>{vendor.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p>{vendor.location.address}</p>
                        <p className="text-sm text-gray-600">{vendor.location.city}, {vendor.location.region}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Details</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium">Price Range: </span>
                      <span className="text-gray-600">{getPriceRangeText(vendor.priceRange)}</span>
                    </div>
                    <div>
                      <span className="font-medium">Verified: </span>
                      <span className={vendor.isVerified ? 'text-green-600' : 'text-gray-600'}>
                        {vendor.isVerified ? 'Yes' : 'No'}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium">Member Since: </span>
                      <span className="text-gray-600">{vendor.createdAt.toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Order CTA */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-medium">{cart.length} items</span>
            <button className="bg-white text-green-600 px-4 py-1 rounded-full text-sm font-medium ml-2">
              Order Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorDetail;