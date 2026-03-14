"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  // Ne pas afficher la navbar sur la page de login admin
  if (pathname === '/admin/login') return null

  return (
    <div className="navbar-custom">
      <div className="nav-links-custom">
        <a href="/#accueil">Accueil</a>
        <a href="/#competences">Compétences</a>
        <a href="/#experiences">Expériences</a>
        <a href="/#formations">Formations</a>
        <Link href="/projets" className="projets-btn">PROJETS</Link>
      </div>
    </div>
  )
}
