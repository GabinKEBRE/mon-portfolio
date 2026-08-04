"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Shield, Network, Cloud, Server, Code, Briefcase, GraduationCap,
  Mail, Phone, MapPin, Download, Globe, Cpu,
  Github, Linkedin, Terminal, Star, Award, ArrowRight,
  ChevronRight, ExternalLink
} from "lucide-react"

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const skills = [
  {
    icon: <Shield size={36} />, title: "Cybersécurité",
    tags: ["Kali Linux", "OWASP", "Nmap", "Metasploit", "Ncrack", "Kerberoasting", "OSINT", "Setoolkit"]
  },
  {
    icon: <Network size={36} />, title: "Réseaux & Infra",
    tags: ["VLAN", "VPN IPsec", "VoIP", "Switches", "Routeurs", "IDS/IPS", "Nagios", "Centreon"]
  },
  {
    icon: <Server size={36} />, title: "Windows Server",
    tags: ["AD DS", "GPO", "WDS", "DFS", "DNS", "DHCP"]
  },
  {
    icon: <Terminal size={36} />, title: "Linux",
    tags: ["DNS", "DHCP", "RAID", "NFS", "SAMBA", "HTTPS", "SMTP", "Bash"]
  },
  {
    icon: <Cloud size={36} />, title: "Cloud & Virt.",
    tags: ["ProxmoxVE", "VMware ESXi", "Azure", "AWS EC2", "GCP", "Docker", "Terraform", "Ansible"]
  },
  {
    icon: <Code size={36} />, title: "Développement",
    tags: ["Python", "JavaScript", "Node.js", "React", "Next.js", "SQL", "Java", "C"]
  },
  {
    icon: <Cpu size={36} />, title: "SDN & IoT",
    tags: ["OpenFlow", "OpenDaylight", "VXLAN", "LoRa", "Arduino", "ESP32", "KNX"]
  },
  {
    icon: <Star size={36} />, title: "Soft Skills",
    tags: ["Gestion de projet", "Scrum / Agile", "Veille techno", "Esprit analytique", "Prise de parole", "Français", "Anglais"]
  },
]

const experiences = [
  {
    role: "Technicien Déploiement Réseau & Sécurité",
    company: "N+ONE Datacenters",
    period: "Avril 2026 – Présent · 2 mois",
    location: "Remote",
    bullets: [
      "Installation ALB avec NSX",
      "Gestion de VMware Cloud Director",
      "Mise en œuvre de la conformité avec Unimus",
      "Automatisation de déploiement réseau",
    ],
    current: true,
  },
  {
    role: "Administrateur Système & Virtualisation",
    company: "Besttic · Valenciennes",
    period: "Avril 2026 – Présent · Stage",
    location: "Valenciennes",
    bullets: [
      "Déploiement d'infrastructure virtualisée sous ProxmoxVE (nœuds, stockage, réseaux virtuels)",
      "Automatisation des workflows via Terraform et Ansible",
      "Renforcement sécurité : pare-feu et durcissement système",
      "Mise en place d'un VPN sécurisé pour communications inter-nœuds IoT",
    ],
  },
  {
    role: "Pentester",
    company: "Dataprotect · Casablanca",
    period: "Juillet 2025 – Septembre 2025 · Stage",
    location: "Casablanca",
    bullets: [
      "Reconnaissance & collecte d'informations (OSINT)",
      "Analyse de vulnérabilités applicatives et réseau",
      "Tests d'intrusion réseau interne/externe et Active Directory",
      "Automatisation de scripts d'audit",
    ],
  },
  {
    role: "Technicien Réseau & Helpdesk",
    company: "CUH · Khénifra",
    period: "Mars 2025 – Avril 2025 · CDD",
    location: "Khénifra, Maroc",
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
    period: "Juillet 2024 – Septembre 2024 · Stage",
    location: "Béni Mellal, Maroc",
    bullets: [
      "Installation et configuration de postes de travail",
      "Participation à la gestion du réseau local",
    ],
  },
]

