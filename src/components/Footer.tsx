'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp, Code, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '@/constants/personalInfo';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Accueil", href: "/" },
        { name: "À propos", href: "/about" },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Compétences", href: "/skills" },
        { name: "Contact", href: "/contact" },
      ]
    },
    {
      title: "Projets",
      links: [
        { name: "E-commerce Platform", href: "/portfolio" },
        { name: "TaskFlow", href: "/portfolio" },
        { name: "WeatherApp", href: "/portfolio" },
        { name: "Blog API", href: "/portfolio" },
      ]
    },
    {
      title: "Ressources",
      links: [
        { name: "CV", href: "/cv.pdf" },
        { name: "GitHub", href: personalInfo.github },
        { name: "LinkedIn", href: personalInfo.linkedin },
        { name: "Twitter", href: personalInfo.twitter },
      ]
    }
  ];

  const socialLinks = [
    { icon: Github, href: personalInfo.github, label: 'GitHub', color: '#333' },
    { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn', color: '#0077b5' },
    { icon: Twitter, href: personalInfo.twitter, label: 'Twitter', color: '#1da1f2' },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email', color: '#ea4335' },
  ];

  return (
    <>
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 50,
            padding: '0.75rem',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            cursor: 'pointer',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#1d4ed8';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#2563eb';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <ArrowUp size={24} />
        </button>
      )}

      <footer style={{
        backgroundColor: '#1f2937',
        color: '#e5e7eb',
        marginTop: 'auto',
      }}>
        <div className="container-custom">
          {/* Main footer content */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            padding: '3rem 0 2rem',
          }}>
            {/* About section */}
            <div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                {personalInfo.name.split(' ')[0]}
              </h3>
              <p style={{
                color: '#9ca3af',
                marginBottom: '1rem',
                lineHeight: '1.6',
              }}>
                {personalInfo.shortBio}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af' }}>
                  <MapPin size={16} />
                  <span style={{ fontSize: '0.875rem' }}>{personalInfo.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af' }}>
                  <Phone size={16} />
                  <span style={{ fontSize: '0.875rem' }}>{personalInfo.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af' }}>
                  <Mail size={16} />
                  <span style={{ fontSize: '0.875rem' }}>{personalInfo.email}</span>
                </div>
              </div>
            </div>

            {/* Links sections */}
            {footerLinks.map((section, idx) => (
              <div key={idx}>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  marginBottom: '1rem',
                  color: 'white',
                }}>
                  {section.title}
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx} style={{ marginBottom: '0.5rem' }}>
                      <Link
                        href={link.href}
                        style={{
                          color: '#9ca3af',
                          textDecoration: 'none',
                          transition: 'color 0.3s',
                          fontSize: '0.875rem',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#60a5fa'}
                        onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social links & copyright */}
          <div style={{
            borderTop: '1px solid #374151',
            padding: '2rem 0',
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}>
              {/* Social icons */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    style={{
                      padding: '0.5rem',
                      backgroundColor: '#374151',
                      borderRadius: '50%',
                      transition: 'all 0.3s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = social.color;
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#374151';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>

              {/* Copyright */}
              <div style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.875rem' }}>
                <p>
                  © {currentYear} {personalInfo.name}. Tous droits réservés.
                </p>
                <p style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.25rem',
                  marginTop: '0.5rem',
                }}>
                  Fait avec <Heart size={14} style={{ color: '#ef4444' }} /> par {personalInfo.name.split(' ')[0]}
                  <Code size={14} style={{ marginLeft: '0.25rem' }} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;