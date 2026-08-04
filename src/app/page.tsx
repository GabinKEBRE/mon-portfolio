"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Shield, Network, Cloud, Server, Code, Briefcase, GraduationCap,
  Mail, Phone, MapPin, Download, Globe, Cpu, Terminal, Star, Award,
  Github, Linkedin, ArrowRight, ChevronRight, ExternalLink, Send
} from "lucide-react"

/* ══════════════════════════════════════════════════════════
   DONNÉES
   ══════════════════════════════════════════════════════════ */

const STATS = [
  { num: "5+",     label: "Expériences pro" },
  { num: "Master", label: "Cybersécurité" },
  { num: "2",      label: "Plateformes créées" },
  { num: "Full",   label: "Stack & Infra" },
]

const SKILLS = [
  {
    icon: <Shield size={34} />, title: "Cybersécurité",
    tags: ["Kali Linux", "OWASP", "Nmap", "Metasploit", "Ncrack", "Kerberoasting", "OSINT", "Setoolkit"]
  },
  {
    icon: <Network size={34} />, title: "Réseaux & Infra",
    tags: ["VLAN", "VPN IPsec", "VoIP", "Routeurs", "Switches", "IDS/IPS", "Nagios", "Centreon"]
  },
  {
    icon: <Server size={34} />, title: "Windows Server",
    tags: ["AD DS", "GPO", "WDS", "DFS", "DNS", "DHCP"]
  },
  {
    icon: <Terminal size={34} />, title: "Administration Linux",
    tags: ["DNS", "DHCP", "RAID", "NFS", "SAMBA", "HTTPS", "SMTP", "Bash"]
  },
  {
    icon: <Cloud size={34} />, title: "Cloud & Virtualisation",
    tags: ["ProxmoxVE", "VMware ESXi", "NSX", "Azure", "AWS EC2", "GCP", "Docker", "Terraform"]
  },
  {
    icon: <Code size={34} />, title: "Développement",
    tags: ["Python", "JavaScript", "Node.js", "React", "Next.js", "SQL", "Java", "C"]
  },
  {
    icon: <Cpu size={34} />, title: "SDN & IoT",
    tags: ["OpenFlow", "OpenDaylight", "VXLAN", "LoRa", "Arduino", "ESP32", "KNX"]
  },
  {
    icon: <Star size={34} />, title: "Méthodes & Soft Skills",
    tags: ["Ansible", "Scrum / Agile", "Gestion de projet", "Veille techno", "Esprit analytique"]
  },
]

const EXPERIENCES = [
  {
    role: "Technicien Déploiement Réseau & Sécurité",
    company: "N+ONE Datacenters · Remote",
    period: "Avr. 2026 — Présent",
    live: true,
    bullets: [
      "Installation ALB avec NSX",
      "Gestion de VMware Cloud Director",
      "Mise en œuvre de la conformité avec Unimus",
      "Automatisation de déploiement réseau",
    ],
  },
  {
    role: "Administrateur Système & Virtualisation",
    company: "Besttic · Valenciennes",
    period: "Avr. — Aout. 2026",
    bullets: [
      "Déploiement d'une infrastructure virtualisée complète sous ProxmoxVE (nœuds, stockage, réseaux virtuels)",
      "Automatisation des workflows d'infrastructure via Terraform et Ansible",
      "Renforcement de la sécurité : configuration pare-feu et durcissement système",
      "Mise en place d'un VPN sécurisé pour les communications inter-nœuds IoT",
    ],
  },
  {
    role: "Pentester",
    company: "Dataprotect · Casablanca",
    period: "Juil. — Sept. 2025",
    bullets: [
      "Reconnaissance et collecte d'informations (OSINT)",
      "Analyse de vulnérabilités applicatives et réseau",
      "Tests d'intrusion réseau interne/externe et Active Directory",
      "Automatisation de scripts d'audit",
    ],
  },
  {
    role: "Technicien Réseau & Helpdesk",
    company: "Centre Universitaire Hospitalier · Khénifra",
    period: "Mars — Avr. 2025",
    bullets: [
      "Configuration de VLANs et segmentation réseau",
      "Déploiement et administration de serveurs DNS, DHCP, AD",
      "Supervision réseau avec Nagios et Centreon",
      "Gestion des incidents Wi-Fi, DHCP, DNS et routage",
    ],
  },
  {
    role: "Stagiaire Support Informatique",
    company: "CCIS · Béni Mellal-Khénifra",
    period: "Juil. — Sept. 2024",
    bullets: [
      "Installation et configuration de postes de travail",
      "Participation à la gestion du réseau local",
    ],
  },
]

