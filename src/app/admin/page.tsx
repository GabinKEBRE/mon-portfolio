"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { 
  Plus, Edit, Trash2, LogOut, Save, X, 
  Image as ImageIcon, FileText, Github, Calendar,
  ArrowLeft
} from "lucide-react"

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

export default function AdminPage() {
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null)
  const [images, setImages] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects')
      const data = await res.json()
      setProjects(data)
    } catch (error) {
      console.error('Error:', error)
      showMessage('error', 'Erreur lors du chargement des projets')
    } finally {
      setLoading(false)
    }
  }

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return
    
    setUploading(true)
    const formData = new FormData()
    Array.from(e.target.files).forEach(file => {
      formData.append('files', file)
    })

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })
      const data = await res.json()
      setImages(prev => [...prev, ...data.files])
      showMessage('success', 'Images uploadées avec succès')
    } catch (error) {
      console.error('Upload error:', error)
      showMessage('error', "Erreur lors de l'upload")
    } finally {
      setUploading(false)
    }
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProject?.title || !editingProject?.description) {
      showMessage('error', 'Le titre et la description sont requis')
      return
    }

    const projectData = {
      ...editingProject,
      techStack: editingProject.techStack || '',
      images: JSON.stringify(images),
      github: editingProject.github || null,
      reportUrl: editingProject.reportUrl || null
    }

    const method = editingProject.id ? 'PUT' : 'POST'
    const url = editingProject.id 
      ? `/api/projects?id=${editingProject.id}` 
      : '/api/projects'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData)
      })

      if (res.ok) {
        showMessage('success', editingProject.id ? 'Projet modifié avec succès' : 'Projet ajouté avec succès')
        setEditingProject(null)
        setImages([])
        fetchProjects()
      } else {
        showMessage('error', "Erreur lors de l'enregistrement")
      }
    } catch (error) {
      console.error('Save error:', error)
      showMessage('error', "Erreur lors de l'enregistrement")
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer ce projet ?')) return

    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        showMessage('success', 'Projet supprimé avec succès')
        fetchProjects()
      } else {
        showMessage('error', 'Erreur lors de la suppression')
      }
    } catch (error) {
      console.error('Delete error:', error)
      showMessage('error', 'Erreur lors de la suppression')
    }
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setImages(project.images ? JSON.parse(project.images) : [])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditingProject(null)
    setImages([])
  }

  return (
    <div className="admin-container">
      {/* Header */}
      <div className="admin-header">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#F97316] transition-colors mb-4">
            <ArrowLeft size={20} />
            Retour au site
          </Link>
          <h1 className="admin-title">Dashboard Admin</h1>
          <p className="text-gray-400">Gestion des projets</p>
        </div>
        <button
          onClick={handleLogout}
          className="admin-logout"
        >
          <LogOut size={18} />
          Déconnexion
        </button>
      </div>

      {/* Message de notification */}
      {message && (
        <div className={`admin-message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Formulaire d'édition */}
      {(editingProject || !editingProject) && (
        <div className="admin-form-container">
          <h2 className="admin-form-title">
            {editingProject ? (
              <>
                <Edit size={24} />
                Modifier le projet
              </>
            ) : (
              <>
                <Plus size={24} />
                Ajouter un projet
              </>
            )}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-grid">
              {/* Colonne gauche */}
              <div className="space-y-4">
                <div className="admin-form-group">
                  <label className="admin-label">Titre du projet</label>
                  <input
                    type="text"
                    placeholder="ex: Audit de sécurité DATAPROTECT"
                    value={editingProject?.title || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="admin-input"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Description</label>
                  <textarea
                    placeholder="Description détaillée du projet..."
                    value={editingProject?.description || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="admin-textarea"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Technologies utilisées</label>
                  <input
                    type="text"
                    placeholder="Python, React, Docker, ..."
                    value={editingProject?.techStack || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, techStack: e.target.value })}
                    className="admin-input"
                  />
                  <p className="text-xs text-gray-500 mt-1">Séparez les technologies par des virgules</p>
                </div>
              </div>

              {/* Colonne droite */}
              <div className="space-y-4">
                <div className="admin-form-group">
                  <label className="admin-label">Lien GitHub (optionnel)</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={editingProject?.github || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, github: e.target.value })}
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Lien rapport PDF (optionnel)</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={editingProject?.reportUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, reportUrl: e.target.value })}
                    className="admin-input"
                  />
                </div>

                {/* Upload images */}
                <div className="admin-form-group">
                  <label className="admin-label">Images du projet</label>
                  <div className="admin-upload-zone">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                      disabled={uploading}
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <ImageIcon size={32} className="admin-upload-icon mx-auto" />
                      <span className="admin-upload-text">
                        {uploading ? 'Upload en cours...' : 'Cliquez pour ajouter des images'}
                      </span>
                    </label>
                  </div>

                  {/* Preview images */}
                  {images.length > 0 && (
                    <div className="admin-image-preview-grid">
                      {images.map((img, index) => (
                        <div key={index} className="admin-image-preview">
                          <Image
                            src={img}
                            alt={`Preview ${index}`}
                            fill
                            className="object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="admin-image-remove"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="flex gap-4 mt-6">
              <button
                type="submit"
                className="admin-button-primary"
              >
                <Save size={20} />
                {editingProject ? 'Modifier' : 'Ajouter'} le projet
              </button>

              {editingProject && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="admin-button-secondary"
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Liste des projets */}
      <h2 className="admin-form-title" style={{ marginTop: '2rem' }}>
        <FileText size={24} />
        Projets existants ({projects.length})
      </h2>

      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block p-6 bg-[#132B44] rounded-full mb-4 animate-pulse">
            <FileText size={40} className="text-[#F97316]" />
          </div>
          <p className="text-gray-400">Chargement des projets...</p>
        </div>
      ) : (
        <div className="admin-projects-grid">
          {projects.map((project) => {
            const images = project.images ? JSON.parse(project.images) : []
            const techs = project.techStack?.split(',').map(t => t.trim()) || []

            return (
              <div key={project.id} className="admin-project-card">
                <div className="admin-project-header">
                  <h3 className="admin-project-title">{project.title}</h3>
                  <span className="admin-project-id">ID: {project.id}</span>
                </div>

                <p className="admin-project-description">{project.description}</p>

                {techs.length > 0 && (
                  <div className="admin-project-tech">
                    {techs.map((tech, i) => (
                      <span key={i} className="admin-project-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="admin-project-meta">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener">
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {project.reportUrl && (
                    <a href={project.reportUrl} target="_blank" rel="noopener">
                      <FileText size={14} /> PDF
                    </a>
                  )}
                  <span>
                    <Calendar size={14} />
                    {new Date(project.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>

                {images.length > 0 && (
                  <div className="admin-image-preview-grid" style={{ marginBottom: '1rem' }}>
                    {images.slice(0, 3).map((img: string, i: number) => (
                      <div key={i} className="admin-image-preview" style={{ height: '60px' }}>
                        <Image src={img} alt="" fill className="object-cover" />
                      </div>
                    ))}
                    {images.length > 3 && (
                      <div className="admin-image-preview flex items-center justify-center bg-white/5">
                        +{images.length - 3}
                      </div>
                    )}
                  </div>
                )}

                <div className="admin-project-actions">
                  <button
                    onClick={() => handleEdit(project)}
                    className="admin-button-edit"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="admin-button-delete"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
