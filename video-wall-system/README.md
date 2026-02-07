# 🎬 Video Wall System - Sistema Completo

Sistema de gestión de pantallas digitales con videos, **100% gratuito** usando Vercel.

## ✨ Características

- ✅ Panel web de administración
- ✅ API para autenticación de pantallas
- ✅ Hosting de videos ilimitado
- ✅ Actualizaciones en tiempo real
- ✅ Sin costos (hosting gratuito en Vercel)
- ✅ Videos en máxima calidad
- ✅ Descargas súper rápidas

---

## 📋 PASO 1: Instalar en Vercel (Hosting Gratis)

### 1. Crear cuenta en Vercel

1. Ve a: https://vercel.com
2. Click en **"Sign Up"**
3. Registra con tu email o GitHub (gratis para siempre)

### 2. Instalar Vercel CLI

```bash
npm install -g vercel
```

### 3. Deploy del proyecto

```bash
cd video-wall-system
vercel
```

Sigue las instrucciones:
- **Setup and deploy**: Yes
- **Which scope**: Tu cuenta
- **Link to existing project**: No
- **Project name**: video-wall-system
- **Directory**: ./
- **Override settings**: No

¡Listo! Tu sistema estará en: `https://video-wall-system.vercel.app`

---

## 📂 Estructura del proyecto

```
video-wall-system/
├── pages/
│   └── api/
│       ├── auth.js          # API de autenticación
│       └── video.js         # API para servir videos
├── public/
│   ├── admin.html           # Panel de administración
│   └── videos/              # Carpeta para videos (crear)
│       ├── vertical.mp4
│       ├── horizontal3.mp4
│       └── horizontal4.mp4
├── package.json
└── README.md
```

---

## 🎥 PASO 2: Subir tus videos

### Opción A: Subir manualmente

1. Crea la carpeta `public/videos/` si no existe
2. Copia tus videos con los nombres correctos:
   - `vertical.mp4`
   - `horizontal3.mp4`
   - `horizontal4.mp4`

### Opción B: Usar el panel web

1. Abre: `https://TU-PROYECTO.vercel.app/admin.html`
2. Click en **"Subir Nuevo Video"**
3. Selecciona la pantalla
4. Elige el archivo
5. ¡Listo!

---

## 📱 PASO 3: Actualizar la app Android

En `SyncService.kt`, cambia la URL:

```kotlin
suspend fun downloadVideo(
    videoUrl: String,
    version: String,
    onProgress: ((msg: String) -> Unit)? = null
): File? = withContext(Dispatchers.IO) {
    try {
        // Tu URL de Vercel
        val BASE_URL = "https://video-wall-system.vercel.app"
        
        // Extraer ID
        val fileId = when {
            videoUrl.contains("id=") -> videoUrl.substringAfter("id=").substringBefore("&")
            videoUrl.contains("file/d/") -> videoUrl.substringAfter("file/d/").substringBefore("/")
            else -> videoUrl
        }
        
        val downloadUrl = "$BASE_URL/api/video?id=$fileId"
        
        // ... resto del código de descarga
    }
}
```

Y en `LocalAuthService.kt`:

```kotlin
companion object {
    private const val API_URL = "https://video-wall-system.vercel.app/api/auth"
}
```

---

## 🔄 Actualizar videos (sin recompilar APK)

### En tu Google Sheet:

Cambia la URL y versión:

| punto_id | video_url | version |
|----------|-----------|---------|
| vertical | `/api/video?id=vertical` | 1.1 |

### Redeployar en Vercel:

```bash
vercel --prod
```

¡Las TVs detectan el cambio automáticamente!

---

## 💰 Costos

**GRATIS** para siempre con Vercel:
- ✅ 100 GB ancho de banda/mes
- ✅ Hosting ilimitado
- ✅ SSL gratis
- ✅ CDN global

Con 19 pantallas y videos de 500 MB:
- Consumo mensual: ~9.5 GB
- **Uso: 9.5% del límite gratuito**

---

## 🚀 Ventajas de este sistema

1. ✅ **Sin pagar nada** (Vercel es gratis)
2. ✅ **Sin límites** molestos de Google Drive
3. ✅ **Súper rápido** (CDN global)
4. ✅ **Panel web** para administrar
5. ✅ **Actualizaciones instantáneas**
6. ✅ **Videos en máxima calidad**
7. ✅ **Escalable** (hasta 100 pantallas fácil)

---

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs en Vercel Dashboard
2. Verifica que los videos estén en `public/videos/`
3. Asegúrate que la URL en la app sea correcta

---

## 🔐 Seguridad

- Las contraseñas están en el código (cambia en `pages/api/auth.js`)
- Para producción, usa una base de datos real
- Considera agregar autenticación al panel admin

---

¡Listo para usar! 🎉