const PLATFORMS = [
  {
    tag: "IA · SaaS",
    name: "CVGenius",
    text: "Plateforme de génération de CV propulsée par IA. Interface intuitive, personnalisation avancée et export PDF haute qualité. Fondateur et développeur principal.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "IA"],
    link: "https://yamsore.com",
  },
  {
    tag: "Web · Social",
    name: "ProjetFranceSuccès",
    text: "Plateforme d'accompagnement pour étudiants étrangers en France : authentification multi-rôles, prise de RDV, paiements Stripe, chat temps réel et visioconférence Jitsi.",
    stack: ["React", "Node.js", "Socket.IO", "MongoDB", "Jitsi", "Docker"],
    link: "https://edusupport.gabinkebre.info",
  },
]

const FORMATIONS = [
  { icon: "🛡️", degree: "Master Cybersécurité / Cyberdéfense", school: "En alternance", period: "2026 — 2028", featured: true },
  { icon: "🎓", degree: "Licence Pro Réseaux & Télécommunications", school: "INSA Hauts-de-France", period: "2025 — 2026" },
  { icon: "💻", degree: "Diplome de Technicien Spécialisé Systèmes, Réseaux & Sécurité Informatique", school: "ISTA Khénifra, Maroc", period: "2023 — 2025" },
  { icon: "🔬", degree: "Année préparatoire — Sciences Exactes", school: "Université Joseph Ki-Zerbo, Ouagadougou", period: "2022 — 2023" },
  { icon: "📜", degree: "Baccalauréat Scientifique", school: "Lycée Municipal de Yagma, Ouagadougou", period: "2021 — 2022" },
]

const CERTS = [
  { title: "IA & Innovation",             sub: "Initiation à l'intelligence artificielle · AEEBM 2024" },
  { title: "Innovation Entrepreneuriale", sub: "Programme OFPPT Maroc · 2025" },
  { title: "Communication",               sub: "Prise de parole en public & art oratoire" },
  { title: "Gestion de projet",           sub: "Scrum, Agile, rédaction de business plans" },
]

const HIGHLIGHTS = [
  { icon: "🛡️", title: "Master Cybersécurité",        sub: "En alternance · 2026–2028" },
  { icon: "🔐", title: "Pentesting & Audit SI",        sub: "Dataprotect, Casablanca · 2025" },
  { icon: "⚙️", title: "Virtualisation & NSX",         sub: "N+ONE Datacenters / Besttic · 2026" },
  { icon: "🌐", title: "Infrastructure self-hosted",   sub: "VPS · Docker · Mailcow · Nginx" },
  { icon: "💻", title: "Développement full-stack",     sub: "CVGenius · ProjetFranceSuccès" },
]

/* ══════════════════════════════════════════════════════════
   HOOK : reveal au scroll
   ══════════════════════════════════════════════════════════ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal")
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("in"))
      return
    }
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in")
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* Petit composant eyebrow */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow">{children}</div>
}

