import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Smartphone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">U</span>
              </div>
              <h3 className="text-xl font-bold">UCSP</h3>
            </div>
            <p className="text-accent-foreground/80 mb-4">
              Campus premier marketplace connecting you with quality products and professional services from trusted local providers.
            </p>
            <div className="flex gap-3">
              <button className="p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="h-4 w-4" />
              </button>
              <button className="p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="h-4 w-4" />
              </button>
              <button className="p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-accent-foreground/80 hover:text-primary transition-colors">About UCSP</Link></li>
              <li><Link to="/services" className="text-accent-foreground/80 hover:text-primary transition-colors">How It Works</Link></li>
              <li><Link to="/vendor-application" className="text-accent-foreground/80 hover:text-primary transition-colors">Become a Vendor</Link></li>
              <li><Link to="/vendor-application" className="text-accent-foreground/80 hover:text-primary transition-colors">Join as Service Provider</Link></li>
              <li><Link to="/terms" className="text-accent-foreground/80 hover:text-primary transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-accent-foreground/80 hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="font-semibold mb-4">Customer Support</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-accent-foreground/80">+233 123 456 789</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-accent-foreground/80">support@ucsp.edu.gh</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-accent-foreground/80">University Campus, Ghana</span>
              </div>
            </div>
            <div className="mt-4">
              <button className="w-full px-4 py-2 border border-accent-foreground/20 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors text-sm">
                Live Chat Support
              </button>
            </div>
          </div>

          {/* Newsletter & App */}
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <p className="text-accent-foreground/80 text-sm mb-3">
              Get updates on new vendors, services, and exclusive deals.
            </p>
            <div className="flex gap-2 mb-4">
              <input 
                type="email"
                placeholder="Enter your email" 
                className="flex-1 px-3 py-2 rounded-lg bg-background/10 border border-accent-foreground/20 text-accent-foreground placeholder:text-accent-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm">
                Subscribe
              </button>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium">Download Our App</p>
              <button className="w-full px-4 py-2 border border-accent-foreground/20 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors text-sm flex items-center justify-center gap-2">
                <Smartphone className="h-4 w-4" />
                Coming Soon
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-accent-foreground/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-accent-foreground/80 text-sm">
            © 2024 UCSP. All rights reserved. Made with ❤️ for Campus Community.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/tracking" className="text-accent-foreground/80 hover:text-primary text-sm transition-colors">
              Order Tracking
            </Link>
            <Link to="/help" className="text-accent-foreground/80 hover:text-primary text-sm transition-colors">
              Help Center
            </Link>
            <Link to="/delivery" className="text-accent-foreground/80 hover:text-primary text-sm transition-colors">
              Delivery Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}; 