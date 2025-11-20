import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { supabase } from '../lib/supabase'
import { useNotification } from '../context/NotificationContext'

function Cart() {
  const navigate = useNavigate()
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
  } = useCart()
  const { showNotification } = useNotification()
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    address: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [showOrderSuccess, setShowOrderSuccess] = useState(false)
  const [orderInfo, setOrderInfo] = useState({})

  const handleSubmitOrder = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // 检查是否有Supabase配置
      const url = import.meta.env.VITE_SUPABASE_URL
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY
      const hasSupabaseCredentials = url && key && 
        !url.includes('your-project-ref') && 
        !key.includes('your-anon-public-key')

      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      // 创建订单
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: userId,
          total_amount: getCartTotal(),
          status: 'pending',
          shipping_name: checkoutForm.name,
          shipping_phone: checkoutForm.phone,
          shipping_address: checkoutForm.address,
        })
        .select()
        .single()

      if (orderError) {
        throw orderError
      }

      // 创建订单项目
      const orderItems = cart.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) {
        throw itemsError
      }

      // 更新产品库存（仅在使用真实数据库时）
      if (hasSupabaseCredentials) {
        for (const item of cart) {
          // 先获取当前库存
          const { data: product, error: fetchError } = await supabase
            .from('products')
            .select('stock')
            .eq('id', item.id)
            .single()
          
          if (fetchError) {
            throw fetchError
          }
          
          // 计算新库存
          const newStock = Math.max(0, product.stock - item.quantity)
          
          // 更新库存 - 使用数据库函数绕过 RLS
          const { data: updateResult, error: stockError } = await supabase
            .rpc('update_product_stock', { 
              product_id: item.id, 
              new_stock: newStock 
            })
          
          if (stockError) {
            // 回退到直接更新
            const fallbackResult = await supabase
              .from('products')
              .update({ stock: newStock })
              .eq('id', item.id)
              .select()
            
            if (fallbackResult.error) {
              throw fallbackResult.error
            }
          }
        }
      } else {
        // 使用示例数据时，显示提示但不实际更新
        // 保存订单到本地存储
        const localOrder = {
          id: `order_${Date.now()}`,
          user_id: userId,
          total_amount: getCartTotal(),
          status: 'pending',
          shipping_name: checkoutForm.name,
          shipping_phone: checkoutForm.phone,
          shipping_address: checkoutForm.address,
          created_at: new Date().toISOString(),
          order_items: cart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity,
            price: item.price,
            products: {
              name: item.name,
              image_url: item.image_url
            }
          }))
        }

        // 获取现有订单历史
        const existingOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]')
        existingOrders.unshift(localOrder)
        localStorage.setItem('orderHistory', JSON.stringify(existingOrders))

        setOrderInfo({
          customerPhone: checkoutForm.phone,
          message: '订单已成功提交，我们会尽快为您安排配送！'
        })
        setShowOrderSuccess(true)
        return
      }

      // 保存订单到本地存储（用于订单历史显示）
      const localOrder = {
        id: order.id,
        user_id: userId,
        total_amount: getCartTotal(),
        status: 'pending',
        shipping_name: checkoutForm.name,
        shipping_phone: checkoutForm.phone,
        shipping_address: checkoutForm.address,
        created_at: order.created_at || new Date().toISOString(),
        order_items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price,
          products: {
            name: item.name,
            image_url: item.image_url
          }
        }))
      }

      // 获取现有订单历史
      const existingOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]')
      existingOrders.unshift(localOrder)
      localStorage.setItem('orderHistory', JSON.stringify(existingOrders))

      // 显示成功弹窗
      setOrderInfo({
        customerPhone: checkoutForm.phone,
        message: '订单已成功提交，我们会尽快为您安排配送！'
      })
      setShowOrderSuccess(true)
    } catch (error) {
      showNotification('提交订单失败: ' + error.message, { variant: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClearCart = () => {
    if (cart.length === 0) {
      showNotification('购物车已经是空的', { variant: 'info' })
      return
    }
    setShowClearConfirm(true)
  }

  const confirmClearCart = () => {
    clearCart()
    showNotification('已清空购物车', { variant: 'success' })
    setShowClearConfirm(false)
  }

  const cancelClearCart = () => {
    setShowClearConfirm(false)
  }

  useEffect(() => {
    document.title = '购物车 - 花语花店'
  }, [])

  const handleOrderSuccessConfirm = () => {
    setShowOrderSuccess(false)
    clearCart()
    setCheckoutForm({ name: '', phone: '', address: '' })
    navigate('/')
    // 刷新页面以确保显示最新库存
    setTimeout(() => {
      window.location.reload()
    }, 100)
  }

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <h2>购物车是空的</h2>
          <p>快去挑选你喜欢的花束吧！</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            去购物
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>购物车</h1>
          <div className="cart-actions">
            <button className="btn btn-secondary btn-clear-cart" onClick={handleClearCart}>
              一键清空
            </button>
          </div>
        </div>
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img
                    src={item.image_url || '/placeholder.jpg'}
                    alt={item.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/100x100?text=Flower'
                    }}
                  />
                </div>
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">¥{item.price}</p>
                </div>
                <div className="cart-item-quantity">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1, item.stock)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1, item.stock)}
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  ¥{(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  删除
                </button>
              </div>
            ))}
          </div>

          <div className="checkout-section">
            <div className="checkout-summary">
              <h2>订单摘要</h2>
              <div className="summary-row">
                <span>商品总数:</span>
                <span>{cart.reduce((sum, item) => sum + item.quantity, 0)} 件</span>
              </div>
              <div className="summary-row">
                <span>总计:</span>
                <span className="total-amount">¥{getCartTotal().toFixed(2)}</span>
              </div>
            </div>

            <form className="checkout-form" onSubmit={handleSubmitOrder}>
              <h2>配送信息</h2>
              <div className="form-group">
                <label>收货人姓名:</label>
                <input
                  type="text"
                  value={checkoutForm.name}
                  onChange={(e) =>
                    setCheckoutForm({ ...checkoutForm, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>联系电话:</label>
                <input
                  type="tel"
                  value={checkoutForm.phone}
                  onChange={(e) =>
                    setCheckoutForm({ ...checkoutForm, phone: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>配送地址:</label>
                <textarea
                  value={checkoutForm.address}
                  onChange={(e) =>
                    setCheckoutForm({ ...checkoutForm, address: e.target.value })
                  }
                  required
                  rows="3"
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={isSubmitting}
              >
                {isSubmitting ? '提交中...' : '提交订单'}
              </button>
            </form>
          </div>
        </div>
      </div>
      {showClearConfirm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>清空购物车？</h3>
            <p>所有已选择的花束将被移除，确定继续吗？</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={cancelClearCart}>
                取消
              </button>
              <button className="btn btn-primary" onClick={confirmClearCart}>
                确认清空
              </button>
            </div>
          </div>
        </div>
      )}
      {showOrderSuccess && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="order-success-icon">🎉</div>
            <h3>订单提交成功！</h3>
            <p>联系电话：<strong>{orderInfo.customerPhone}</strong></p>
            <p>{orderInfo.message}</p>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleOrderSuccessConfirm}>
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart

