import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

// On récupère les clés, mais on ne fait pas planter le build si elles manquent
const supabaseUrl = 'https://zxarxcykxdypbaevbfvc.supabase.co'
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

export async function POST(request: Request) {
  // On vérifie la clé seulement au moment de l'appel réel
  if (!supabaseKey) {
    return NextResponse.json({ error: 'Supabase key missing' }, { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseKey)
  
  try {
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    // ... reste du code identique ...

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'Aucun fichier reçu' }, { status: 400 })
    }

    const uploadedFiles = []

    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`

      const { data, error } = await supabase.storage
        .from('projets')
        .upload(fileName, buffer, {
          contentType: file.type,
          upsert: true
        })

      if (error) throw error

      // Récupération de l'URL publique
      const { data: { publicUrl } } = supabase.storage
        .from('projets')
        .getPublicUrl(fileName)

      uploadedFiles.push(publicUrl)
    }

    return NextResponse.json({ success: true, files: uploadedFiles })
  } catch (error) {
    console.error('Erreur Upload:', error)
    return NextResponse.json({ error: 'Erreur lors de l\'upload vers Supabase' }, { status: 500 })
  }
}
