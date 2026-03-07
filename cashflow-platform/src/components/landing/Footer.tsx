'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter, Shield, Lock, Award } from 'lucide-react';

export default function Footer() {
  const links = {
    product: ['Features', 'Dashboard', 'Import Center', 'Reports', 'Pricing'],
    support: ['Documentation', 'Help Center', 'API Reference', 'Contact Us'],
    company: ['About', 'Careers', 'Blog', 'Partners'],
  };
  
  return (
    <footer className="relative bg-metallic-graphite border-t border-steel-blue/20">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Cash Flow Intelligence
            </h3>
            <p className="text-light-surface/70 mb-6 leading-relaxed">
              Enterprise-grade financial analytics for GCC industrial companies.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center"
                whileHover={{ scale: 1.1, borderColor: '#D4AF37' }}
              >
                <Twitter size={20} className="text-gold-accent" />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center"
                whileHover={{ scale: 1.1, borderColor: '#D4AF37' }}
              >
                <Linkedin size={20} className="text-gold-accent" />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center"
                whileHover={{ scale: 1.1, borderColor: '#D4AF37' }}
              >
                <Mail size={20} className="text-gold-accent" />
              </motion.a>
            </div>
          </div>
          
          {/* Product Links */}
          <div>
            <h4 className="text-lg font-semibold text-light-surface mb-4">Product</h4>
            <ul className="space-y-3">
              {links.product.map((link, i) => (
                <motion.li key={i} whileHover={{ x: 4 }}>
                  <a href="#" className="text-light-surface/70 hover:text-gold-accent transition-colors">
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          
          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold text-light-surface mb-4">Support</h4>
            <ul className="space-y-3">
              {links.support.map((link, i) => (
                <motion.li key={i} whileHover={{ x: 4 }}>
                  <a href="#" className="text-light-surface/70 hover:text-gold-accent transition-colors">
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold text-light-surface mb-4">Company</h4>
            <ul className="space-y-3">
              {links.company.map((link, i) => (
                <motion.li key={i} whileHover={{ x: 4 }}>
                  <a href="#" className="text-light-surface/70 hover:text-gold-accent transition-colors">
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Security & Compliance */}
        <div className="border-t border-steel-blue/20 pt-8 mb-8">
          <div className="flex flex-wrap gap-8 justify-center">
            <div className="flex items-center gap-3">
              <Shield className="text-gold-accent" size={24} />
              <span className="text-sm text-light-surface/70">ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="text-gold-accent" size={24} />
              <span className="text-sm text-light-surface/70">Bank-Grade Encryption</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-gold-accent" size={24} />
              <span className="text-sm text-light-surface/70">SOC 2 Type II</span>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-wrap gap-6 justify-between items-center text-sm text-light-surface/60">
          <p>
            &copy; {new Date().getFullYear()} Core Metals Company. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
