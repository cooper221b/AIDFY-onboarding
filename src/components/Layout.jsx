import React from 'react'
import './Layout.css'

function Layout({ children, step = 1 }) {
  const totalSteps = 5

  return (
    <div className="app-container">
      <header className="header">
        <strong>27 YEAR ANNIVERSARY SALE</strong> 48% off ends soon! $299 $178 to launch your email marketing
        <a href="#" className="header-link">Start for just $19 →</a>
      </header>

      <nav className="nav-bar">
        <div className="logo">
          <div className="logo-icon">
            <span className="logo-waves-small">|||</span>
          </div>
          AWeber
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#blog">Blog</a>
          <a href="#signin">Sign in</a>
          <button className="btn-primary btn-nav">Get AWeber Free</button>
        </div>
      </nav>

      <div className="progress-indicator">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index}
            className={`progress-dot ${index + 1 === step ? 'active' : ''} ${index + 1 < step ? 'completed' : ''}`}
          />
        ))}
      </div>

      <main className="page-container">
        {children}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} AWeber. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#support">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
