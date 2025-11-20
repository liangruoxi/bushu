import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { getCartCount } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const isProductDetail = location.pathname.startsWith('/product/')
  const isCartPage = location.pathname === '/cart'
  const showBackButton = isProductDetail || isCartPage

  const handleBack = () => {
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-left">
          {showBackButton && (
            <button className="navbar-back-btn" onClick={handleBack}>
              ← 返回
            </button>
          )}
          <Link to="/" className="logo">
            <span className="logo-icon" aria-hidden="true">
              🌸
            </span>
            花语花店
            <span className="logo-icon logo-icon-alt" aria-hidden="true">
              🌻
            </span>
          </Link>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">首页</Link>
          <Link to="/about" className="nav-link">关于我们</Link>
          <Link to="/orders" className="nav-link">订单历史</Link>
          <Link to="/cart" className="nav-link">
            购物车
            {getCartCount() > 0 && (
              <span className="cart-badge">{getCartCount()}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

