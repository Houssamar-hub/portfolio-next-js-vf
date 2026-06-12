'use client';

import React from 'react';
import {
  Code, Server, Database, Cloud, GitBranch, Figma,
  Terminal, Layout, Globe, Smartphone, Shield, Zap
} from 'lucide-react';

const skillsData = {
  frontend: {
    title: "Frontend",
    icon: Layout,
    color: "#3b82f6",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 85 },
      { name: "TailwindCSS", level: 90 },
      { name: "HTML/CSS", level: 95 },
    ]
  },
  backend: {
    title: "Backend",
    icon: Server,
    color: "#10b981",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 85 },
      { name: "Python", level: 75 },
      { name: "Java", level: 70 },
    ]
  },
  database: {
    title: "Base de données",
    icon: Database,
    color: "#f59e0b",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 75 },
      { name: "MySQL", level: 80 },
      { name: "Prisma", level: 75 },
    ]
  },
  devops: {
    title: "DevOps & Outils",
    icon: Cloud,
    color: "#8b5cf6",
    skills: [
      { name: "Docker", level: 70 },
      { name: "Git", level: 90 },
      { name: "CI/CD", level: 65 },
    ]
  }
};

export default function Skills() {
  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="container-custom">
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: '1rem',
          textAlign: 'center',
        }}>
          Compétences
        </h1>
        
        <p style={{
          fontSize: '1.125rem',
          color: '#4b5563',
          textAlign: 'center',
          maxWidth: '600px',
          margin: '0 auto 2rem',
        }}>
          Voici les technologies et outils que j'utilise au quotidien pour créer des applications modernes et performantes.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {Object.entries(skillsData).map(([key, category]) => (
            <div key={key}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: category.color,
              }}>
                <category.icon size={28} />
                {category.title}
              </h2>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1rem',
              }}>
                {category.skills.map((skill, idx) => (
                  <div key={idx} style={{
                    backgroundColor: 'white',
                    borderRadius: '0.5rem',
                    padding: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    transition: 'transform 0.3s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem',
                    }}>
                      <span style={{ fontWeight: '600' }}>{skill.name}</span>
                      <span style={{ fontSize: '0.875rem', color: category.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div style={{
                      width: '100%',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '9999px',
                      height: '0.5rem',
                    }}>
                      <div style={{
                        width: `${skill.level}%`,
                        backgroundColor: category.color,
                        borderRadius: '9999px',
                        height: '0.5rem',
                        transition: 'width 1s ease-out',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Statistiques supplémentaires */}
        <div style={{
          marginTop: '3rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
        }}>
          {[
            { value: "5+", label: "Années d'expérience", icon: Zap },
            { value: "20+", label: "Projets complétés", icon: Globe },
            { value: "10+", label: "Clients satisfaits", icon: Shield },
          ].map((stat, idx) => (
            <div key={idx} style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              textAlign: 'center',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}>
              <stat.icon size={32} style={{ color: '#2563eb', margin: '0 auto 0.5rem' }} />
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{stat.value}</div>
              <div style={{ color: '#6b7280' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}