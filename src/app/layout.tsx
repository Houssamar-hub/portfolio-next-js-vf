import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { personalInfo } from '../constants/personalInfo';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${personalInfo.name} - Portfolio`,
  description: personalInfo.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Reset CSS */
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              background-color: #f3f4f6;
              color: #1f2937;
              font-family: 'Inter', system-ui, -apple-system, sans-serif;
              min-height: 100vh;
              display: flex;
              flex-direction: column;
            }
            
            /* Container */
            .container-custom {
              max-width: 1280px;
              margin: 0 auto;
              padding: 0 1rem;
            }
            
            @media (min-width: 640px) {
              .container-custom {
                padding: 0 1.5rem;
              }
            }
            
            @media (min-width: 1024px) {
              .container-custom {
                padding: 0 2rem;
              }
            }
            
            /* Section title */
            .section-title {
              font-size: 1.875rem;
              font-weight: bold;
              text-align: center;
              margin-bottom: 2rem;
            }
            
            @media (min-width: 768px) {
              .section-title {
                font-size: 2.25rem;
              }
            }
            
            /* Buttons */
            button, .btn {
              cursor: pointer;
              transition: all 0.3s ease;
            }
            
            /* Links */
            a {
              text-decoration: none;
              transition: color 0.3s ease;
            }
            
            /* Project Card Styles */
            .project-card {
              background: white;
              border-radius: 0.75rem;
              overflow: hidden;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
              transition: all 0.3s ease;
            }
            
            .project-card:hover {
              transform: translateY(-5px);
              box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            }
            
            .project-image {
              width: 100%;
              height: 200px;
              object-fit: cover;
              transition: transform 0.3s ease;
            }
            
            .project-card:hover .project-image {
              transform: scale(1.05);
            }
            
            /* Grid layout */
            .projects-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 2rem;
            }
            
            @media (min-width: 768px) {
              .projects-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            
            @media (min-width: 1024px) {
              .projects-grid {
                grid-template-columns: repeat(3, 1fr);
              }
            }
            
            /* Filter buttons */
            .filter-btn {
              padding: 0.5rem 1rem;
              border-radius: 0.5rem;
              background-color: #e5e7eb;
              color: #374151;
              border: none;
              transition: all 0.3s ease;
            }
            
            .filter-btn:hover {
              background-color: #d1d5db;
            }
            
            .filter-btn.active {
              background-color: #2563eb;
              color: white;
            }
            
            /* Search input */
            .search-input {
              padding: 0.5rem 1rem;
              border: 1px solid #d1d5db;
              border-radius: 0.5rem;
              width: 100%;
              max-width: 300px;
              outline: none;
            }
            
            .search-input:focus {
              border-color: #2563eb;
              ring: 2px solid #2563eb;
            }
            
            /* Tech badges */
            .tech-badge {
              padding: 0.25rem 0.75rem;
              background-color: #dbeafe;
              color: #1e40af;
              border-radius: 9999px;
              font-size: 0.75rem;
            }
            
            /* Dark mode support */
            body.dark {
              background-color: #111827;
              color: #f9fafb;
            }
            
            body.dark .project-card {
              background-color: #1f2937;
            }
            
            body.dark .filter-btn {
              background-color: #374151;
              color: #e5e7eb;
            }
            
            body.dark .filter-btn:hover {
              background-color: #4b5563;
            }
            
            body.dark .search-input {
              background-color: #374151;
              border-color: #4b5563;
              color: #f9fafb;
            }
            
            body.dark .tech-badge {
              background-color: #1e3a8a;
              color: #93c5fd;
            }
          `,
        }} />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main style={{ flexGrow: 1, paddingTop: '64px' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}