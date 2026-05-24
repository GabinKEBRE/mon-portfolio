import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gabin Kebre - Portfolio Cybersécurité',
  description: 'Expert en cybersécurité et infrastructures, étudiant en MBA à la recherche d\'une alternance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Navbar />
        {children}
        <footer className="text-center py-8 text-gray-500 text-sm border-t border-white/5">
          © 2026 Gabin Kebre • Tous droits réservés • MBA Expert en Cybersécurité • Alternance Septembre 2026
        </footer>
      </body>
    </html>
  )
}
