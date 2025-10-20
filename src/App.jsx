import { useState } from 'react';
import { ArrowRight, Users, CreditCard, Bell, TrendingUp, RefreshCw, PieChart, Check } from 'lucide-react';
import './styles.css';

export default function App() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header>
        <div className="header-container">
          <div className="header-left">
            <a href="#" className="logo">
              <div className="logo-icon">F</div>
              <span className="logo-text">Finpay</span>
            </a>
            <nav>
              <a href="#">Products</a>
              <a href="#">Solutions</a>
              <a href="#">Pricing</a>
              <a href="#">Learn</a>
            </nav>
          </div>
          <div className="header-actions">
            <button className="btn-login">Log in</button>
            <button className="btn-signup">Sign up</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <h1>
              Get paid early <br />
              <span className="highlight">save automatically</span><br />
              all your pay.
            </h1>
            <p>
              It's a completely free way of setting up your<br />
              accounts at Finpay—unlock an easy fuss-free experience.
            </p>
            <button className="btn-primary">
              <span>Get Started</span>
              <ArrowRight />
            </button>
            <div className="partners">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/Klarna_Logo.svg" alt="Klarna" className="partner-logo" />
              <span className="partner-text">coinbase</span>
              <span className="partner-text">Swisscard</span>
            </div>
          </div>
          <div>
            <div className="card-display">
              <div className="account-header">
                <div>
                  <div className="account-label">Business Account</div>
                  <div className="account-amount">$1,076,450</div>
                </div>
                <div className="card-chip"></div>
              </div>
              <div className="credit-card">
                <div className="credit-balance-label">Credit Balance</div>
                <div className="credit-balance-amount">$12,345.67</div>
                <div className="card-footer">
                  <span>**** **** **** 4829</span>
                  <span>VISA</span>
                </div>
              </div>
              <button className="btn-pay">Pay</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">FEATURES</div>
            <h2 className="section-title">
              Experience that grows<br />with your scale.
            </h2>
            <p className="section-description">
              For merchants of all sizes to accept<br />payments anytime, anywhere.
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Users />
              </div>
              <h3>Free transfers</h3>
              <p>Transfer to anyone, we won't charge you for using Finpay.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <CreditCard />
              </div>
              <h3>Multiple account</h3>
              <p>Manage multiple accounts in one place and easily move money between them.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Bell />
              </div>
              <h3>Licensed nationally</h3>
              <p>We're licensed in all 50 states, with strong regulation and insurance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Why they prefer Finpay</h2>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">3k+</div>
              <p className="stat-label">Businesses already running<br />on Finpay</p>
            </div>
            <div className="stat-card">
              <p className="instant-withdraw-text">
                Instant Withdraw your funds<br />at any time
              </p>
              <div className="icon-group">
                <div className="icon-circle teal">
                  <Check size={24} />
                </div>
                <div className="icon-circle dark">
                  <ArrowRight size={24} />
                </div>
              </div>
            </div>
            <div className="stat-card">
              <h3 className="volatility-title">No setup volatility</h3>
              <p className="text-gray-600">Secure your money and save it in virtual bank accounts with up to 2.00% APY.</p>
            </div>
            <div className="stat-card">
              <div className="amount-large">$1,076,450</div>
              <div className="chart-container">
                <svg className="chart-svg" viewBox="0 0 300 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#14b8a6" />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M 0 80 Q 50 60 100 65 T 200 50 T 300 40" fill="none" stroke="#14b8a6" strokeWidth="2" />
                  <path d="M 0 80 Q 50 60 100 65 T 200 50 T 300 40 L 300 100 L 0 100 Z" fill="url(#gradient)" opacity="0.3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reserve Account Section */}
      <section className="reserve-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">
              Maximize your returns with a<br />Reserve account that generates.
            </h2>
          </div>
          <div className="reserve-grid">
            <div className="reserve-card">
              <TrendingUp className="reserve-icon" size={48} />
              <h3>Diversify income</h3>
              <p>Generate income from multiple streams and diversify your revenue.</p>
            </div>
            <div className="reserve-card">
              <RefreshCw className="reserve-icon" size={48} />
              <h3>Flexible pay money</h3>
              <p>Experience flexible payment options and easy money transfers.</p>
            </div>
            <div className="reserve-card">
              <PieChart className="reserve-icon" size={48} />
              <h3>Multiple savings goals</h3>
              <p>Set and track multiple financial goals simultaneously.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">
              We've helped<br />innovative companies
            </h2>
            <p className="section-description">
              Trusted by the companies you rely on, and millions<br />we get us back to work.
            </p>
          </div>
          <div className="metrics-grid">
            <div className="metric">
              <div className="metric-value">24%</div>
              <div className="metric-label">Revenue growth</div>
            </div>
            <div className="metric">
              <div className="metric-value">180K</div>
              <div className="metric-label">Active merchants</div>
            </div>
            <div className="metric">
              <div className="metric-value">10+</div>
              <div className="metric-label">Markets in service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Choose your plan</h2>
          </div>
          <div className="pricing-grid">
            <div 
              className="pricing-card"
              onMouseEnter={() => setHoveredCard('plus')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <h3>Plus</h3>
              <div className="price">$2.99<span>/month</span></div>
              <ArrowRight className="arrow-icon" />
            </div>
            <div 
              className="pricing-card premium"
              onMouseEnter={() => setHoveredCard('premium')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <h3>Premium</h3>
              <div className="price">$9.99<span>/month</span></div>
              <ArrowRight className="arrow-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to level up your<br />payment process?</h2>
          <p>Take control of your business finances and grow<br />your revenue with Finpay.</p>
          <button className="btn-primary">
            <span>Create an Account</span>
            <ArrowRight />
          </button>
          <div className="cta-note">Free for 30 days. No credit card needed.</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-column">
              <a href="#" className="logo">
                <div className="logo-icon">F</div>
                <span className="logo-text">Finpay</span>
              </a>
            </div>
            <div className="footer-column">
              <h4>Site Map</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Growers</a></li>
                <li><a href="#">Merchants</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Category</h4>
              <ul>
                <li><a href="#">Connect</a></li>
                <li><a href="#">Fingo</a></li>
                <li><a href="#">FlashReport</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Links</h4>
              <ul>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Editor Help</a></li>
                <li><a href="#">Community</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copyright">© 2025 All Rights Reserved</div>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}