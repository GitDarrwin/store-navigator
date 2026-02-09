import { Link } from 'react-router-dom';
import { ShoppingCart, Settings, MapPin, Upload, Users } from 'lucide-react';

function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Store Navigator
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Navigate your shopping experience with ease. Upload your shopping list and get
          an optimized route through the store.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {/* Customer Card */}
        <Link
          to="/customer"
          className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition transform hover:-translate-y-1"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <ShoppingCart className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Customer App</h2>
          </div>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center space-x-2">
              <Upload className="h-5 w-5 text-green-500" />
              <span>Upload shopping list (image or text)</span>
            </li>
            <li className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-green-500" />
              <span>Get optimized route through the store</span>
            </li>
          </ul>
          <div className="mt-6">
            <span className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-medium">
              Start Shopping →
            </span>
          </div>
        </Link>

        {/* Admin Card */}
        <Link
          to="/admin"
          className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition transform hover:-translate-y-1"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Settings className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Dashboard</h2>
          </div>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-500" />
              <span>Upload and manage store layout</span>
            </li>
            <li className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-500" />
              <span>Track customer count in real-time</span>
            </li>
          </ul>
          <div className="mt-6">
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium">
              Manage Store →
            </span>
          </div>
        </Link>
      </div>

      {/* Features */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Smart List Upload</h3>
            <p className="text-gray-600">Upload images or text files with your shopping list</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Route Optimization</h3>
            <p className="text-gray-600">Get the most efficient path through the store</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-teal-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Customer Tracking</h3>
            <p className="text-gray-600">Real-time visibility of store traffic</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