const formations = [
  { degree: "Master Réseaux & Télécommunications spécialité Cyberdéfense", school: "INSA Hauts-de-France", period: "2026 – 2028", icon: "🛡️", featured: true },
  { degree: "Licence Pro Réseaux & Télécommunications", school: "INSA Hauts-de-France", period: "2025 – 2026", icon: "🎓" },
  { degree: "Diplome de Technicien Spécialisé Systèmes, Réseaux & Sécurité Informatique", school: "ISTA Khénifra, Maroc", period: "2023 – 2025", icon: "💻" },
  { degree: "Année préparatoire – Sciences Exactes", school: "Université Joseph Ki-Zerbo, Ouagadougou", period: "2022 – 2023", icon: "🔬" },
  { degree: "Baccalauréat Scientifique", school: "Lycée Municipal de Yagma, Ouagadougou", period: "2021 – 2022", icon: "📜" },
]

const devProjects = [
  {
    name: "CVGenius",
    tag: "IA · SaaS",
    desc: "Plateforme de génération de CV intelligente propulsée par IA. Interface intuitive, personnalisation avancée et export PDF haute qualité.",
    stack: ["Next.js", "Node.js", "OpenRouter AI", "Stripe", "PostgreSQL"],
    accent: "#F97316",
    link: "https://cv.gabinkebre.info",
  },
  {
    name: "ProjetFranceSuccès",
    tag: "Web · Social",
    desc: "Plateforme d'accompagnement pour étudiants étrangers en France. Auth multi-rôles, RDV, paiements Stripe, chat temps réel et visioconférence Jitsi.",
    stack: ["React", "Node.js", "Socket.IO", "Jitsi", "Docker", "Nginx"],
    accent: "#F97316",
    link: "https://edusupport.gabinkebre.info",
  },
]

const certs = [
  { title: "IA & Innovation", sub: "Initiation à l'intelligence artificielle · AEEBM 2024" },
  { title: "Innovation Entrepreneuriale", sub: "Programme OFPPT Maroc · 2025" },
  { title: "Prise de parole", sub: "Art oratoire & communication" },
  { title: "Gestion de projet", sub: "Scrum, Agile, Business Plans" },
]

/* ─────────────────────────────────────────────
   COMPOSANTS
───────────────────────────────────────────── */

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.72rem",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "#F97316",
      display: "flex",
      alignItems: "center",
      gap: "0.6rem",
      marginBottom: "0.75rem",
    }}>
      <span style={{ width: 32, height: 1, background: "#F97316", display: "inline-block" }} />
      {children}
    </div>
  )
}

