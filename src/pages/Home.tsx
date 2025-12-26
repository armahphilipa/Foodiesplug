import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, Users } from "lucide-react";

const Home = () => {
  const popularDishes = [
    "Waakye",
    "Jollof Rice",
    "Fufu",
    "Banku",
    "Kelewele",
    "Red Red",
  ];

  const features = [
    {
      icon: MapPin,
      title: "Find Nearby Vendors",
      description: "Discover authentic Ghanaian food vendors in your area",
    },
    {
      icon: Search,
      title: "Search by Dish",
      description: "Looking for specific dishes? Find vendors who serve them",
    },
    {
      icon: Star,
      title: "Read Reviews",
      description: "See what others say about food quality and affordability",
    },
    {
      icon: Users,
      title: "Community Recommendations",
      description: "Get recommendations from fellow food lovers",
    },
  ];

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoElement.play().catch(() => {});
          } else {
            videoElement.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(videoElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center">
        <video
          ref={videoRef}
          src="/videos/spaghetti.mp4"
          className="absolute top-0 left-0 w-full h-full object-cover"
          muted
          loop
          playsInline
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Discover Authentic
            <span className="block text-yellow-400">Ghanaian Cuisine</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
            Find the best local food vendors serving delicious, affordable
            Ghanaian dishes near you
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for dishes, vendors, or locations..."
                className="w-full px-6 py-4 text-lg rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:ring-opacity-30"
              />
              <button className="absolute right-2 top-2 bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-full transition-colors">
                <Search className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/vendors"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-colors"
            >
              Browse Vendors
            </Link>
            <Link
              to="/map"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-green-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-colors"
            >
              View Map
            </Link>
          </div>
        </div>
      </div>

      {/* Popular Dishes */}
      <div className="py-16 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Popular Ghanaian Dishes
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {popularDishes.map((dish) => (
              <Link
                key={dish}
                to={`/search?dish=${encodeURIComponent(dish)}`}
                className="bg-green-50 hover:bg-green-100 text-green-700 px-6 py-3 rounded-full font-medium transition-colors border border-green-200"
              >
                {dish}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose GhanaFood?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We connect you with authentic Ghanaian food vendors, helping you
              discover delicious, affordable meals in your community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {title}
                </h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action for Vendors */}
      <div className="py-16 bg-yellow-50 relative z-10">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Are you a food vendor?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our platform and connect with customers looking for authentic
            Ghanaian cuisine
          </p>
          <Link
            to="/vendor-signup"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-colors inline-flex items-center space-x-2"
          >
            <span>Register Your Business</span>
            <MapPin className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
