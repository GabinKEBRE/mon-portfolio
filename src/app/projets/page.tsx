"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Code, FileText, Calendar, Github, ExternalLink } from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  techStack: string
  github?: string | null
  reportUrl?: string | null
  images?: string | null
  createdAt: string
}

export default function ProjetsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects')
      const data = await res.json()
      setProjects(data)
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="projets-container">
      <div className="container-custom">
        {/* Bouton retour */}
        <Link 
          href="/#accueil" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-[#F97316] transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Retour à l'accueil
        </Link>

        {/* En-tête */}
        <div className="projets-header">
          <span className="hero-badge">✦ Mes réalisations</span>
          <h1 className="projets-title">
            MES <br />
            <span className="projets-title-highlight">PROJETS</span>
          </h1>
          <p className="projets-description">
            Découvrez mes projets en cybersécurité, développement et infrastructure réseau.
          </p>
        </div>

        {/* Grille des projets */}
        {loading ? (
          <div className="projets-loading">
            <div className="projets-loading-icon">
              <Code size={40} />
            </div>
            <p className="projets-loading-text">Chargement des projets...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="projets-empty">
            <FileText size={48} />
            <p className="projets-empty-text">Aucun projet pour le moment</p>
          </div>
        ) : (
          <div className="projets-grid">
            {projects.map((project) => {
              const images = project.images ? JSON.parse(project.images) : []
              const techs = project.techStack?.split(',').map(t => t.trim()) || []

              return (
                <div key={project.id} className="projet-card">
                  {/* Image du projet */}
                  {images.length > 0 && (
                   <div className="projet-image-container">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                     <img
                       src={images[0]}
                        alt={project.title}
                         className="projet-image"
                         style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                   </div>
                    )}
                  {/* Contenu */}
                  <div className="projet-content">
                    <div className="projet-header">
                      <h2 className="projet-titre">{project.title}</h2>
                      <div className="projet-links">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="projet-link"
                          >
                            <Github size={18} />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="projet-description">{project.description}</p>

                    {/* Technologies */}
                    {techs.length > 0 && (
                      <div className="projet-techs">
                        {techs.map((tech, index) => (
                          <span key={index} className="projet-tech">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Bouton Voir le rapport PDF (Google Drive) */}
                    {project.reportUrl && (
                      <a
                        href={project.reportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] hover:bg-[#F97316] hover:text-black px-4 py-2 rounded-xl transition-all w-fit mb-4"
                      >
                        <FileText size={16} />
                        Voir le rapport
                        <ExternalLink size={14} />
                      </a>
                    )}

                    {/* Date */}
                    <div className="projet-date">
                      <Calendar size={14} />
                      {new Date(project.createdAt).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long'
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
