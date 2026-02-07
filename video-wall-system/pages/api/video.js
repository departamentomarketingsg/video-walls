import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Falta el ID del video' });
  }

  // Ruta donde estarán los videos
  const videoPath = path.join(process.cwd(), 'public', 'videos', `${id}.mp4`);

  // Verificar si existe el video
  if (!fs.existsSync(videoPath)) {
    return res.status(404).json({ error: 'Video no encontrado' });
  }

  // Obtener información del archivo
  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  // Soporte para streaming (descarga por partes)
  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunksize = (end - start) + 1;
    const file = fs.createReadStream(videoPath, { start, end });

    const head = {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': 'video/mp4',
      'Cache-Control': 'public, max-age=31536000'
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    // Descarga completa
    const head = {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
      'Cache-Control': 'public, max-age=31536000',
      'Access-Control-Allow-Origin': '*'
    };

    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
}

// Configuración para permitir archivos grandes
export const config = {
  api: {
    responseLimit: false,
  },
};