/* ─────────────────────────────────────────────
   PAGE PRINCIPALE
───────────────────────────────────────────── */
export default function Home() {
  return (
    <main style={{ position: "relative", zIndex: 1 }}>

      {/* ══════════════ HERO ══════════════ */}
      <section id="accueil" className="hero-custom">
        <div className="container-custom">
          <div style={{ display: "flex", alignItems: "center", gap: "4rem", flexWrap: "wrap" }}>

            {/* Texte */}
            <div style={{ flex: 1, minWidth: 280 }}>
              <span className="hero-badge">✦ Alternance · Septembre 2026</span>

              <div className="hero-content">
                <h1>
                  GABIN <br />
                  <span className="hero-highlight">KEBRE</span>
                </h1>

                <p style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.85rem",
                  color: "#F97316",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "1.25rem 0 0.5rem",
                  opacity: 0.9,
                }}>
                  Cybersécurité · Réseaux · Infra Cloud
                </p>

                <p className="hero-desc">
                  Étudiant en spécialisation en Master Cybersécurité , je conçois et sécurise
                  des infrastructures réseau, déploie des environnements virtualisés et développe
                  des plateformes web full-stack en production.
                </p>

                <div className="cta-group">
                  <Link href="/projets" className="btn-primary">
                    Mes projets <ArrowRight size={16} />
                  </Link>
                  <a href="#contact" className="btn-outline">
                    Me contacter
                  </a>
                </div>

                <a
                  href="https://drive.google.com/uc?export=download&id=18YYX6HnWurWzzCyw18tk2IUyd7zhpcv4"
                  download
                  className="cv-download"
                >
                  <Download size={15} />
                  Télécharger mon CV
                </a>
              </div>

              {/* Stats */}
              <div style={{
                display: "flex",
                gap: "2.5rem",
                marginTop: "3rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(255,255,255,0.07)",
                flexWrap: "wrap",
              }}>
                {[
                  { num: "5+", label: "Expériences pro" },
                  { num: "Master", label: "Cyberdéfense" },
                  { num: "2", label: "Plateformes créées" },
                  { num: "Full", label: "Stack & Infra" },
                ].map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "inherit", fontSize: "1.75rem", fontWeight: 800, color: "#F97316", lineHeight: 1, letterSpacing: "-0.03em" }}>{s.num}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#4b6280", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.3rem" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo */}
            <div className="image-frame">
              <div className="frame-1" />
              <div className="frame-2" />
              <div className="image-container">
                <Image
                  src="/images/photo-gabin.jpg"
                  alt="Gabin Kébré"
                  width={350} height={350}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ À PROPOS ══════════════ */}
      <section id="apropos" style={{ padding: "6rem 0" }}>
        <div className="container-custom">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

            <div>
              <SectionTag>À propos</SectionTag>
              <h2 style={{ marginBottom: "1.5rem" }}>
                <Shield size={36} />
                Passionné par<br />la sécurité des systèmes
              </h2>
              <p style={{ color: "#94a3b8", marginBottom: "1.2rem", fontWeight: 300, lineHeight: 1.75, fontSize: "1rem" }}>
                Basé à <strong style={{ color: "#F97316", fontWeight: 600 }}>Valenciennes</strong>, je combine une solide formation réseau
                (Licence Pro INSA) avec une spécialisation en{" "}
                <strong style={{ color: "#F97316", fontWeight: 600 }}>cybersécurité offensive et défensive</strong>.
              </p>
              <p style={{ color: "#94a3b8", marginBottom: "1.2rem", fontWeight: 300, lineHeight: 1.75, fontSize: "1rem" }}>
                Expériences variées : pentest, administration système/réseau, virtualisation ProxmoxVE,
                et développement de plateformes web full-stack déployées en production.
              </p>
              <p style={{ color: "#94a3b8", fontWeight: 300, lineHeight: 1.75, fontSize: "1rem" }}>
                Je recherche une <strong style={{ color: "#F97316", fontWeight: 600 }}>alternance dès septembre 2026</strong> dans
                le cadre de mon Master en Cybersécurité .
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "2rem" }}>
                {["Pentest", "Blue Team", "ProxmoxVE", "Terraform", "Ansible", "Linux", "Docker", "IoT / LoRa", "Full Stack"].map(b => (
                  <span key={b} className="skill-tag" style={{ borderRadius: "100px" }}>{b}</span>
                ))}
              </div>
            </div>

            {/* Card certif + infos */}
            <div style={{
              background: "#132B44",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "1.5rem",
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #F97316, transparent)" }} />

              {[
                { icon: "🛡️", title: "Master Cyberdéfense", sub: "INSA Hauts-de-France · 2026–2028" },
                { icon: "🔐", title: "Pentesting & Audit SI", sub: "Dataprotect, Casablanca · 2025" },
                { icon: "⚙️", title: "Virtualisation ProxmoxVE", sub: "Besttic / N+ONE Datacenters · 2026" },
                { icon: "🤖", title: "Intelligence Artificielle", sub: "AEEBM · 2024" },
                { icon: "💡", title: "Innovation Entrepreneuriale", sub: "OFPPT Maroc · 2025" },
                { icon: "🌐", title: "Self-hosted & VPS", sub: "gabinkebre.info · En production" },
              ].map((c, i, arr) => (
                <div key={c.title} style={{
                  display: "flex", alignItems: "flex-start", gap: "1rem",
                  padding: "0.9rem 0",
                  borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "0.5rem",
                    background: "rgba(249,115,22,0.08)",
                    border: "1px solid rgba(249,115,22,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1rem", flexShrink: 0,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "#f1f5f9", lineHeight: 1.3 }}>{c.title}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#4b6280", marginTop: "0.2rem" }}>{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ COMPÉTENCES ══════════════ */}
      <section id="competences">
        <div className="container-custom">
          <SectionTag>Compétences</SectionTag>
          <h2><Shield size={36} />Stack technique</h2>
          <div className="skills-grid">
            {skills.map(s => (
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

      {/* ══════════════ CERTIFICATIONS ══════════════ */}
      <section id="certifications">
        <div className="container-custom">
          <SectionTag>Atouts</SectionTag>
          <h2><Award size={36} />Certifications & Soft Skills</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }}>
            {certs.map(c => (
              <div key={c.title} className="skill-card">
                <Star className="skill-icon" size={28} />
                <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{c.title}</h3>
                <p style={{ color: "#94a3b8", fontSize: "0.82rem", fontWeight: 300, lineHeight: 1.55 }}>{c.sub}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <span className="skill-tag" style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem", borderRadius: "100px" }}>🇫🇷 Français — Courant</span>
            <span className="skill-tag" style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem", borderRadius: "100px" }}>🇬🇧 Anglais — Technique (intermédiaire)</span>
          </div>
        </div>
      </section>

      {/* ══════════════ EXPÉRIENCES ══════════════ */}
      <section id="experiences">
        <div className="container-custom">
          <SectionTag>Parcours pro</SectionTag>
          <h2><Briefcase size={36} />Expériences Professionnelles</h2>

          {/* Timeline */}
          <div style={{ position: "relative", paddingLeft: "2rem" }}>
            {/* Ligne verticale */}
            <div style={{
              position: "absolute", left: 0, top: 0, bottom: 0,
              width: 1,
              background: "linear-gradient(to bottom, #F97316, rgba(249,115,22,0.1))",
            }} />

            {experiences.map((exp, i) => (
              <div key={exp.role + exp.company} style={{ position: "relative", marginBottom: "2rem" }}>
                {/* Dot */}
                <div style={{
                  position: "absolute", left: "-2.3rem", top: "1.5rem",
                  width: exp.current ? 10 : 8,
                  height: exp.current ? 10 : 8,
                  borderRadius: "50%",
                  background: "#F97316",
                  boxShadow: exp.current ? "0 0 0 4px rgba(249,115,22,0.2)" : "none",
                }} />

                <div className="exp-card" style={{ marginBottom: 0 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.02em", color: "#f1f5f9", marginBottom: 0 }}>{exp.role}</h3>
                    <span className="exp-date">{exp.period}</span>
                  </div>
                  <div className="exp-company">
                    <ChevronRight size={14} />
                    {exp.company}
                    {exp.current && (
                      <span style={{
                        marginLeft: "0.5rem",
                        fontSize: "0.65rem",
                        padding: "0.15rem 0.55rem",
                        background: "rgba(34,197,94,0.1)",
                        border: "1px solid rgba(34,197,94,0.25)",
                        borderRadius: "100px",
                        color: "#4ade80",
                        fontFamily: "'JetBrains Mono', monospace",
                        letterSpacing: "0.06em",
                      }}>● EN POSTE</span>
                    )}
                  </div>
                  <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                    {exp.bullets.map(b => (
                      <li key={b} className="exp-desc" style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", padding: "0.2rem 0" }}>
                        <span style={{ color: "#F97316", fontFamily: "monospace", marginTop: "-1px", flexShrink: 0 }}>›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ PROJETS DEV (résumé) ══════════════ */}
      <section id="projets-dev" style={{ padding: "6rem 0" }}>
        <div className="container-custom">
          <SectionTag>Développement</SectionTag>
          <h2><Code size={36} />Plateformes créées</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "2.5rem" }}>
            {devProjects.map(p => (
              <div key={p.name} style={{
                background: "#132B44",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "1.5rem",
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(249,115,22,0.4)"
                  ;(e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)"
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)"
                  ;(e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = "none"
                }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #F97316, transparent)" }} />

                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#F97316", marginBottom: "0.5rem" }}>
                  {p.tag}
                </div>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", color: "#f1f5f9", marginBottom: "0.75rem" }}>{p.name}</div>
                <p style={{ color: "#94a3b8", fontSize: "0.9rem", fontWeight: 300, lineHeight: 1.65, marginBottom: "1.25rem" }}>{p.desc}</p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
                  {p.stack.map(t => (
                    <span key={t} style={{
                      fontFamily: "'JetBrains Mono', monospace", fontSize: "0.67rem",
                      padding: "0.25em 0.65em",
                      background: "rgba(249,115,22,0.08)",
                      border: "1px solid rgba(249,115,22,0.2)",
                      borderRadius: 4, color: "#fb923c",
                    }}>{t}</span>
                  ))}
                </div>

                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem",
                    color: "#F97316", textDecoration: "none",
                    display: "inline-flex", alignItems: "center", gap: "0.4em",
                  }}>
                    Voir le projet <ExternalLink size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/projets" className="btn-primary" style={{ display: "inline-flex" }}>
              Voir tous mes projets <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ FORMATIONS ══════════════ */}
      <section id="formations">
        <div className="container-custom">
          <SectionTag>Formation</SectionTag>
          <h2><GraduationCap size={36} />Parcours académique</h2>

          <div className="formations-grid">
            {formations.map(f => (
              <div key={f.degree} className="formation-card" style={f.featured ? { gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "auto 1fr", gap: "1.25rem", alignItems: "center" } : {}}>
                <div className="formation-icon" style={{ fontSize: "1.5rem", marginBottom: f.featured ? 0 : undefined }}>{f.icon}</div>
                <div>
                  {f.featured && (
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem",
                      color: "#4ade80", letterSpacing: "0.12em", textTransform: "uppercase",
                      background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)",
                      padding: "0.2rem 0.65rem", borderRadius: "100px",
                      display: "inline-block", marginBottom: "0.5rem",
                    }}>En alternance</span>
                  )}
                  <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.35rem", color: "#f1f5f9", letterSpacing: "-0.01em" }}>{f.degree}</h4>
                  <div className="formation-school">{f.school}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#4b6280" }}>{f.period}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════ */}
      <section id="contact">
        <div className="container-custom">
          <div className="contact-section">
            {/* Disponibilité */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: "0.5rem", marginBottom: "1.5rem",
              fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem",
              color: "#F97316", letterSpacing: "0.12em", textTransform: "uppercase",
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: "50%", background: "#F97316",
                animation: "pulse-dot 2s infinite",
              }} />
              Disponible · Alternance Septembre 2026
            </div>

            <h2 style={{ marginTop: 0, marginBottom: "2rem", justifyContent: "center" }}>
              <Mail size={36} />
              Contact
            </h2>

            <div className="contact-grid">
              <div>
                <div className="contact-item">
                  <div className="contact-icon"><Phone size={18} /></div>
                  <span>+33 6 88 71 19 42</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Mail size={18} /></div>
                  <span>gabinkebre7967@gmail.com</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><MapPin size={18} /></div>
                  <span>Valenciennes, 59300</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><Globe size={18} /></div>
                  <span>Mobilité : Toute la France</span>
                </div>
                <div className="social-links">
                  <a href="https://www.linkedin.com/in/gabinkebre-0833642a3/" target="_blank" rel="noopener" className="social-link">
                    <Linkedin size={18} />
                  </a>
                  <a href="https://github.com/GabinKEBRE" target="_blank" rel="noopener" className="social-link">
                    <Github size={18} />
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

      <style jsx>{`
        @keyframes pulse-dot {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0.5); }
          50% { box-shadow: 0 0 0 6px rgba(249,115,22,0); }
        }
        @media (max-width: 900px) {
          #apropos > div > div { grid-template-columns: 1fr !important; }
          #projets-dev > div > div:first-of-type { grid-template-columns: 1fr !important; }
          #certifications > div > div:nth-child(3) { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 640px) {
          #certifications > div > div:nth-child(3) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}

/* ─────────────────────────────────────────────
   FORMULAIRE CONTACT
───────────────────────────────────────────── */
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")

    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch("https://formspree.io/f/xdkzvgag", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setStatus("success")
        ;(e.target as HTMLFormElement).reset()
        setTimeout(() => setStatus("idle"), 3000)
      } else {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 3000)
      }
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 3000)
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
        disabled={status === "sending"}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="form-input"
        required
        disabled={status === "sending"}
      />

      <textarea
        name="message"
        placeholder="Votre message"
        rows={4}
        className="form-input"
        required
        disabled={status === "sending"}
      />

      <button type="submit" className="btn-submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message →"}
      </button>

      {status === "success" && (
        <div className="form-status success">Message envoyé avec succès !</div>
      )}

      {status === "error" && (
        <div className="form-status error">Erreur lors de l'envoi.</div>
      )}
    </form>
  )
}

