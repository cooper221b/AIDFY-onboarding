import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import './SelectAssets.css'

function SelectAssets({ userData, setUserData }) {
  const navigate = useNavigate()
  const [selectedAssets, setSelectedAssets] = useState({
    email: true,
    social: true,
    blog: true
  })

  const [emailOptions, setEmailOptions] = useState({
    brandedTemplate: false,
    welcomeSeries: false,
    abandonedCart: false
  })

  const [socialChannels, setSocialChannels] = useState({
    instagram: true,
    facebook: true,
    linkedin: true,
    twitter: false
  })

  const [blogPlatform, setBlogPlatform] = useState('wordpress')
  const [blogKeywords, setBlogKeywords] = useState([
    'email marketing',
    'automation',
    'small business',
    'entrepreneurs',
    'landing pages',
    'customer engagement'
  ])

  const [customerFocus, setCustomerFocus] = useState({
    smallBusinessOwners: true,
    entrepreneurs: true,
    contentCreators: true,
    emailEngagement: true
  })

  const handleContinue = () => {
    setUserData({
      ...userData,
      selectedAssets,
      emailOptions,
      socialChannels,
      blogPlatform,
      blogKeywords,
      customerFocus
    })
    navigate('/calendar')
  }

  const handleBack = () => {
    navigate('/brand-profile')
  }

  const toggleAsset = (asset) => {
    setSelectedAssets({ ...selectedAssets, [asset]: !selectedAssets[asset] })
  }

  const toggleEmailOption = (option) => {
    setEmailOptions({ ...emailOptions, [option]: !emailOptions[option] })
  }

  const toggleSocialChannel = (channel) => {
    setSocialChannels({ ...socialChannels, [channel]: !socialChannels[channel] })
  }

  const toggleCustomerFocus = (focus) => {
    setCustomerFocus({ ...customerFocus, [focus]: !customerFocus[focus] })
  }

  const removeKeyword = (keyword) => {
    setBlogKeywords(blogKeywords.filter(k => k !== keyword))
  }

  return (
    <Layout step={4}>
      <div className="select-assets-container">
        <div className="encouraging-text">
          Almost there! Let's get your social media and blog content ready.
        </div>

        <h1 className="page-title">Tell Done For You Where To Focus</h1>

        <div className="card select-assets-card">
          {/* Social Media Section */}
          <div className="asset-section">
            <div className="asset-header">
              <input
                type="checkbox"
                id="social"
                checked={selectedAssets.social}
                onChange={() => toggleAsset('social')}
                className="asset-checkbox"
              />
              <label htmlFor="social" className="asset-label">
                <h2>Social Media</h2>
                <p>Build your audience</p>
              </label>
            </div>

            {selectedAssets.social && (
              <div className="asset-details">
                <h4>Social media channels</h4>
                <div className="checkbox-grid">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={socialChannels.instagram}
                      onChange={() => toggleSocialChannel('instagram')}
                    />
                    <span className="social-icon">📷</span>
                    Instagram
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={socialChannels.facebook}
                      onChange={() => toggleSocialChannel('facebook')}
                    />
                    <span className="social-icon">📘</span>
                    Facebook
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={socialChannels.linkedin}
                      onChange={() => toggleSocialChannel('linkedin')}
                    />
                    <span className="social-icon">💼</span>
                    LinkedIn
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={socialChannels.twitter}
                      onChange={() => toggleSocialChannel('twitter')}
                    />
                    <span className="social-icon">✖️</span>
                    X/Twitter
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Blog Section */}
          <div className="asset-section">
            <div className="asset-header">
              <input
                type="checkbox"
                id="blog"
                checked={selectedAssets.blog}
                onChange={() => toggleAsset('blog')}
                className="asset-checkbox"
              />
              <label htmlFor="blog" className="asset-label">
                <h2>Blog</h2>
                <p>Get found when customers search for you</p>
              </label>
            </div>

            {selectedAssets.blog && (
              <div className="asset-details">
                <h4>Select a blog platform</h4>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="blogPlatform"
                      value="wordpress"
                      checked={blogPlatform === 'wordpress'}
                      onChange={(e) => setBlogPlatform(e.target.value)}
                    />
                    <span className="platform-icon">🌐</span>
                    WordPress
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="blogPlatform"
                      value="none"
                      checked={blogPlatform === 'none'}
                      onChange={(e) => setBlogPlatform(e.target.value)}
                    />
                    No blog platform
                    <span className="help-text">
                      We'll still create blog posts as txt, but you'll need to publish them yourself.
                    </span>
                  </label>
                </div>

                <div className="keywords-section">
                  <h4>Target keywords</h4>
                  <div className="keywords-list">
                    {blogKeywords.map((keyword) => (
                      <span key={keyword} className="keyword-tag">
                        {keyword}
                        <button
                          onClick={() => removeKeyword(keyword)}
                          className="remove-keyword"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                    <button className="add-keyword-btn">+ Add</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Email Section */}
          <div className="asset-section email-section">
            <div className="asset-header">
              <input
                type="checkbox"
                id="email"
                checked={selectedAssets.email}
                onChange={() => toggleAsset('email')}
                className="asset-checkbox"
              />
              <label htmlFor="email" className="asset-label">
                <h2>Email</h2>
                <p>Nurture leads and drive sales</p>
              </label>
            </div>

            {selectedAssets.email && (
              <div className="asset-details">
                <h4>Tell Autopilot where to focus on updating your copy:</h4>
                <div className="checkbox-list">
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={emailOptions.brandedTemplate}
                      onChange={() => toggleEmailOption('brandedTemplate')}
                    />
                    Branded Template
                  </label>
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={emailOptions.welcomeSeries}
                      onChange={() => toggleEmailOption('welcomeSeries')}
                    />
                    Welcome Series
                  </label>
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={emailOptions.abandonedCart}
                      onChange={() => toggleEmailOption('abandonedCart')}
                    />
                    Abandoned Cart
                  </label>
                </div>

                <h4 className="section-spacing">Ideal customers to focus on</h4>
                <div className="checkbox-list">
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={customerFocus.smallBusinessOwners}
                      onChange={() => toggleCustomerFocus('smallBusinessOwners')}
                    />
                    Small business owners looking for affordable email marketing solutions
                  </label>
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={customerFocus.entrepreneurs}
                      onChange={() => toggleCustomerFocus('entrepreneurs')}
                    />
                    Entrepreneurs seeking to automate their marketing processes
                  </label>
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={customerFocus.contentCreators}
                      onChange={() => toggleCustomerFocus('contentCreators')}
                    />
                    Content creators wanting to increase audience engagement
                  </label>
                  <label className="checkbox-label-full">
                    <input
                      type="checkbox"
                      checked={customerFocus.emailEngagement}
                      onChange={() => toggleCustomerFocus('emailEngagement')}
                    />
                    Content converters wanting to improve customer ranking email engagement
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="button-group">
            <button onClick={handleBack} className="btn-secondary">
              ← Back
            </button>
            <button onClick={handleContinue} className="btn-primary">
              Start for free →
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default SelectAssets
