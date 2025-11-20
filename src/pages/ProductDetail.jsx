import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useCart } from '../context/CartContext'
import { useNotification } from '../context/NotificationContext'

// 图片优化辅助函数
const getOptimizedImageUrl = (url) => {
  if (!url) return 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop&auto=format';
  
  if (url.includes('unsplash.com')) {
    return url.replace('?w=400', '?w=500&h=500&fit=crop&auto=format');
  }
  
  return url;
}

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const { addToCart, addToCartWithStockCheck, cart } = useCart()
  const { showNotification } = useNotification()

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
    document.title = `${product?.name || '产品详情'} - 花语花店`
  }, [product])

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    if (!hasSupabaseCredentials) {
      // 如果没有配置 Supabase，直接显示错误
      setProduct(null)
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      
      if (data) {
        setProduct(data)
      } else {
        setProduct(null)
      }
    } catch (error) {
      console.error('获取产品详情失败:', error)
      setProduct(null)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (product && product.stock > 0) {
      // 添加指定数量的产品到购物车
      const finalQuantity = quantity === '' ? 1 : quantity
      addToCartWithStockCheck({ ...product, quantity: finalQuantity })
      showNotification(`已添加 ${finalQuantity} 件「${product.name}」到购物车`)
    }
  }

  const handleBuyNow = () => {
    if (product && product.stock > 0) {
      // 检查购物车中是否已有此商品
      const existingItem = cart.find(item => item.id === product.id)
      
      if (existingItem) {
        // 如果购物车中已有此商品，直接跳转到购物车页面
        navigate('/cart')
      } else {
        // 如果没有，添加商品后跳转
        const finalQuantity = quantity === '' ? 1 : quantity
        addToCartWithStockCheck({ ...product, quantity: finalQuantity })
        showNotification(`已添加 ${finalQuantity} 件「${product.name}」到购物车`, {
          variant: 'info',
        })
        navigate('/cart')
      }
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">加载中...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>产品未找到</h2>
          <p>请检查产品ID是否正确</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="product-detail">
        {/* 面包屑导航 */}
        <nav className="breadcrumb">
          <Link to="/" className="breadcrumb-link">首页</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>
        <div className="detail-content">
          <div className="detail-image">
            <img
              src={getOptimizedImageUrl(product.image_url)}
              alt={product.name}
              onError={(e) => {
                console.log(`详情页图片加载失败: ${product.name}`)
                e.target.src = 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop&auto=format'
              }}
            />
          </div>
          <div className="detail-info">
            <h1>{product.name}</h1>
            <p className="detail-category">分类: {product.category}</p>
            <p className="detail-description">{product.description}</p>
            <div className="detail-price">¥{product.price}</div>
            <div className="detail-stock">
              库存: {product.stock > 0 ? `${product.stock} 件` : '缺货'}
            </div>
            {product.stock > 0 && (
              <div className="quantity-selector">
                <label>数量:</label>
                <div className="quantity-controls">
                  <button
                    onClick={() => setQuantity(Math.max(1, (quantity === '' ? 0 : quantity) - 1))}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => {
                      const value = e.target.value
                      if (value === '') {
                        // 允许清空输入框
                        setQuantity('')
                      } else {
                        const numValue = parseInt(value)
                        if (!isNaN(numValue)) {
                          setQuantity(Math.max(1, Math.min(product.stock, numValue)))
                        }
                      }
                    }}
                    onBlur={() => {
                      // 当离开输入框时如果为空，设置为1
                      if (quantity === '') {
                        setQuantity(1)
                      }
                    }}
                  />
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock, (quantity === '' ? 1 : quantity) + 1))
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            )}
            <div className="detail-actions">
              <button
                className="btn btn-primary"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                加入购物车
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                立即购买
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail