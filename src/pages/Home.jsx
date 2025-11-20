import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useNotification } from '../context/NotificationContext'
import { supabase } from '../lib/supabase'
import { sampleProducts } from '../data/sampleProducts'

// 图片优化辅助函数
const getOptimizedImageUrl = (url) => {
  if (!url) return 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop&auto=format';
  
  if (url.includes('unsplash.com')) {
    return url.replace('?w=400', '?w=300&h=300&fit=crop&auto=format');
  }
  
  return url;
}

function Home() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingSample, setUsingSample] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [stockFilter, setStockFilter] = useState('all')
  const { addToCartWithStockCheck, cart } = useCart()
  const { showNotification } = useNotification()
  const navigate = useNavigate()

  const hasSupabaseCredentials = useMemo(() => {
    const url = import.meta.env.VITE_SUPABASE_URL
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!url || !key) return false
    if (url.includes('your-project-ref') || key.includes('your-anon-public-key')) {
      return false
    }
    return true
  }, [])

  useEffect(() => {
    document.title = '花语花店 - 首页'
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    if (!hasSupabaseCredentials) {
      setProducts(sampleProducts)
      setFilteredProducts(sampleProducts)
      setUsingSample(true)
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      if (data && data.length > 0) {
        setProducts(data)
        setFilteredProducts(data)
        setUsingSample(false)
      } else {
        setProducts(sampleProducts)
        setFilteredProducts(sampleProducts)
        setUsingSample(true)
      }
    } catch (error) {
      console.error('获取产品失败:', error)
      setProducts(sampleProducts)
      setFilteredProducts(sampleProducts)
      setUsingSample(true)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetail = (productId) => {
    navigate(`/product/${productId}`)
  }

  const handleAddToCart = (product) => {
    const currentCartItems = cart.find(item => item.id === product.id)
    const currentQuantity = currentCartItems ? currentCartItems.quantity : 0
    
    if (currentQuantity >= product.stock) {
      showNotification('库存不足', { variant: 'error' })
      return
    }
    
    addToCartWithStockCheck(product)
    showNotification(`已添加 ${product.name} 到购物车`, { variant: 'success' })
  }

  // 获取所有分类
  const categories = useMemo(() => {
    const cats = [...new Set(products.map(p => p.category).filter(Boolean))]
    return cats
  }, [products])

  // 筛选逻辑
  useEffect(() => {
    let filtered = products

    // 搜索筛选
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // 分类筛选
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // 价格区间筛选
    if (priceRange.min) {
      filtered = filtered.filter(product => product.price >= parseFloat(priceRange.min))
    }
    if (priceRange.max) {
      filtered = filtered.filter(product => product.price <= parseFloat(priceRange.max))
    }

    // 库存筛选
    if (stockFilter === 'inStock') {
      filtered = filtered.filter(product => product.stock > 0)
    } else if (stockFilter === 'outOfStock') {
      filtered = filtered.filter(product => product.stock === 0)
    }

    setFilteredProducts(filtered)
  }, [products, searchTerm, selectedCategory, priceRange, stockFilter])

  // 重置筛选
  const resetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('')
    setPriceRange({ min: '', max: '' })
    setStockFilter('all')
  }

  // 检查是否有活跃的筛选
  const hasActiveFilters = searchTerm || selectedCategory || priceRange.min || priceRange.max || stockFilter !== 'all'

  if (loading) {
    return (
      <div className="container">
        <div className="loading">加载中...</div>
      </div>
    )
  }

  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1>鲜花花店</h1>
          <p>传递美好与祝福，让每一束花都承载着真情实感</p>
          <div className="hero-features">
            <span>� 新鲜花材</span>
            <span>🎀 精美包装</span>
            <span>🚚 快速配送</span>
          </div>
        </div>
      </div>

      <div className="container">
        {/* 搜索和筛选区域 */}
        <div className="filters-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="搜索花束名称或描述..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <div className="search-icon">🔍</div>
          </div>

          <div className="filters-controls">
            <div className="filter-group">
              <label>分类:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                <option value="">全部分类</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>价格区间:</label>
              <div className="price-range">
                <input
                  type="number"
                  placeholder="最低价"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                  className="price-input"
                  min="0"
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="最高价"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                  className="price-input"
                  min="0"
                />
              </div>
            </div>

            <div className="filter-group">
              <label>库存:</label>
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">全部</option>
                <option value="inStock">有货</option>
                <option value="outOfStock">缺货</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button onClick={resetFilters} className="btn-reset-filters">
                重置筛选
              </button>
            )}
          </div>
        </div>

        <div className="section-header">
          <h2 className="section-title">精选花束</h2>
          <div className="results-info">
            {usingSample && (
              <span className="sample-hint">
                当前展示为示例数据，配置 Supabase 后可看到真实产品。
              </span>
            )}
            <span className="results-count">
              共找到 {filteredProducts.length} 款产品
            </span>
          </div>
        </div>
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`}>
                  <div className="product-image">
                    <img
                      src={getOptimizedImageUrl(product.image_url)}
                      alt={product.name}
                      onError={(e) => {
                        console.log(`图片加载失败: ${product.name}`);
                        e.target.src = 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop&auto=format'
                      }}
                      loading="lazy"
                    />
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price">¥{product.price}</span>
                      <span className="product-stock">
                        {product.stock > 0 ? `库存: ${product.stock}` : '缺货'}
                      </span>
                    </div>
                  </div>
                </Link>
                <button
                  className="btn-add-cart"
                  onClick={() => handleViewDetail(product.id)}
                  disabled={product.stock === 0}
                >
                  {product.stock > 0 ? '选择数量 / 下单' : '已售罄'}
                </button>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>未找到符合条件的产品</h3>
              <p>请尝试调整搜索条件或筛选条件</p>
              <button onClick={resetFilters} className="btn-primary">
                重置所有筛选
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home