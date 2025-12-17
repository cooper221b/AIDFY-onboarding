import React from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import './Calendar.css'

function Calendar({ userData }) {
  const navigate = useNavigate()

  const calendarData = [
    {
      date: 'Dec 16 Tue',
      items: [
        { time: '9:30am', type: 'Post', title: 'Data-driven email campaigns campaigns/targeting with a data-first mindset, analyze customer behavior to...', status: 'ready', platforms: ['instagram', 'facebook'] },
        { time: '8:00am', type: 'Email', title: 'Building a multi-channel email strategy: how to use email powered by AWeber\'s automation and you...', status: 'ready' }
      ]
    },
    {
      date: 'Dec 17 Wed',
      items: [
        { time: '10:00am', type: 'Post', title: 'Building a multi-channel email strategy: how to use email powered by AWeber\'s automation and you...', status: 'ready', platforms: ['linkedin'] },
        { time: '12:00pm', type: 'Blog', title: 'Introduction to Email Automation', subtitle: 'Email automation is one secret-weapon to achieving sustainable productivity by offloading repetitive tasks...', status: 'updating' }
      ]
    },
    {
      date: 'Dec 18 Thu',
      items: [
        { time: '2:00pm', type: 'Blog', title: 'Personalized email automation: look at the author from AWeber', status: 'updating' }
      ]
    },
    {
      date: 'Dec 19 Fri',
      items: [
        { time: '11:00am', type: 'Post', title: 'Email marketing is the heart of art digital strategy. When its meet...', status: 'ready', platforms: ['linkedin', 'facebook'] }
      ]
    },
    {
      date: 'Dec 20 Sat',
      items: [
        { time: '8:00am', type: 'Email', title: 'Timely and coast a three focused & small business email segment generated one-day the best...', status: 'ready' }
      ]
    },
    {
      date: 'Dec 21 Sun',
      items: [
        { time: '9:00am', type: 'Post', title: 'The Magic of Timing', subtitle: 'Posting at times emails correspond better with your times that to see your posts / No...', status: 'ready', platforms: ['instagram', 'facebook'] }
      ]
    },
    {
      date: 'Dec 22 Mon',
      items: [
        { time: '2:00pm', type: 'Blog', title: 'Updating', status: 'updating' },
        { time: '10:00am', type: 'Post', title: 'Work smarter not harder introducing in marketing automation tools designed by...', status: 'ready', platforms: ['linkedin', 'instagram'] }
      ]
    }
  ]

  const completedAssets = [
    { icon: '✉️', title: 'Branded Email Template', description: 'Custom-designed template matching your brand' },
    { icon: '👋', title: 'Welcome Series', description: '3-email sequence for new subscribers' },
    { icon: '📝', title: 'Sign Up Form', description: 'Optimized form for your website' },
    { icon: '🌐', title: 'Website Integration', description: 'Ready to embed on your site' }
  ]

  return (
    <Layout step={5}>
      <div className="calendar-container">
        <div className="success-banner">
          <div className="success-content">
            <h1 className="success-title">🎉 Congratulations! Your Content is Ready!</h1>
            <p className="success-subtitle">
              We've built your social media calendar and created your done-for-you email components.
              Everything is ready to help you grow your business!
            </p>
          </div>
        </div>

        <div className="completion-summary">
          <h2>What We've Built For You:</h2>
          <div className="assets-grid">
            {completedAssets.map((asset, index) => (
              <div key={index} className="asset-card">
                <div className="asset-icon">{asset.icon}</div>
                <h3>{asset.title}</h3>
                <p>{asset.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="calendar-section">
          <div className="calendar-header">
            <div className="calendar-title-row">
              <button className="calendar-nav-btn">← Today</button>
              <h2>Calendar</h2>
              <button className="calendar-nav-btn">→</button>
            </div>
            <div className="calendar-controls">
              <button className="view-btn">Week View ▼</button>
              <button className="view-btn">Filters ▼</button>
              <button className="view-btn">📁 Select Files</button>
              <button className="btn-primary btn-small">+ Create New</button>
            </div>
          </div>

          <div className="calendar-grid">
            {calendarData.map((day, dayIndex) => (
              <div key={dayIndex} className="calendar-day">
                <div className="day-header">
                  <h3>{day.date}</h3>
                </div>
                <div className="day-items">
                  {day.items.map((item, itemIndex) => (
                    <div key={itemIndex} className={`calendar-item ${item.status}`}>
                      <div className="item-header-row">
                        <div className="item-platforms">
                          {item.platforms && item.platforms.map((platform, pIndex) => (
                            <span key={pIndex} className={`platform-badge ${platform}`}>
                              {platform === 'instagram' && '📷'}
                              {platform === 'facebook' && '📘'}
                              {platform === 'linkedin' && '💼'}
                            </span>
                          ))}
                          {!item.platforms && (
                            <span className={`type-badge ${item.type.toLowerCase()}`}>
                              {item.type === 'Email' && '✉️'}
                              {item.type === 'Blog' && '📝'}
                              {item.type === 'Post' && '📱'}
                            </span>
                          )}
                        </div>
                        <span className="item-time">{item.time}</span>
                      </div>
                      <div className="item-content">
                        <h4>{item.title}</h4>
                        {item.subtitle && <p>{item.subtitle}</p>}
                        {item.status === 'updating' && (
                          <div className="updating-badge">Updating</div>
                        )}
                      </div>
                      <div className="item-footer">
                        <span className="item-type">{item.type}</span>
                        <span className="item-time-footer">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="onboarding-next-steps">
          <div className="next-steps-card">
            <h2>Get Started with AWeber</h2>
            <p>A few quick steps and you'll be up and running</p>
            <div className="steps-list">
              <div className="step-item completed">
                <div className="step-icon">✓</div>
                <div className="step-content">
                  <h4>1. Integrate your accounts</h4>
                  <p>Connect your platforms to begin your content and autopilot</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-icon">2</div>
                <div className="step-content">
                  <h4>View Content Plan</h4>
                  <button className="step-action-btn">Expand ▼</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="final-cta">
          <button className="btn-primary btn-large">
            Start Using AWeber Free →
          </button>
          <p className="cta-subtext">No credit card required • 30-day free trial</p>
        </div>
      </div>
    </Layout>
  )
}

export default Calendar
