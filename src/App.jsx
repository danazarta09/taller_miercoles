import React from 'react';
import './App.css';

// ============================================
// ARCHIVO: data.js
// Datos personales de la aplicación
// ============================================

const appData = {
  personalInfo: {
    name: 'Dana Zarta',
    title: 'Desarrolladora React Native Junior',
    avatar: '',
    bio: 'Soy una estudiante de analisis y desarrollo de software, que le gusta mucho aprender cosas nuevas sobre la programción. Me encanta aprender nuevas tecnologías. Actualmente estoy enfocada en sacar mi proyecto final y que quede perfecto.'
  },

  contacts: [
    { icon: '📧', label: 'Email', value: 'sofiazarta09@gmail.com' },
    { icon: '📍', label: 'Ubicación', value: 'Bogotá, Colombia' },
    { icon: '🔗', label: 'GitHub', value: 'github.com/danazarta09' }
  ],

  skills: [
    { id: '1', emoji: '⚛️', name: 'React Native' },
    { id: '2', emoji: '📘', name: 'TypeScript' },
    { id: '3', emoji: '🎨', name: 'TailwindCSS' },
    { id: '4', emoji: '📱', name: 'Expo' },
    { id: '5', emoji: '🔥', name: 'JavaScript' },
    { id: '6', emoji: '🎯', name: 'Git & GitHub' }
  ],

  projects: [
    {
      id: '1',
      emoji: '👤',
      title: 'App de Perfil Personal',
      description: 'Aplicación para mostrar información personal con diseño moderno y responsive',
      tags: ['React Native', 'TypeScript', 'TailwindCSS']
    },
    {
      id: '2',
      emoji: '📋',
      title: 'Lista de Contactos',
      description: 'App para gestionar contactos con búsqueda en tiempo real y CRUD completo',
      tags: ['React Native', 'FlatList', 'AsyncStorage']
    },
    {
      id: '3',
      emoji: '🎯',
      title: 'TODO List Avanzada',
      description: 'Gestor de tareas con funcionalidad CRUD, filtros y categorías personalizadas',
      tags: ['React Native', 'useState', 'Context API']
    }
  ]
};

// ============================================
// COMPONENTE: Header
// ============================================
function Header({ title = 'MI APP PERSONAL' }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-48 flex items-end justify-center pb-10">
      <h1 className="text-white text-3xl font-bold tracking-wide">{title}</h1>
    </div>
  );
}

// ============================================
// COMPONENTE: Avatar
// ============================================
function Avatar({ src, alt = 'Avatar' }) {
  return (
    <div className="flex justify-center -mt-16">
      <img src={src} alt={alt} className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover" />
    </div>
  );
}

// ============================================
// COMPONENTE: ProfileHeader
// ============================================
function ProfileHeader({ name, title }) {
  return (
    <div className="text-center mt-4 px-5">
      <h2 className="text-3xl font-bold text-gray-900">{name}</h2>
      <p className="text-lg text-gray-600 mt-1">{title}</p>
    </div>
  );
}

// ============================================
// COMPONENTE: ContactCard
// ============================================
function ContactCard({ contacts }) {
  return (
    <div className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
      {contacts.map((contact, index) => (
        <div
          key={index}
          className={`flex items-center ${index < contacts.length - 1 ? 'mb-4' : ''}`}
        >
          <span className="text-2xl mr-3">{contact.icon}</span>
          <div className="flex-1">
            <p className="text-sm text-gray-500">{contact.label}</p>
            <p className="text-base text-gray-900 font-medium">{contact.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================
// COMPONENTE: AboutSection
// ============================================
function AboutSection({ bio }) {
  return (
    <div className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
      <h3 className="text-xl font-bold text-gray-900 mb-3">Sobre Mí</h3>
      <p className="text-base text-gray-600 leading-relaxed">{bio}</p>
    </div>
  );
}

// ============================================
// COMPONENTE: Divider
// ============================================
function Divider() {
  return <div className="h-px bg-gray-300 mx-5 my-8"></div>;
}

// ============================================
// COMPONENTE: SkillCard
// ============================================
function SkillCard({ emoji, name }) {
  return (
    <div className="bg-white rounded-lg p-4 mb-3 flex items-center border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <span className="text-3xl mr-3">{emoji}</span>
      <span className="text-lg font-semibold text-gray-800">{name}</span>
    </div>
  );
}

// ============================================
// COMPONENTE: SkillsSection
// ============================================
function SkillsSection({ skills }) {
  return (
    <div className="mx-5">
      <h3 className="text-2xl font-bold text-gray-900 mb-4">💪 Mis Habilidades</h3>
      {skills.map((skill) => (
        <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
      ))}
    </div>
  );
}

// ============================================
// COMPONENTE: ProjectCard
// ============================================
function ProjectCard({ emoji, title, description, tags }) {
  return (
    <div className="bg-white rounded-xl p-5 mb-4 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center mb-3">
        <span className="text-3xl mr-3">{emoji}</span>
        <h3 className="text-xl font-bold text-gray-900 flex-1">{title}</h3>
      </div>
      <p className="text-base text-gray-600 mb-3 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span key={index} className="bg-blue-100 rounded-full px-3 py-1 text-sm text-blue-700 font-medium">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================
// COMPONENTE: ProjectsSection
// ============================================
function ProjectsSection({ projects }) {
  return (
    <div className="mx-5 mb-10">
      <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 Mis Proyectos</h3>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          emoji={project.emoji}
          title={project.title}
          description={project.description}
          tags={project.tags}
        />
      ))}
    </div>
  );
}

// ============================================
// COMPONENTE PRINCIPAL: App
// Ensambla todos los componentes
// ============================================
export default function App() {
  const { personalInfo, contacts, skills, projects } = appData;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto">
        {/* Header con gradiente */}
        <Header />
        
        {/* Avatar superpuesto */}
        <Avatar src={personalInfo.avatar} alt={personalInfo.name} />
        
        {/* Nombre y título profesional */}
        <ProfileHeader name={personalInfo.name} title={personalInfo.title} />
        
        {/* Información de contacto */}
        <ContactCard contacts={contacts} />
        
        {/* Biografía personal */}
        <AboutSection bio={personalInfo.bio} />
        
        {/* Separador visual */}
        <Divider />
        
        {/* Sección de habilidades técnicas */}
        <SkillsSection skills={skills} />
        
        {/* Separador visual */}
        <Divider />
        
        {/* Sección de proyectos */}
        <ProjectsSection projects={projects} />
      </div>
    </div>
  );
}