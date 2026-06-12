'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Github, ExternalLink, Search } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Plateforme e-commerce complète avec panier, paiement et dashboard admin",
    image: "/images/project1.jpg",
    technologies: ["Next.js", "TypeScript", "TailwindCSS", "Stripe", "MongoDB"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    category: "fullstack"
  },
  {
    id: 2,
    title: "TaskFlow - Gestion de projets",
    description: "Application de gestion de tâches et projets en équipe",
    image: "/images/project2.jpg",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    category: "fullstack"
  },
  {
    id: 3,
    title: "WeatherApp",
    description: "Application météo avec prévisions et cartes interactives",
    image: "/images/project3.jpg",
    technologies: ["React", "TypeScript", "Vite", "OpenWeatherMap API"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    category: "web"
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { value: 'all', label: 'Tous' },
    { value: 'web', label: 'Web' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'backend', label: 'Backend' },
    { value: 'fullstack', label: 'Full Stack' },
  ];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="container-custom">
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: '1rem',
          textAlign: 'center',
        }}>
          Mon Portfolio
        </h1>
        
        <p style={{
          fontSize: '1.125rem',
          color: '#4b5563',
          textAlign: 'center',
          maxWidth: '600px',
          margin: '0 auto 2rem',
        }}>
          Découvrez une sélection de mes projets récents, démontrant mon expertise en développement web et mobile.
        </p>

        {/* Filtres et recherche */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setFilter(cat.value)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: filter === cat.value ? '#2563eb' : '#e5e7eb',
                    color: filter === cat.value ? 'white' : '#374151',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
              }} />
              <input
                type="text"
                placeholder="Rechercher un projet..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: '0.5rem 1rem 0.5rem 2.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem',
                  width: '100%',
                  maxWidth: '300px',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* Grille des projets */}
        {filteredProjects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: '#6b7280' }}>Aucun projet trouvé</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '2rem',
          }}>
            {filteredProjects.map((project) => (
              <div key={project.id} style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
              }}>
                <div style={{
                  height: '200px',
                  backgroundColor: '#dbeafe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '3rem' }}>📱</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: '#4b5563', marginBottom: '1rem', fontSize: '0.875rem' }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} style={{
                        padding: '0.25rem 0.75rem',
                        backgroundColor: '#dbeafe',
                        color: '#1e40af',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                      }}>
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        backgroundColor: '#e5e7eb',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                      }}>
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#4b5563', transition: 'color 0.3s' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#4b5563'}
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#4b5563', transition: 'color 0.3s' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#4b5563'}
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}