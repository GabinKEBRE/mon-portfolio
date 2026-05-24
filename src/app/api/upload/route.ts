import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll('files') as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "Aucun fichier reçu" }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const savedFiles: string[] = [];

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Récupérer l'extension proprement
      const ext = path.extname(file.name).toLowerCase() || '.jpg';

      // Nettoyage complet du nom : accents, espaces, caractères spéciaux
      const baseName = path.basename(file.name, path.extname(file.name))
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')    // supprime les accents
        .replace(/[^a-zA-Z0-9_\-]/g, '-')  // remplace tout ce qui n'est pas alphanum
        .replace(/-+/g, '-')               // tirets multiples → un seul
        .replace(/^-|-$/g, '')             // supprime tirets en début/fin
        .toLowerCase()
        .substring(0, 80);                 // limite la longueur

      const safeName = `${Date.now()}-${baseName}${ext}`;
      const filePath = path.join(uploadDir, safeName);

      fs.writeFileSync(filePath, buffer);

      savedFiles.push(`/uploads/${safeName}`);
    }

    return NextResponse.json({
      message: "Upload réussi",
      files: savedFiles
    });

  } catch (error) {
    console.error("Erreur Upload:", error);
    return NextResponse.json({ error: "Erreur lors de l'upload" }, { status: 500 });
  }
}
