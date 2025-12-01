import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'cart'>('home');

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar onCartClick={() => setCurrentPage('cart')} />
        {currentPage === 'home' ? (
          <Home />
        ) : (
          <Cart onBackClick={() => setCurrentPage('home')} />
        )}
      </div>
    </CartProvider>
  );
}

export default App;
