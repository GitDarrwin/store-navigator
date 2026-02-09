import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Store, ShoppingCart, Settings } from 'lucide-react';
import CustomerApp from './pages/CustomerApp';
import AdminDashboard from './pages/AdminDashboard';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="flex items-center space-x-2">
                <Store className="h-8 w-8" />
                <span className="text-xl font-bold">Store Navigator</span>
              </Link>
              <div className="flex space-x-4">
                <Link
                  to="/customer"
                  className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Customer</span>
                </Link>
                <Link
                  to="/admin"
                  className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  <Settings className="h-5 w-5" />
                  <span>Admin</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/customer" element={<CustomerApp />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
