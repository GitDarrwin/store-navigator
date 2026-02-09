import { useState, useEffect, useRef } from 'react';
import {
  Settings,
  Users,
  MapPin,
  Package,
  Upload,
  RefreshCw,
  Plus,
  Trash2,
} from 'lucide-react';
import axios from 'axios';
import StoreMap from '../components/StoreMap';

interface StoreLayout {
  id: string;
  name: string;
  width: number;
  height: number;
  imageUrl?: string;
  aisles: Array<{
    id: string;
    name: string;
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
  entrance: { x: number; y: number };
  exit: { x: number; y: number };
}

interface StoreItem {
  id: string;
  name: string;
  category: string;
  aisle: string;
  position: { x: number; y: number };
  shelf?: number;
}

interface CustomerStats {
  currentInStore: number;
  todayTotal: number;
  avgVisitTimeMinutes: number;
  peakHour: string;
}

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'layout' | 'items'>('overview');
  const [layout, setLayout] = useState<StoreLayout | null>(null);
  const [items, setItems] = useState<StoreItem[]>([]);
  const [stats, setStats] = useState<CustomerStats | null>(null);
  const [customerCount, setCustomerCount] = useState(0);
  const [newItem, setNewItem] = useState({
    name: '',
    category: '',
    aisle: 'Aisle 1',
    positionX: 100,
    positionY: 150,
    shelf: 1,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch initial data
  useEffect(() => {
    fetchLayout();
    fetchItems();
    fetchStats();
    fetchCustomerCount();

    // Poll customer count every 10 seconds
    const interval = setInterval(fetchCustomerCount, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchLayout = async () => {
    try {
      const response = await axios.get<StoreLayout>('/api/store/layout');
      setLayout(response.data);
    } catch (err) {
      console.error('Failed to fetch layout');
    }
  };

  const fetchItems = async () => {
    try {
      const response = await axios.get<StoreItem[]>('/api/store/items');
      setItems(response.data);
    } catch (err) {
      console.error('Failed to fetch items');
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get<CustomerStats>('/api/customers/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Failed to fetch stats');
    }
  };

  const fetchCustomerCount = async () => {
    try {
      const response = await axios.get<{ count: number }>('/api/customers/count');
      setCustomerCount(response.data.count);
    } catch (err) {
      console.error('Failed to fetch customer count');
    }
  };

  const handleLayoutUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('layout', file);
      await axios.post('/api/store/layout/upload', formData);
      fetchLayout();
    } catch (err) {
      console.error('Failed to upload layout');
    }
  };

  const handleAddItem = async () => {
    if (!newItem.name || !newItem.category) return;

    try {
      await axios.post('/api/store/items', {
        name: newItem.name,
        category: newItem.category,
        aisle: newItem.aisle,
        position: { x: newItem.positionX, y: newItem.positionY },
        shelf: newItem.shelf,
      });
      fetchItems();
      setNewItem({
        name: '',
        category: '',
        aisle: 'Aisle 1',
        positionX: 100,
        positionY: 150,
        shelf: 1,
      });
    } catch (err) {
      console.error('Failed to add item');
    }
  };

  const handleDeleteItem = async (id: string) => {
    try {
      await axios.delete(`/api/store/items/${id}`);
      fetchItems();
    } catch (err) {
      console.error('Failed to delete item');
    }
  };

  const simulateCustomerEnter = async () => {
    try {
      await axios.post('/api/customers/enter');
      fetchCustomerCount();
      fetchStats();
    } catch (err) {
      console.error('Failed to add customer');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <Settings className="h-7 w-7 mr-2 text-blue-600" />
          Admin Dashboard
        </h1>
        <button
          onClick={() => {
            fetchLayout();
            fetchItems();
            fetchStats();
            fetchCustomerCount();
          }}
          className="flex items-center px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
        >
          <RefreshCw className="h-5 w-5 mr-2" />
          Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium border-b-2 transition ${
            activeTab === 'overview'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Users className="h-5 w-5 inline mr-2" />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('layout')}
          className={`px-4 py-2 font-medium border-b-2 transition ${
            activeTab === 'layout'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <MapPin className="h-5 w-5 inline mr-2" />
          Store Layout
        </button>
        <button
          onClick={() => setActiveTab('items')}
          className={`px-4 py-2 font-medium border-b-2 transition ${
            activeTab === 'items'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Package className="h-5 w-5 inline mr-2" />
          Items Management
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Customer Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Currently in Store</p>
                  <p className="text-3xl font-bold text-green-600">{customerCount}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Today's Visitors</p>
                  <p className="text-3xl font-bold text-blue-600">{stats?.todayTotal || 0}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Avg. Visit Time</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {stats?.avgVisitTimeMinutes || 0}m
                  </p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <RefreshCw className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Items</p>
                  <p className="text-3xl font-bold text-orange-600">{items.length}</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <Package className="h-8 w-8 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Simulate Customer Entry */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">Simulate Customer Activity</h3>
            <button
              onClick={simulateCustomerEnter}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <Plus className="h-5 w-5 inline mr-2" />
              Customer Enters Store
            </button>
          </div>

          {/* Store Map Preview */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">Store Layout Preview</h3>
            <StoreMap route={[]} />
          </div>
        </div>
      )}

      {/* Layout Tab */}
      {activeTab === 'layout' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">Upload Store Layout</h3>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-blue-500 transition"
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Click to upload store layout image</p>
              <p className="text-sm text-gray-400 mt-2">This will be displayed as the store map</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLayoutUpload}
              className="hidden"
            />

            {/* Layout Details */}
            {layout && (
              <div className="mt-6 space-y-4">
                <h4 className="font-medium">Current Layout</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded">
                    <span className="text-gray-500">Name:</span> {layout.name}
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <span className="text-gray-500">Size:</span> {layout.width}x{layout.height}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <span className="text-gray-500">Aisles:</span>
                  <ul className="mt-2 space-y-1">
                    {layout.aisles.map((aisle) => (
                      <li key={aisle.id} className="text-sm">
                        • {aisle.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">Layout Preview</h3>
            <StoreMap route={[]} showLabels />
          </div>
        </div>
      )}

      {/* Items Tab */}
      {activeTab === 'items' && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Add New Item */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">Add New Item</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Milk"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Dairy"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Aisle
                </label>
                <select
                  value={newItem.aisle}
                  onChange={(e) => setNewItem({ ...newItem, aisle: e.target.value })}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option>Aisle 1</option>
                  <option>Aisle 2</option>
                  <option>Aisle 3</option>
                  <option>Aisle 4</option>
                  <option>Aisle 5</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Position X
                  </label>
                  <input
                    type="number"
                    value={newItem.positionX}
                    onChange={(e) =>
                      setNewItem({ ...newItem, positionX: parseInt(e.target.value) })
                    }
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Position Y
                  </label>
                  <input
                    type="number"
                    value={newItem.positionY}
                    onChange={(e) =>
                      setNewItem({ ...newItem, positionY: parseInt(e.target.value) })
                    }
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <button
                onClick={handleAddItem}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="h-5 w-5 inline mr-2" />
                Add Item
              </button>
            </div>
          </div>

          {/* Items List */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">All Items ({items.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-3">Name</th>
                    <th className="text-left p-3">Category</th>
                    <th className="text-left p-3">Aisle</th>
                    <th className="text-left p-3">Position</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-t hover:bg-gray-50">
                      <td className="p-3 font-medium">{item.name}</td>
                      <td className="p-3 text-gray-600">{item.category}</td>
                      <td className="p-3 text-gray-600">{item.aisle}</td>
                      <td className="p-3 text-gray-600">
                        ({item.position.x}, {item.position.y})
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
