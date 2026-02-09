import { useState, useRef } from 'react';
import { Upload, FileText, Image, MapPin, ShoppingCart, Navigation } from 'lucide-react';
import axios from 'axios';
import StoreMap from '../components/StoreMap';

interface RoutePoint {
  itemName: string;
  position: { x: number; y: number };
  aisle: string;
  order: number;
}

interface RouteResponse {
  route: {
    id: string;
    points: RoutePoint[];
    totalDistance: number;
    estimatedTime: number;
  };
  notFound: string[];
  message: string;
  parsedItems?: string[];
  extractedText?: string;
}

function CustomerApp() {
  const [inputMode, setInputMode] = useState<'text' | 'file' | 'image'>('text');
  const [textInput, setTextInput] = useState('');
  const [route, setRoute] = useState<RouteResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleTextSubmit = async () => {
    if (!textInput.trim()) {
      setError('Please enter some items');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const items = textInput.split('\n').filter((item) => item.trim());
      const response = await axios.post<RouteResponse>('/api/shopping/list/text', { items });
      setRoute(response.data);
    } catch (err) {
      setError('Failed to process shopping list');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('shoppingList', file);
      const response = await axios.post<RouteResponse>('/api/shopping/list/file', formData);
      setRoute(response.data);
    } catch (err) {
      setError('Failed to process file');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('shoppingListImage', file);
      const response = await axios.post<RouteResponse>('/api/shopping/list/image', formData);
      setRoute(response.data);
    } catch (err) {
      setError('Failed to process image. Make sure it contains readable text.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <ShoppingCart className="h-7 w-7 mr-2 text-green-600" />
          Upload Your Shopping List
        </h1>

        {/* Input Mode Tabs */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setInputMode('text')}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${
              inputMode === 'text'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FileText className="h-5 w-5 mr-2" />
            Type Items
          </button>
          <button
            onClick={() => setInputMode('file')}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${
              inputMode === 'file'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Upload className="h-5 w-5 mr-2" />
            Upload Text File
          </button>
          <button
            onClick={() => setInputMode('image')}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${
              inputMode === 'image'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Image className="h-5 w-5 mr-2" />
            Upload Image
          </button>
        </div>

        {/* Text Input */}
        {inputMode === 'text' && (
          <div className="space-y-4">
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter items (one per line):&#10;Milk&#10;Bread&#10;Apples&#10;Cheese"
              className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />
            <button
              onClick={handleTextSubmit}
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Generate Route'}
            </button>
          </div>
        )}

        {/* File Upload */}
        {inputMode === 'file' && (
          <div className="space-y-4">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-green-500 transition"
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Click to upload a text file (.txt)</p>
              <p className="text-sm text-gray-400 mt-2">Items should be on separate lines</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        )}

        {/* Image Upload */}
        {inputMode === 'image' && (
          <div className="space-y-4">
            <div
              onClick={() => imageInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-green-500 transition"
            >
              <Image className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Click to upload an image of your shopping list</p>
              <p className="text-sm text-gray-400 mt-2">Supports JPG, PNG (OCR will extract text)</p>
            </div>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-4 p-4 bg-blue-100 text-blue-700 rounded-lg flex items-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-700 mr-3"></div>
            Processing your shopping list...
          </div>
        )}
      </div>

      {/* Route Results */}
      {route && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Route Info */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Navigation className="h-6 w-6 mr-2 text-blue-600" />
              Your Optimized Route
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-blue-600">{route.route.points.length}</p>
                <p className="text-sm text-gray-600">Items Found</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-3xl font-bold text-green-600">~{route.route.estimatedTime}</p>
                <p className="text-sm text-gray-600">Minutes</p>
              </div>
            </div>

            {/* Route Steps */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  ▶
                </div>
                <div>
                  <p className="font-medium">Start: Entrance</p>
                </div>
              </div>

              {route.route.points.map((point, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {point.order}
                  </div>
                  <div>
                    <p className="font-medium">{point.itemName}</p>
                    <p className="text-sm text-gray-500">{point.aisle}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                  ■
                </div>
                <div>
                  <p className="font-medium">End: Exit / Checkout</p>
                </div>
              </div>
            </div>

            {/* Not Found Items */}
            {route.notFound.length > 0 && (
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <p className="font-medium text-yellow-800 mb-2">Items not found in store:</p>
                <ul className="list-disc list-inside text-yellow-700">
                  {route.notFound.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Store Map */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="h-6 w-6 mr-2 text-red-600" />
              Store Map
            </h2>
            <StoreMap route={route.route.points} />
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerApp;
