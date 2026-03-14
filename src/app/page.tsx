"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { 
  Shield, Network, Cloud, Server, Code, Briefcase, GraduationCap, 
  Mail, Phone, MapPin, ArrowRight, Award, Terminal, Globe, Cpu,
  Github, Linkedin, FileText, Download, Star
} from "lucide-react"

export default function Home() {
  return (
    <main>
      {/* Accueil - Hero Section */}
      <section id="accueil" className="hero-custom">
        <div className="container-custom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1 }}>
              <span className="hero-badge">✦ Alternance Septembre 2026</span>
              <div className="hero-content">
                <h1>
                  GABIN <br />
                  <span className="hero-highlight">KEBRE</span>
                </h1>
                <p className="hero-desc">
                   Étudiant en MBA Expert en Cybersécurité (Studi)
                </p>
                <p className="hero-desc" style={{ fontSize: '1.1rem', marginTop: '-1rem' }}>
                  À la recherche d'une alternance à partir de septembre 2026, avec un rythme 
                  d'une semaine en formation et trois semaines en entreprise.
                </p>
                <div className="cta-group">
                  <Link href="/projets" className="btn-primary">
                    Voir mes projets →
                  </Link>
                  <a href="#contact" className="btn-outline">
                    Me contacter
                  </a>
                </div>

                {/* Lien de téléchargement CV (Google Drive) */}
                <a 
                  href="https://drive.google.com/uc?export=download&id=18YYX6HnWurWzzCyw18tk2IUyd7zhpcv4" 
                  download
                  className="cv-download"
                >
                  <Download size={18} />
                  Télécharger mon CV
                </a>
              </div>
            </div>

            <div className="image-frame">
              <div className="frame-1"></div>
              <div className="frame-2"></div>
              <div className="image-container">
                <Image
                  src="/images/photo-gabin.jpg"
                  alt="Gabin Kebre"
                  width={350}
                  height={350}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="competences">
        <div className="container-custom">
          <h2>
            <Shield size={40} />
            Compétences Techniques
          </h2>

          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon"><Network size={40} /></div>
              <h3>Réseaux & Infrastructure</h3>
              <div className="skill-tags">
                {["Switches", "Routeurs", "VPN", "VoIP", "VLAN"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Server size={40} /></div>
              <h3>Windows Server</h3>
              <div className="skill-tags">
                {["AD DS", "DNS", "DHCP", "GPO", "WDS", "DFS"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Terminal size={40} /></div>
              <h3>Administration Linux</h3>
              <div className="skill-tags">
                {["DNS", "DHCP", "RAID", "HTTPS", "NFS", "SAMBA", "Nagios", "SMTP"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Cloud size={40} /></div>
              <h3>Cloud Computing</h3>
              <div className="skill-tags">
                {["Azure", "AWS", "GCP"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Code size={40} /></div>
              <h3>Programmation</h3>
              <div className="skill-tags">
                {["Python", "SQL", "Bash", "PowerShell", "Java", "C"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Shield size={40} /></div>
              <h3>Sécurité Informatique</h3>
              <div className="skill-tags">
                {["Pare-feux", "ACLs", "IDS/IPS", "VPN IPsec", "Proxy"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Cpu size={40} /></div>
              <h3>Virtualisation</h3>
              <div className="skill-tags">
                {["Proxmox", "VMware ESXi"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon"><Globe size={40} /></div>
              <h3>SDN & IoT</h3>
              <div className="skill-tags">
                {["OpenFlow", "OpenDaylight", "VXLAN", "KNX", "LORA", "Arduino", "ESP32"].map(tool => (
                  <span key={tool} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications">
        <div className="container-custom">
          <h2>
            <Award size={40} />
            Certifications & Atouts
          </h2>

          <div className="skills-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="skill-card">
              <Star className="skill-icon" size={32} />
              <h3>IA & Innovation</h3>
              <p className="exp-desc">Initiation à l'intelligence artificielle</p>
            </div>
            <div className="skill-card">
              <Star className="skill-icon" size={32} />
              <h3>Communication</h3>
              <p className="exp-desc">Prise de parole en public & art oratoire</p>
            </div>
            <div className="skill-card">
              <Star className="skill-icon" size={32} />
              <h3>Business</h3>
              <p className="exp-desc">Rédaction de business plans</p>
            </div>
            <div className="skill-card">
              <Star className="skill-icon" size={32} />
              <h3>Gestion de projet</h3>
              <p className="exp-desc">Scrum, Agile</p>
            </div>
            <div className="skill-card">
              <Star className="skill-icon" size={32} />
              <h3>Soft Skills</h3>
              <p className="exp-desc">Esprit d'analyse, travail d'équipe</p>
            </div>
            <div className="skill-card">
              <Star className="skill-icon" size={32} />
              <h3>Veille technologique</h3>
              <p className="exp-desc">Active et continue</p>
            </div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '1.5rem' }}>Langues</h3>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div className="skill-tag" style={{ fontSize: '1rem', padding: '0.5rem 1.5rem' }}>🇫🇷 Français : Courant</div>
              <div className="skill-tag" style={{ fontSize: '1rem', padding: '0.5rem 1.5rem' }}>🇬🇧 Anglais : Technique (intermédiaire)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Expériences */}
      <section id="experiences">
        <div className="container-custom">
          <h2>
            <Briefcase size={40} />
            Expériences Professionnelles
          </h2>

          <div className="exp-card">
            <span className="exp-date">Juillet 2025 - Septembre 2026</span>
            <h3>Stagiaire PFA en Cybersécurité</h3>
            <div className="exp-company">Dataprotect – Casablanca</div>
            <p className="exp-desc">
              • Participation à des activités de pentesting interne<br/>
              • Rédaction de rapports techniques<br/>
              • Audit de sécurité<br/>
              • Automatisation d'outils
            </p>
          </div>

          <div className="exp-card">
            <span className="exp-date">Mars 2025 - Avril 2025</span>
            <h3>Stagiaire PFE Technicien Réseau</h3>
            <div className="exp-company">Centre Universitaire Hospitalier (CUH) – Khénifra</div>
            <p className="exp-desc">
              • Assistance à la maintenance du réseau informatique<br/>
              • Support technique aux utilisateurs
            </p>
          </div>

          <div className="exp-card">
            <span className="exp-date">Juillet 2024 - Septembre 2024</span>
            <h3>Stagiaire Support Informatique</h3>
            <div className="exp-company">Chambre de Commerce, d'Industrie et de Services – Béni Mellal-Khénifra</div>
            <p className="exp-desc">
              • Installation et configuration de postes de travail<br/>
              • Participation à la gestion du réseau local
            </p>
          </div>
        </div>
      </section>

      {/* Formations */}
      <section id="formations">
        <div className="container-custom">
          <h2>
            <GraduationCap size={40} />
            Formations
          </h2>

          <div className="formations-grid">
            <div className="formation-card">
              <div className="formation-icon"><GraduationCap size={32} /></div>
              <h4>MBA Expert en Cybersécurité</h4>
              <div className="formation-school">Studi, France | 2026-2028</div>
            </div>

            <div className="formation-card">
              <div className="formation-icon"><GraduationCap size={32} /></div>
              <h4>Licence Pro Réseaux et Télécommunications</h4>
              <div className="formation-school">INSA Hauts-de-France | 2025-2026</div>
            </div>

            <div className="formation-card">
              <div className="formation-icon"><GraduationCap size={32} /></div>
              <h4>D.T.S - Systèmes, Réseaux et Sécurité</h4>
              <div className="formation-school">ISTA Khénifra, Maroc | 2023-2025</div>
            </div>

            <div className="formation-card">
              <div className="formation-icon"><GraduationCap size={32} /></div>
              <h4>Année préparatoire – Sciences Exactes</h4>
              <div className="formation-school">Université Joseph Ki-Zerbo, Ouagadougou | 2022-2023</div>
            </div>

            <div className="formation-card">
              <div className="formation-icon"><GraduationCap size={32} /></div>
              <h4>Baccalauréat Scientifique</h4>
              <div className="formation-school">Lycée Municipal de Yagma, Ouagadougou | 2021-2022</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="container-custom">
          <div className="contact-section">
            <h2 style={{ marginTop: 0, marginBottom: '2rem' }}>
              <Mail size={40} />
              Contact
            </h2>

            <div className="contact-grid">
              <div>
                <div className="contact-item">
                  <div className="contact-icon"><Phone size={20} /></div>
                  <span>+33 6 88 71 19 42</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Mail size={20} /></div>
                  <span>gabinkebre7957@gmail.com</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><MapPin size={20} /></div>
                  <span>Valenciennes, 59300</span>
                </div>

                <div className="contact-item">
                  <div className="contact-icon"><Globe size={20} /></div>
                  <span>Mobilité : Toute la France</span>
                </div>

                <div className="social-links">
                  <a href="https://www.linkedin.com/in/gabin-kebre-0833642a3/" target="_blank" rel="noopener" className="social-link">
                    <Linkedin size={20} />
                  </a>
                  <a href="https://github.com/GabinKEBRE" target="_blank" rel="noopener" className="social-link">
                    <Github size={20} />
                  </a>
                </div>
              </div>

              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

// Formulaire de contact
function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')

    const formData = new FormData(e.currentTarget)
    
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_URL!, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })

      if (response.ok) {
        setStatus('success')
        e.currentTarget.reset()
        setTimeout(() => setStatus('idle'), 3000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="name"
        placeholder="Nom complet" 
        className="form-input" 
        required 
        disabled={status === 'sending'}
      />
      <input 
        type="email" 
        name="email"
        placeholder="Email" 
        className="form-input" 
        required 
        disabled={status === 'sending'}
      />
      <textarea 
        name="message"
        placeholder="Votre message" 
        rows={4} 
        className="form-input"
        required 
        disabled={status === 'sending'}
      />
      <button 
        type="submit" 
        className="btn-submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message →'}
      </button>

      {status === 'success' && (
        <div className="form-status success">Message envoyé avec succès !</div>
      )}
      {status === 'error' && (
        <div className="form-status error">Erreur lors de l'envoi.</div>
      )}
    </form>
  )
}
