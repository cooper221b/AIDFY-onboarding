import React from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import './BrandKit.css'

function BrandKit({ userData }) {
  const navigate = useNavigate()

  const handleContinue = () => {
    navigate('/brand-profile')
  }

  const handleBack = () => {
    navigate('/enter-website')
  }

  return (
    <Layout step={2}>
      <div className="brand-kit-container">
        <div className="encouraging-text">
          Looking great! We've created your brand kit. Let's build your email presence.
        </div>

        <h1 className="page-title">BAM! Here's your Brand Kit</h1>

        <div className="card brand-kit-card">
          <div className="brand-section">
            <div className="section-header">
              <h2>Logo</h2>
            </div>
            <div className="logo-display">
              <div className="logo-container">
                <div className="aweber-logo">
                  <div className="logo-icon-large">
                    <div className="logo-waves">
                      <span className="wave"></span>
                      <span className="wave"></span>
                      <span className="wave"></span>
                    </div>
                  </div>
                  <span className="logo-text">AWeber</span>
                </div>
                <div className="logo-variants">
                  <button className="variant-btn active">Original</button>
                  <button className="variant-btn">Light</button>
                  <button className="variant-btn">Dark</button>
                </div>
              </div>
            </div>
          </div>

          <div className="brand-section">
            <div className="section-header">
              <h2>Social Post Colors</h2>
              <button className="edit-btn">✏️ Edit</button>
            </div>
            <div className="color-palette">
              <div className="color-swatch" style={{ background: '#4a90e2' }}></div>
              <div className="color-swatch" style={{ background: '#ffffff', border: '2px solid #e0e0e0' }}></div>
              <div className="color-swatch" style={{ background: '#1a2b4d' }}></div>
              <div className="color-swatch" style={{ background: '#ff9a3d' }}></div>
              <div className="color-swatch" style={{ background: '#a8d5ff' }}></div>
            </div>
          </div>

          <div className="brand-section">
            <div className="section-header">
              <h2>Social Post Fonts</h2>
              <button className="edit-btn">✏️ Edit</button>
            </div>
            <div className="font-display">
              <span className="font-name poppins">Poppins</span>
              <span className="font-name heebo">Heebo</span>
            </div>
          </div>

          <div className="brand-section">
            <div className="section-header">
              <h2>Images</h2>
              <button className="edit-btn">✏️ Edit</button>
            </div>
            <div className="images-upload">
              <div className="upload-box">
                <span className="upload-icon">🏠</span>
                <span>Add Media</span>
              </div>
            </div>
          </div>

          <div className="brand-section">
            <div className="section-header">
              <h2>Brand Voice</h2>
              <button className="edit-btn">✏️ Edit</button>
            </div>
            <p className="brand-voice-text">
              Promote AWeber's email marketing solutions for small businesses. Encourage users to sign up
              for free trials or paid plans. Demonstrate the value of AWeber's services with customer testimonials and case studies.
            </p>
          </div>

          <div className="button-group">
            <button onClick={handleBack} className="btn-secondary">
              ← Back
            </button>
            <button onClick={handleContinue} className="btn-primary">
              Continue →
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default BrandKit
