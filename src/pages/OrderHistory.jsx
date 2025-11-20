import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function OrderHistory() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.title = '订单历史 - 花语花店'
    fetchOrderHistory()
  }, [])

  const fetchOrderHistory = async () => {
    try {
      setLoading(true)
      setError(null)

      // 检查是否有Supabase配置
      const url = import.meta.env.VITE_SUPABASE_URL
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY
      const hasSupabaseCredentials = url && key && 
        !url.includes('your-project-ref') && 
        !key.includes('your-anon-public-key')

      if (hasSupabaseCredentials) {
        // 从Supabase获取订单数据
        const { data: orders, error: ordersError } = await supabase
          .from('orders')
          .select(`
            *,
            order_items (
              *,
              products (
                name,
                image_url
              )
            )
          `)
          .order('created_at', { ascending: false })

        if (ordersError) {
          throw ordersError
        }

        setOrders(orders || [])
      } else {
        // 从本地存储获取订单数据
        const localOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]')
        setOrders(localOrders)
      }
    } catch (error) {
      console.error('获取订单历史失败:', error)
      setError('获取订单历史失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY'
    }).format(price)
  }

  const getStatusText = (status) => {
    const statusMap = {
      'pending': '待处理',
      'processing': '处理中',
      'shipped': '已发货',
      'delivered': '已送达',
      'cancelled': '已取消'
    }
    return statusMap[status] || status
  }

  const getStatusColor = (status) => {
    const colorMap = {
      'pending': '#ffc107',
      'processing': '#17a2b8',
      'shipped': '#007bff',
      'delivered': '#28a745',
      'cancelled': '#dc3545'
    }
    return colorMap[status] || '#6c757d'
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">加载订单历史...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>加载失败</h2>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={fetchOrderHistory}>
            重试
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="order-history">
        <div className="order-history-header">
          <h1>订单历史</h1>
          <p className="order-history-subtitle">查看您的所有订单记录</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-orders-icon">📋</div>
            <h2>暂无订单</h2>
            <p>您还没有任何订单记录</p>
            <Link to="/" className="btn btn-primary">
              去购物
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>订单号: {order.id}</h3>
                    <p className="order-date">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="order-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>

                <div className="order-items">
                  {order.order_items?.map((item, index) => (
                    <div key={index} className="order-item">
                      <div className="item-image">
                        <img
                          src={item.products?.image_url || 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=80&h=80&fit=crop&auto=format'}
                          alt={item.products?.name || '商品图片'}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=80&h=80&fit=crop&auto=format'
                          }}
                        />
                      </div>
                      <div className="item-details">
                        <h4>{item.products?.name || '商品名称'}</h4>
                        <p>数量: {item.quantity}</p>
                        <p className="item-price">{formatPrice(item.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <span className="total-label">订单总额:</span>
                    <span className="total-amount">{formatPrice(order.total_amount)}</span>
                  </div>
                  <div className="order-shipping">
                    <div className="shipping-info">
                      <p><strong>收货人:</strong> {order.shipping_name}</p>
                      <p><strong>电话:</strong> {order.shipping_phone}</p>
                      <p><strong>地址:</strong> {order.shipping_address}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="order-history-actions">
          <Link to="/" className="btn btn-outline">
            继续购物
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OrderHistory
