EDUCONTROL - PROYECTO LISTO PARA SUBIR ONLINE

IMPORTANTE:
Este proyecto usa Node.js + Express + uploads + db.json.
Por eso NO conviene subirlo directo a Netlify como sitio estático, porque Netlify no ejecuta este server.js como servidor normal.

Para que NO salga el error de "servidor no conecta", súbelo completo a Render o Railway.

OPCIÓN RECOMENDADA: RENDER
1. Sube esta carpeta a GitHub.
2. Entra a https://render.com
3. New + > Web Service
4. Conecta tu repositorio.
5. Configura:
   - Build Command: npm install
   - Start Command: npm start
6. Deploy.

Ya no necesitas cambiar localhost en los HTML.
El código detecta automático:
- local: usa http://localhost:3000
- online: usa la misma URL del servidor desplegado

PARA PROBAR LOCAL:
1. Abre terminal en esta carpeta.
2. Ejecuta:
   npm install
   npm start
3. Abre:
   http://localhost:3000

CARPETAS IMPORTANTES:
- Estructura de HTML = pantallas del sistema
- Server/server.js = servidor principal
- logica-js/routes = rutas API
- uploads = archivos, fotos, tareas y chat
- db.json = base de datos JSON

NOTA:
En Render/Railway con plan gratis, los archivos subidos pueden perderse si el servicio se reinicia.
Para producción real, después conviene usar Cloudinary/Supabase Storage y MongoDB/PostgreSQL.
