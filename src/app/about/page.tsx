'use client';

import React from 'react';
import { personalInfo } from '@/constants/personalInfo';
import { Briefcase, GraduationCap, Award, Code, Server, Database } from 'lucide-react';

export default function About() {
  const experiences = [
    {
      title: "Développeur Full Stack Senior",
      company: "TechCorp Solutions",
      period: "2022 - Présent",
      description: "Développement d'applications web complexes pour des clients enterprise. Lead technique sur 3 projets majeurs.",
      icon: Briefcase
    },
    {
      title: "Développeur Frontend",
      company: "WebAgency Digital",
      period: "2020 - 2022",
      description: "Création d'interfaces utilisateur modernes et responsives. Collaboration avec les équipes design et backend.",
      icon: Briefcase
    }
  ];

  const education = [
    {
      degree: "Master en Informatique",
      school: "Université Paris-Saclay",
      period: "2017 - 2019",
      icon: GraduationCap
    },
    {
      degree: "Licence en Informatique",
      school: "Université Paris Descartes",
      period: "2014 - 2017",
      icon: GraduationCap
    }
  ];

  const skills = [
    { name: "React/Next.js", level: 90, icon: Code },
    { name: "Node.js/Express", level: 85, icon: Server },
    { name: "MongoDB/PostgreSQL", level: 80, icon: Database },
  ];

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="container-custom">
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          textAlign: 'center',
        }}>
          À propos de moi
        </h1>
        
        <div style={{ maxWidth: '800px', margin: '0 auto 3rem' }}>
          <p style={{
            fontSize: '1.125rem',
            color: '#4b5563',
            lineHeight: '1.75',
            textAlign: 'center',
          }}>
            {personalInfo.description}
          </p>
        </div>

        {/* Compétences */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}>
            <Code size={24} style={{ color: '#2563eb' }} />
            Compétences techniques
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {skills.map((skill, idx) => (
              <div key={idx} style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '1rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <skill.icon style={{ color: '#2563eb' }} />
                  <span style={{ fontWeight: '600' }}>{skill.name}</span>
                </div>
                <div style={{
                  width: '100%',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '9999px',
                  height: '0.5rem',
                }}>
                  <div style={{
                    width: `${skill.level}%`,
                    backgroundColor: '#2563eb',
                    borderRadius: '9999px',
                    height: '0.5rem',
                  }} />
                </div>
                <span style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem', display: 'block' }}>
                  {skill.level}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Expériences */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}>
            <Briefcase size={24} style={{ color: '#2563eb' }} />
            Expériences professionnelles
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {experiences.map((exp, idx) => (
              <div key={idx} style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{
                    padding: '0.5rem',
                    backgroundColor: '#dbeafe',
                    borderRadius: '0.5rem',
                  }}>
                    <exp.icon style={{ color: '#2563eb' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{exp.title}</h3>
                    <p style={{ color: '#2563eb', marginBottom: '0.5rem' }}>{exp.company}</p>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>{exp.period}</p>
                    <p style={{ color: '#4b5563' }}>{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formation */}
        <div>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}>
            <GraduationCap size={24} style={{ color: '#2563eb' }} />
            Formation
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {education.map((edu, idx) => (
              <div key={idx} style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{
                    padding: '0.5rem',
                    backgroundColor: '#dbeafe',
                    borderRadius: '0.5rem',
                  }}>
                    <edu.icon style={{ color: '#2563eb' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{edu.degree}</h3>
                    <p style={{ color: '#2563eb' }}>{edu.school}</p>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{edu.period}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}