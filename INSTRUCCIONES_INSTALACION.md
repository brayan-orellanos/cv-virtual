# Portfolio de Brayan Alexis Orellanos González

## 🚀 Instrucciones de Instalación

### Requisitos Previos
- Node.js v16 o superior
- Yarn o npm instalado

### Pasos de Instalación

1. **Descomprime el archivo**
   ```bash
   tar -xzf portfolio-brayan.tar.gz
   ```

2. **Navega a la carpeta del frontend**
   ```bash
   cd frontend
   ```

3. **Instala las dependencias**
   ```bash
   yarn install
   # o si usas npm:
   npm install
   ```

4. **Crea un archivo .env** (opcional - solo si quieres cambiar configuraciones)
   ```bash
   echo "REACT_APP_BACKEND_URL=http://localhost:3000" > .env
   echo "WDS_SOCKET_PORT=0" >> .env
   ```

5. **Inicia el servidor de desarrollo**
   ```bash
   yarn start
   # o si usas npm:
   npm start
   ```

6. **Accede a tu portfolio**
   Abre tu navegador en: `http://localhost:3000`

### Para Compilar para Producción

```bash
yarn build
# o
npm run build
```

Esto creará una carpeta `build/` con todos los archivos estáticos optimizados que puedes subir a cualquier hosting (Netlify, Vercel, GitHub Pages, etc.)

### Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/          # Componentes de shadcn
│   │   └── SpaceGame.js # Mini juego de naves
│   ├── pages/
│   │   └── Portfolio.js # Página principal
│   ├── mock.js          # Datos de tu CV
│   ├── App.js
│   └── index.css
├── public/
├── package.json
├── tailwind.config.js
└── craco.config.js
```

### Personalización

Para modificar tu información personal, edita el archivo: `src/mock.js`

### Despliegue Recomendado

**Netlify (Gratis)**
1. Arrastra la carpeta `build/` a netlify.com/drop
2. ¡Listo!

**Vercel (Gratis)**
1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Sigue las instrucciones

**GitHub Pages**
1. Instala gh-pages: `npm install --save-dev gh-pages`
2. Agrega al package.json:
   ```json
   "homepage": "https://tu-usuario.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Ejecuta: `npm run deploy`

### Soporte

Si tienes algún problema con la instalación, verifica:
- Que Node.js esté instalado: `node --version`
- Que Yarn esté instalado: `yarn --version`
- Borra node_modules y vuelve a instalar si hay errores

### Características del Portfolio

✅ Diseño moderno y profesional
✅ Completamente responsive
✅ Mini juego Space Shooter interactivo
✅ Navegación con indicadores visuales
✅ Optimizado para SEO
✅ Sin necesidad de backend

---

Desarrollado con ❤️ por Brayan Alexis Orellanos González
