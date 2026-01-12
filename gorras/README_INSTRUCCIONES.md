# Summit Caps - Instrucciones de Configuración

## 📁 Estructura de Archivos Necesaria

```
gorras/
├── index.html              # Página principal
├── script.js               # Interacciones y funcionalidad
├── style.css               # Estilos personalizados
├── ftosgorras/             # 📁 CARPETA PARA IMÁGENES (CREAR ESTA CARPETA)
│   ├── gorra-destacada.jpeg # Imagen para el hero section
│   ├── gorra-01.jpeg        # Primera gorra del catálogo
│   ├── gorra-02.jpeg        # Segunda gorra del catálogo
│   ├── gorra-03.jpeg        # Tercera gorra del catálogo
│   ├── ...                 # ...
│   └── gorra-100.jpeg       # Última gorra del catálogo
└── README_INSTRUCCIONES.md # Este archivo
```

## 🚀 Pasos para Poner en Marcha

### 1. Crear la Carpeta de Imágenes
Crea una carpeta llamada `ftosgorras` en el mismo nivel que los archivos HTML, CSS y JS.

### 2. Preparar las Imágenes
- **101 imágenes totales** necesarias:
  - 1 imagen `gorra-destacada.jpeg` para el hero section
  - 100 imágenes `gorra-01.jpeg` a `gorra-100.jpeg` para el catálogo

- **Recomendaciones para las imágenes:**
  - Formato: JPEG (mejor compresión)
  - Tamaño: 800x800px para balance calidad/rendimiento
  - Peso máximo: 100KB por imagen
  - Fondo uniforme (preferiblemente blanco o gris)
  - Buena iluminación y sin sombras duras

### 3. Configurar WhatsApp y Precios
Edita el archivo `script.js` y busca la sección `CONFIG` al inicio:

```javascript
const CONFIG = {
    // Número de WhatsApp (formato internacional sin + ni 00)
    whatsappNumber: '1234567890',  // ← CAMBIA ESTE NÚMERO
    
    // Mensaje personalizado para WhatsApp
    whatsappMessage: 'Hola, quiero consultar sobre la gorra',  // ← EDITA SI DESEAS
    
    // Precios base
    basePrice: 29.99,  // ← AJUSTA EL PRECIO BASE
    
    // Nombres y descripciones (opcionales)
    capNames: [...],  // ← PERSONALIZA NOMBRES
    descriptions: [...]  // ← PERSONALIZA DESCRIPCIONES
};
```

### 4. Personalizar Nombres y Precios (Opcional)

Si deseas nombres específicos para cada gorra, puedes modificar el array `capNames` en `CONFIG` o editar directamente la función `generateCapsData()`.

Para precios individuales, modifica la lógica en `generateCapsData()`:

```javascript
// Ejemplo: precios específicos para algunas gorras
const specificPrices = {
    1: 49.99,  // gorra-01.jpg
    5: 39.99,  // gorra-05.jpg
    10: 59.99  // gorra-10.jpg
};

// En la función generateCapsData():
const price = specificPrices[i] || (CONFIG.basePrice + (Math.random() * 40));
```

## 🎨 Personalización Adicional

### Colores y Estilos
Edita `style.css` para personalizar:
- Colores de la marca (`#d4af37` es el dorado actual)
- Tipografías
- Efectos y animaciones

### Contenido
Edita `index.html` para modificar:
- Textos del hero section
- Información del footer
- Meta tags SEO

## 📱 Funcionalidades Incluidas

### ✅ Características Principales
- **100 gorras** en cuadrícula responsiva
- **Modal de detalle** con imagen grande
- **Link directo a WhatsApp** con mensaje predefinido
- **Efectos futuristas** Apple-style
- **100% responsivo** para móviles y escritorio
- **Optimización de rendimiento** con lazy loading

### 🎯 Efectos Visuales
- Gradiente radial que sigue al cursor
- Animación de flotación en gorra destacada
- Hover effects premium en miniaturas
- Transiciones suaves en modal
- Loading overlay profesional

### 📐 Layout Responsivo
- **Escritorio**: 5 columnas
- **Tablet**: 4 columnas  
- **Móvil**: 2 columnas
- **Menú hamburguesa** para móviles

## 🚀 Puesta en Producción

### Opción 1: GitHub Pages (Gratis)
1. Sube todos los archivos a un repositorio GitHub
2. Ve a Settings > Pages
3. Activa GitHub Pages desde la rama main
4. Tu sitio estará disponible en: `https://[username].github.io/[repositorio]`

### Opción 2: Hosting Tradicional
1. Sube todos los archivos y la carpeta `ftosgorras` a tu hosting
2. Asegúrate que `index.html` sea la página principal
3. Verifica que las rutas a las imágenes sean correctas

### Opción 3: Vercel/Netlify
1. Conecta tu repositorio GitHub
2. Configura como sitio estático
3. Despliega automáticamente

## 🔍 Pruebas Locales

Para probar localmente:
1. Abre `index.html` directamente en tu navegador
2. O usa un servidor local como:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (si tienes instalado)
   npx serve .
   ```

## 🐛 Solución de Problemas

### Imágenes no cargan
- Verifica que la carpeta `ftosgorras` esté en el lugar correcto
- Confirma los nombres de archivo: `gorra-01.jpeg`, `gorra-02.jpeg`, etc.
- Revisa mayúsculas/minúsculas en los nombres

### WhatsApp no funciona
- Verifica el número en `CONFIG.whatsappNumber`
- Formato correcto: código de país + número (sin + ni 00)
- Ejemplo: '5491123456789' para Argentina

### Efectos lentos
- Reduce el tamaño de las imágenes
- Comprime las imágenes JPEG
- Considera usar WebP para mejor compresión

## 📞 Soporte

Si tienes problemas:
1. Revisa la consola del navegador (F12) para errores
2. Verifica que todos los archivos estén en sus ubicaciones correctas
3. Confirma la configuración en `script.js`

---

**¡Listo!** Tu catálogo de 100 gorras con enlaces a WhatsApp está funcionando. 🎉
