import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Début du seed...')
  
  try {
    // Test de connexion
    await prisma.$connect()
    console.log('✅ Connexion Prisma établie')

    // Admin
    const adminCount = await prisma.admin.count()
    console.log(`📊 ${adminCount} admin(s) trouvé(s)`)
    
    if (adminCount === 0) {
      console.log('👤 Création de l\'admin par défaut...')
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'changeme123', 10)
      
      await prisma.admin.create({
        data: {
          username: process.env.ADMIN_USERNAME || 'admin',
          password: hashedPassword
        }
      })
      console.log('✅ Admin créé')
    }

    // Projets
    const projectCount = await prisma.project.count()
    console.log(`📊 ${projectCount} projet(s) trouvé(s)`)
    
    if (projectCount === 0) {
      console.log('📦 Création des projets de démonstration...')
      
      await prisma.project.createMany({
        data: [
          {
            title: 'Audit de sécurité DATAPROTECT',
            description: 'Pentesting interne, rapports techniques, audit de sécurité',
            techStack: 'Python, Bash, Metasploit, Nessus',
          },
          {
            title: 'Maintenance réseau CUH Khénifra',
            description: 'Maintenance réseau et support technique',
            techStack: 'Cisco, VLAN, DHCP, DNS',
          },
          {
            title: 'Support informatique - Chambre de Commerce',
            description: 'Installation et configuration de postes de travail',
            techStack: 'Windows, Linux, Réseau',
          }
        ]
      })
      console.log('✅ Projets créés')
    }
    
    console.log('🎉 Seed terminé avec succès !')
  } catch (error) {
    console.error('❌ Erreur:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
  .catch((e) => {
    console.error('❌ Erreur fatale:', e)
    process.exit(1)
  })
