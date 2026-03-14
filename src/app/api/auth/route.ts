import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()
    const cookieStore = await cookies()

    // Vérifier si c'est le premier démarrage (pas d'admin en BDD)
    const adminCount = await prisma.admin.count()
    
    if (adminCount === 0) {
      // Premier démarrage : utiliser les variables d'env
      if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        // Créer l'admin en BDD pour les prochaines fois
        const hashedPassword = await bcrypt.hash(password, 10)
        await prisma.admin.create({
          data: {
            username,
            password: hashedPassword
          }
        })
        
        cookieStore.set('admin_token', 'authenticated', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 60 * 60 * 24 // 24h
        })
        
        return NextResponse.json({ success: true })
      }
    } else {
      // Admin existe en BDD
      const admin = await prisma.admin.findUnique({
        where: { username }
      })

      if (admin && await bcrypt.compare(password, admin.password)) {
        cookieStore.set('admin_token', 'authenticated', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 60 * 60 * 24 // 24h
        })
        
        return NextResponse.json({ success: true })
      }
    }

    return NextResponse.json(
      { error: 'Identifiants incorrects' },
      { status: 401 }
    )
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
