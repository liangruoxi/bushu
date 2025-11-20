import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { NotificationProvider } from './context/NotificationContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import About from './pages/About'
import OrderHistory from './pages/OrderHistory'

function App() {
  return (
    <CartProvider>
      <NotificationProvider>
        <Router>
          <div className="app">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/orders" element={<OrderHistory />} />
              </Routes>
            </main>
            <footer className="footer">
              <div className="container">
                <p>&copy; 2025 花语花店. 传递美好与祝福</p>
              </div>
            </footer>
          </div>
        </Router>
      </NotificationProvider>
    </CartProvider>
  )
}

export default App

