import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

/**
 * Premium Footer Component
 * - Structured with multi-column layout (Company, Destinations, Services, Support).
 * - Modern dark aesthetic with high-contrast typography.
 * - Social connectivity and payment trust signals.
 */
const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* BRAND & DISOUPION */}
          <div className="footer-col branding-col">
            <h2 className="footer-logo">AeroBooking</h2>
            <p className="footer-desc">
              Your gateway to the world. We provide seamless flight reservations, 
              luxury hotel stays, and curated holiday packages for every traveler.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Investors</a></li>
              <li><a href="#">Brand Stores</a></li>
              <li><a href="#">AeroBooking Blogs</a></li>
            </ul>
          </div>

          {/* FLIGHTS & TRAVEL */}
          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><a href="#">Domestic Flights</a></li>
              <li><a href="#">International Flights</a></li>
              <li><a href="#">Group Bookings</a></li>
              <li><a href="#">Corporate Travel</a></li>
              <li><a href="#">Flight Status</a></li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div className="footer-col support-col">
            <h3>Support & Legal</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Cancel Reservation</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Report Security Issue</a></li>
            </ul>
            <div className="contact-info">
              <p><Phone size={14} /> 1-234-567-8900</p>
              <p><Mail size={14} /> support@aerobooking.com</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © {new Date().getFullYear()} AeroBooking Inc. All rights reserved.
          </div>
          <div className="payment-badges">
            {/* Simple text representations or placeholders for payment logos */}
            <span>VISA</span>
            <span>MasterCard</span>
            <span>American Express</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
