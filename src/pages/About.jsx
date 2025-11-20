import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function About() {
  const [activeTab, setActiveTab] = useState('story')

  useEffect(() => {
    document.title = '关于我们 - 花语花店'
  }, [])

  return (
    <div className="container">
      <div className="about-page">
        <div className="about-header">
          <h1>关于花语花店</h1>
          <p className="about-subtitle">传递美好，让每一束花都有故事</p>
        </div>

        <div className="about-tabs">
          <button
            className={`tab-btn ${activeTab === 'story' ? 'active' : ''}`}
            onClick={() => setActiveTab('story')}
          >
            品牌故事
          </button>
          <button
            className={`tab-btn ${activeTab === 'team' ? 'active' : ''}`}
            onClick={() => setActiveTab('team')}
          >
            团队介绍
          </button>
          <button
            className={`tab-btn ${activeTab === 'service' ? 'active' : ''}`}
            onClick={() => setActiveTab('service')}
          >
            服务承诺
          </button>
        </div>

        <div className="about-content">
          {activeTab === 'story' && (
            <div className="tab-content">
              <h2>我们的故事</h2>
              <div className="story-content">
                <div className="story-text">
                  <p>
                    花语花店创立于2020年，源于对美好生活的热爱和对鲜花艺术的执着追求。
                    我们相信每一朵花都有它独特的语言，每一束花都在诉说着不同的故事。
                  </p>
                  <p>
                    从最初的小小花店，到如今拥有专业团队和丰富产品线的花艺品牌，
                    我们始终坚持用心挑选每一朵花，用情制作每一束花艺作品。
                  </p>
                  <p>
                    无论是浪漫的玫瑰、优雅的百合，还是清新的雏菊，我们都希望能通过鲜花
                    为您的生活增添更多色彩与温馨。
                  </p>
                </div>
                <div className="story-image">
                  <div className="image-placeholder">
                    🌸 <br />
                    品牌形象
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="tab-content">
              <h2>专业团队</h2>
              <div className="team-grid">
                <div className="team-member">
                  <div className="member-avatar">
                    👩‍💼
                  </div>
                  <h3>李花语</h3>
                  <p className="member-title">创始人 & 首席花艺师</p>
                  <p className="member-desc">
                    拥有10年花艺设计经验，擅长将传统花艺与现代审美完美结合。
                  </p>
                </div>
                <div className="team-member">
                  <div className="member-avatar">
                    👨‍🌾
                  </div>
                  <h3>王绿叶</h3>
                  <p className="member-title">花材采购专家</p>
                  <p className="member-desc">
                    严格把控每一朵花的品质，确保为客户最新鲜、最优质的花材。
                  </p>
                </div>
                <div className="team-member">
                  <div className="member-avatar">
                    👩‍🎨
                  </div>
                  <h3>张芬芳</h3>
                  <p className="member-title">创意设计师</p>
                  <p className="member-desc">
                    富有创造力的花艺设计师，为客户量身定制独特的花艺作品。
                  </p>
                </div>
                <div className="team-member">
                  <div className="member-avatar">
                    👨‍💻
                  </div>
                  <h3>刘客服</h3>
                  <p className="member-title">客户服务经理</p>
                  <p className="member-desc">
                    用心服务每一位客户，确保完美的购物体验。
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'service' && (
            <div className="tab-content">
              <h2>服务承诺</h2>
              <div className="service-list">
                <div className="service-item">
                  <div className="service-icon">🌹</div>
                  <div className="service-info">
                    <h3>新鲜保证</h3>
                    <p>所有花材均来自优质花田，24小时内从花田到花店，确保新鲜度。</p>
                  </div>
                </div>
                <div className="service-item">
                  <div className="service-icon">🚚</div>
                  <div className="service-info">
                    <h3>快速配送</h3>
                    <p>市区内3小时送达，郊区当日达，让爱与美好及时送达。</p>
                  </div>
                </div>
                <div className="service-item">
                  <div className="service-icon">💝</div>
                  <div className="service-info">
                    <h3>品质承诺</h3>
                    <p>不满意无条件退换，我们为每一束花的质量负责。</p>
                  </div>
                </div>
                <div className="service-item">
                  <div className="service-icon">🎨</div>
                  <div className="service-info">
                    <h3>定制服务</h3>
                    <p>专业花艺师一对一服务，为您打造专属花艺作品。</p>
                  </div>
                </div>
                <div className="service-item">
                  <div className="service-icon">📞</div>
                  <div className="service-info">
                    <h3>贴心售后</h3>
                    <p>7×24小时客服在线，随时为您解答疑问和处理问题。</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="about-cta">
          <h2>联系我们</h2>
          <p>有任何问题或需求，我们随时为您服务</p>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📱</span>
              <span>客服热线：400-888-8888</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>邮箱：service@huayu.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>地址：北京市朝阳区花语路88号</span>
            </div>
          </div>
          <div className="cta-buttons">
            <Link to="/" className="btn btn-primary">
              浏览花束
            </Link>
            <Link to="/cart" className="btn btn-secondary">
              查看购物车
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
