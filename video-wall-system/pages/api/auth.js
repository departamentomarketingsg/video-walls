// API de autenticación para las pantallas
export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { punto_id, password } = req.query;

  if (!punto_id || !password) {
    return res.status(400).json({
      success: false,
      message: 'Faltan parámetros'
    });
  }

  // Base de datos (puedes moverla a un archivo JSON después)
  const pantallas = [
    {
      punto_id: 'vertical',
      password: 'videov',
      nombre: 'TV Lobby Vertical',
      video_url: '/api/video?id=vertical',
      orientacion: 'vertical',
      version: '1.0',
      activo: 'SI'
    },
    {
      punto_id: 'horizontal3',
      password: 'videoh3',
      nombre: 'TV Piso 2',
      video_url: '/api/video?id=horizontal3',
      orientacion: 'horizontal',
      version: '1.1',
      activo: 'SI'
    },
    {
      punto_id: 'horizontal4',
      password: 'videoh4',
      nombre: 'TV Recepción',
      video_url: '/api/video?id=horizontal4',
      orientacion: 'horizontal',
      version: '1.2',
      activo: 'SI'
    }
  ];

  // Buscar pantalla
  const pantalla = pantallas.find(p => p.punto_id === punto_id);

  if (!pantalla) {
    return res.status(404).json({
      success: false,
      message: 'Punto ID no encontrado'
    });
  }

  if (pantalla.password !== password) {
    return res.status(401).json({
      success: false,
      message: 'Contraseña incorrecta'
    });
  }

  // Construir URL completa del video
  const baseUrl = `https://${req.headers.host}`;
  const config = {
    ...pantalla,
    video_url: `${baseUrl}${pantalla.video_url}`
  };

  return res.status(200).json({
    success: true,
    message: 'Autenticación exitosa',
    config: config,
    timestamp: new Date().toISOString()
  });
}