/* ══════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════ */
export default function Home() {
  useReveal()

  return (
    <main>

      {/* ─────────── HERO ─────────── */}
      <section id="accueil" className="hero-custom">
        <div className="container-custom">
          <div style={{ display: "flex", alignItems: "center", gap: "4rem", flexWrap: "wrap" }}>

            <div style={{ flex: 1, minWidth: 300 }}>
              <span className="hero-badge">Alternance · Septembre 2026</span>

              <div className="hero-content">
                <h1>
                  GABIN<br />
                  <span className="hero-highlight">KEBRE</span>
                </h1>

                <p className="hero-role">Cybersécurité · Réseaux · Infra Cloud</p>

                <p className="hero-desc">
                  Étudiant en spécialisation en Master Cybersécurité,
                  je conçois et sécurise des infrastructures réseau, déploie des
                  environnements virtualisés et développe des plateformes web full-stack en production.
                </p>

                <div className="cta-group">
                  <Link href="/projets" className="btn-primary">
                    Mes projets <ArrowRight size={17} />
                  </Link>
                  <a href="#contact" className="btn-outline">Me contacter</a>
                </div>

                <a
                  href="https://drive.google.com/uc?export=download&id=1oOs5BJpYnkIuVPSiscLwgQITtie0dfue"
                  className="cv-download"
                >
                  <Download size={15} /> Télécharger mon CV
                </a>
              </div>

              <div className="hero-stats">
                {STATS.map(s => (
                  <div key={s.label}>
                    <div className="stat-num">{s.num}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="image-frame">
              <div className="frame-1" />
              <div className="frame-2" />
              <div className="image-container">
                <Image
                  src="/images/photo-gabin.jpg"
                  alt="Gabin KEBRE"
                  width={350}
                  height={350}
                  priority
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────── À PROPOS ─────────── */}
      <section id="apropos">
        <div className="container-custom">
          <div className="about-wrap reveal">

            <div>
              <Eyebrow>À propos</Eyebrow>
              <h2 style={{ marginBottom: "1.6rem" }}>
                <Shield size={32} />
                Passionné par la sécurité des systèmes
              </h2>

              <p className="about-p">
                Basé à <b>Valenciennes</b>, je combine une solide formation réseau (Licence Pro INSA)
                avec une spécialisation en <b>cybersécurité offensive et défensive</b>.
              </p>
              <p className="about-p">
                Expériences variées : pentest, administration système/réseau, virtualisation ProxmoxVE,
                et développement de plateformes web full-stack déployées en production.
              </p>
              <p className="about-p">
                Je recherche une <b>alternance dès septembre 2026</b> dans le cadre de mon Master en
                Cybersécurité — rythme 1 semaine de formation / 3 semaines en entreprise, mobilité France entière.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "2rem" }}>
                {["Pentest", "Blue Team", "ProxmoxVE", "VMware NSX", "Terraform", "Ansible", "Docker", "Active Directory", "Full Stack"]
                  .map(b => <span key={b} className="skill-tag">{b}</span>)}
              </div>
            </div>

            <div className="glass-card accent" style={{ padding: "1.9rem" }}>
              {HIGHLIGHTS.map((h, i) => (
                <div key={h.title} className="hl-row" style={{ borderBottom: i < HIGHLIGHTS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                  <div className="hl-icon">{h.icon}</div>
                  <div>
                    <div className="hl-title">{h.title}</div>
                    <div className="hl-sub">{h.sub}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─────────── COMPÉTENCES ─────────── */}
      <section id="competences">
        <div className="container-custom">
          <div className="reveal">
            <Eyebrow>Compétences</Eyebrow>
            <h2><Shield size={32} />Stack technique</h2>
          </div>

          <div className="skills-grid reveal">
            {SKILLS.map(s => (
              <div key={s.title} className="skill-card">
                <div className="skill-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <div className="skill-tags">
                  {s.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── EXPÉRIENCES ─────────── */}
      <section id="experiences">
        <div className="container-custom">
          <div className="reveal">
            <Eyebrow>Parcours pro</Eyebrow>
            <h2><Briefcase size={32} />Expériences Professionnelles</h2>
          </div>

          <div className="timeline reveal">
            {EXPERIENCES.map(exp => (
              <div key={exp.role + exp.company} className="timeline-item">
                <span className={`timeline-dot${exp.live ? " live" : ""}`} />
                <div className="exp-card">
                  <div className="exp-head">
                    <h3>{exp.role}</h3>
                    <span className="exp-date">{exp.period}</span>
                  </div>
                  <div className="exp-company">
                    <ChevronRight size={14} />
                    {exp.company}
                    {exp.live && <span className="badge-live">EN POSTE</span>}
                  </div>
                  <ul className="exp-list">
                    {exp.bullets.map(b => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── PLATEFORMES ─────────── */}
      <section id="plateformes">
        <div className="container-custom">
          <div className="reveal">
            <Eyebrow>Développement</Eyebrow>
            <h2><Code size={32} />Plateformes créées</h2>
          </div>

          <div className="platforms-grid reveal">
            {PLATFORMS.map(p => (
              <div key={p.name} className="glass-card">
                <div className="proj-eyebrow">{p.tag}</div>
                <div className="proj-name">{p.name}</div>
                <p className="proj-text">{p.text}</p>
                <div className="stack-row">
                  {p.stack.map(t => <span key={t} className="stack-chip">{t}</span>)}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="proj-link">
                    Voir le projet <ExternalLink size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }} className="reveal">
            <Link href="/projets" className="btn-primary">
              Voir tous mes projets <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────── CERTIFICATIONS ─────────── */}
      <section id="certifications">
        <div className="container-custom">
          <div className="reveal">
            <Eyebrow>Atouts</Eyebrow>
            <h2><Award size={32} />Certifications &amp; Soft Skills</h2>
          </div>

          <div className="certs-grid reveal">
            {CERTS.map(c => (
              <div key={c.title} className="skill-card">
                <Star className="skill-icon" size={26} />
                <h3 style={{ fontSize: "0.98rem", marginBottom: "0.5rem" }}>{c.title}</h3>
                <p className="formation-desc">{c.sub}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.7rem", flexWrap: "wrap" }} className="reveal">
            <span className="skill-tag" style={{ fontSize: "0.82rem", padding: "0.45rem 1.1rem" }}>🇫🇷 Français — Courant</span>
            <span className="skill-tag" style={{ fontSize: "0.82rem", padding: "0.45rem 1.1rem" }}>🇬🇧 Anglais — Technique (intermédiaire)</span>
          </div>
        </div>
      </section>

      {/* ─────────── FORMATIONS ─────────── */}
      <section id="formations">
        <div className="container-custom">
          <div className="reveal">
            <Eyebrow>Formation</Eyebrow>
            <h2><GraduationCap size={32} />Parcours académique</h2>
          </div>

          <div className="formations-grid reveal">
            {FORMATIONS.map(f => (
              <div
                key={f.degree}
                className="formation-card"
                style={f.featured ? { gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: "1.4rem" } : undefined}
              >
                <div className="formation-icon" style={f.featured ? { marginBottom: 0 } : undefined}>{f.icon}</div>
                <div>
                  {f.featured && <span className="badge-live" style={{ display: "inline-block", marginBottom: "0.5rem" }}>ALTERNANCE RECHERCHÉE</span>}
                  <h4>{f.degree}</h4>
                  <div className="formation-school">{f.school}</div>
                  <div className="formation-period">{f.period}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── CONTACT ─────────── */}
      <section id="contact">
        <div className="container-custom">
          <div className="contact-section reveal">
            <div className="contact-live">Disponible · Alternance Septembre 2026</div>

            <h2 style={{ justifyContent: "center", marginBottom: "2.5rem" }}>
              <Mail size={32} />Contact
            </h2>

            <div className="contact-grid">
              <div>
                <div className="contact-item">
                  <div className="contact-icon"><Phone size={18} /></div>
                  <a href="tel:+33688711942">+33 6 88 71 19 42</a>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Mail size={18} /></div>
                  <a href="mailto:gabinkebre7967@gmail.com">gabinkebre7957@gmail.com</a>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><MapPin size={18} /></div>
                  <span>Valenciennes, 59300</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Globe size={18} /></div>
                  <span>Mobilité : France entière</span>
                </div>

                <div className="social-links">
                  <a href="https://www.linkedin.com/in/gabin-kebre-0833642a3/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                    <Linkedin size={18} />
                  </a>
                  <a href="https://github.com/GabinKEBRE" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                    <Github size={18} />
                  </a>
                  <a href="https://www.gabinkebre.info" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Portfolio">
                    <Globe size={18} />
                  </a>
                </div>
              </div>

              <div><ContactForm /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Styles locaux (grilles spécifiques à cette page) */}
      <style jsx>{`
        .about-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about-p {
          color: var(--text-2);
          margin-bottom: 1.15rem;
          font-weight: 300;
          line-height: 1.78;
          font-size: 1rem;
        }
        .about-p :global(b) { color: var(--orange); font-weight: 600; }

        .hl-row {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 0.9rem 0;
        }
        .hl-icon {
          width: 38px; height: 38px;
          border-radius: 0.55rem;
          background: var(--orange-soft);
          border: 1px solid rgba(249,115,22,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
        }
        .hl-title { font-size: 0.9rem; font-weight: 600; color: var(--text); line-height: 1.35; }
        .hl-sub {
          font-family: var(--mono);
          font-size: 0.68rem;
          color: var(--text-4);
          margin-top: 0.22rem;
        }

        .platforms-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.4rem;
        }

        .certs-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.15rem;
        }

        @media (max-width: 1024px) {
          .certs-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 900px) {
          .about-wrap { grid-template-columns: 1fr; gap: 2.5rem; }
          .platforms-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .certs-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  )
}

/* ══════════════════════════════════════════════════════════
   FORMULAIRE DE CONTACT
   ══════════════════════════════════════════════════════════ */
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")

    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_URL!, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setStatus("success")
        formRef.current?.reset()
        setTimeout(() => setStatus("idle"), 4000)
      } else {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 4000)
      }
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <input
        type="text" name="name" placeholder="Nom complet"
        className="form-input" required disabled={status === "sending"}
      />
      <input
        type="email" name="email" placeholder="Email"
        className="form-input" required disabled={status === "sending"}
      />
      <textarea
        name="message" placeholder="Votre message" rows={4}
        className="form-input" required disabled={status === "sending"}
      />
      <button type="submit" className="btn-submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : <>Envoyer le message <Send size={16} /></>}
      </button>

      {status === "success" && <div className="form-status success">Message envoyé avec succès !</div>}
      {status === "error"   && <div className="form-status error">Erreur lors de l&apos;envoi. Réessayez.</div>}
    </form>
  )
}
