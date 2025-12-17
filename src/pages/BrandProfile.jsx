import React from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import './BrandProfile.css'

function BrandProfile({ userData }) {
  const navigate = useNavigate()

  const handleContinue = () => {
    navigate('/select-assets')
  }

  const handleBack = () => {
    navigate('/brand-kit')
  }

  return (
    <Layout step={3}>
      <div className="brand-profile-container">
        <div className="encouraging-text">
          Perfect! Now let's define your brand voice and positioning.
        </div>

        <h1 className="page-title">
          Here's your brand profile with key information about your business.
        </h1>

        <div className="card brand-profile-card">
          <div className="profile-header">
            <h2>AWeber's Brand Profile ✨</h2>
          </div>

          <div className="profile-section">
            <div className="section-title">
              <h3>Business Overview & Positioning</h3>
              <button className="edit-btn">✏️ Edit</button>
            </div>

            <div className="content-block">
              <p className="highlight-text">
                <strong>Core Identity:</strong> AWeber is a <strong>leading small marketing software provider</strong> that empowers small businesses and entrepreneurs to
                connect with their audiences through simple yet powerful email automation tools. AWeber's solutions are designed to enhance
                customer engagement and streamline marketing efforts, making it easier for businesses to grow their reach and impact.
              </p>

              <div className="positioning-section">
                <h4>Market Positioning:</h4>
                <ul className="positioning-list">
                  <li>
                    <strong>Primary Positioning:</strong> "The email marketing solution that grows with your business" - emphasizing scalability and user-friendliness
                  </li>
                  <li>
                    <strong>Secondary Positioning:</strong> "Affordable automation for entrepreneurs" - highlighting cost-effectiveness and ease of use
                  </li>
                  <li>
                    <strong>Tertiary Positioning:</strong> "Enhance engagement with advanced email tools" - focusing on the ability to improve customer relationships
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-title">
              <h3>Direct Competitors</h3>
            </div>

            <div className="competitors-grid">
              <div className="competitor-category">
                <h4>Local Competitors:</h4>
                <ul>
                  <li>ActiveCampaign</li>
                  <li>ConvertKit</li>
                </ul>
              </div>

              <div className="competitor-category">
                <h4>National Competitors:</h4>
                <ul>
                  <li>Mailchimp</li>
                  <li>GetResponse</li>
                  <li>Constant Contact</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-title">
              <h3>Competitive Advantages:</h3>
            </div>

            <div className="advantages-list">
              <div className="advantage-item">
                <span className="advantage-number">1.</span>
                <div className="advantage-content">
                  <strong>24/7 customer support</strong> with highly trained in-house specialists
                </div>
              </div>
              <div className="advantage-item">
                <span className="advantage-number">2.</span>
                <div className="advantage-content">
                  <strong>Free migration service</strong> to ease the transition for new customers
                </div>
              </div>
              <div className="advantage-item">
                <span className="advantage-number">3.</span>
                <div className="advantage-content">
                  <strong>Integration with over 750 tools</strong> including PayPal, Shopify, and WordPress
                </div>
              </div>
              <div className="advantage-item">
                <span className="advantage-number">4.</span>
                <div className="advantage-content">
                  <strong>Robust automation features</strong> that require minimal setup
                </div>
              </div>
              <div className="advantage-item">
                <span className="advantage-number">5.</span>
                <div className="advantage-content">
                  <strong>Affordable pricing</strong> with a free option and competitive paid plans
                </div>
              </div>
            </div>
          </div>

          <div className="button-group">
            <button onClick={handleBack} className="btn-secondary">
              ← Back
            </button>
            <button onClick={handleContinue} className="btn-primary">
              Looks Good →
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default BrandProfile
