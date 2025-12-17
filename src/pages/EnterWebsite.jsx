import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import './EnterWebsite.css'

function EnterWebsite({ userData, setUserData }) {
  const navigate = useNavigate()
  const [website, setWebsite] = useState(userData.website || '')
  const [language, setLanguage] = useState(userData.language || 'English (US)')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (website.trim()) {
      setUserData({ ...userData, website, language })
      navigate('/brand-kit')
    }
  }

  const handleContinueWithout = () => {
    setUserData({ ...userData, website: '', language })
    navigate('/brand-kit')
  }

  return (
    <Layout step={1}>
      <div className="enter-website-container">
        <div className="encouraging-text">
          Let's get your email marketing set up! First, tell us about your business.
        </div>

        <h1 className="main-title">
          Welcome! Unlock a full week of content in just 7 minutes
        </h1>

        <div className="card input-card">
          <div className="input-section">
            <h2>Enter your website</h2>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <div className="input-wrapper">
                  <span className="input-icon">🌐</span>
                  <input
                    type="text"
                    placeholder="Enter your business website..."
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="website-input"
                  />
                </div>
                <div className="language-select-wrapper">
                  <label>Select Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="language-select"
                  >
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
              </div>

              <div className="no-website-section">
                <div className="info-box">
                  <span className="info-icon">📄</span>
                  <span>
                    No website? No problem. Describe your business and upload brand files
                    to process instead.
                  </span>
                  <button
                    type="button"
                    className="link-button"
                    onClick={handleContinueWithout}
                  >
                    Continue without website
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button type="button" className="btn-help">
                  💬 Get Live Help
                </button>
                <button type="submit" className="btn-primary" disabled={!website.trim()}>
                  Get Started →
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="features-list">
          <div className="feature-item">
            ✓ AI-powered content generation
          </div>
          <div className="feature-item">
            ✓ Personalized brand kit
          </div>
          <div className="feature-item">
            ✓ Ready-to-use email templates
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default EnterWebsite
