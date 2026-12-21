# Enlace Visual · Estudios oftalmológicos

Landing estática de estudios oftalmológicos. Diseño acorde con las páginas de catarata y queratocono. Incluye 15 tarjetas de estudios, portada de dos imágenes, explorador con resultados y escenas de realización, navegación por categoría, imágenes ampliables, WhatsApp, blog y redes sociales.

## Edición

`build_page.py` genera `dist/index.html` y `dist/studies.json` desde `studies-data.json`. Los estilos y las interacciones se encuentran en `dist/styles.css` y `dist/app.js`. Las imágenes locales se encuentran en `dist/assets/`.

Las fotografías de UBM y campos visuales con visor VR son referencias de ESI/ClearScan y Carrot. Los reportes de microscopía, biometría, cálculo de LIO y campos visuales están identificados como ilustrativos. Los reportes de campos visuales y microscopía se sustituyeron por las recreaciones aportadas por la clínica. La tira de refracción no incluye su encabezado identificable. Una tarjeta reúne cinco estudios de ojo seco con selección individual en el carrusel; Demodex tiene una tarjeta independiente. Cada tarjeta tiene su propio fondo pastel. Las fuentes se conservan en la interfaz y el JSON.

## Verificación

Se comprobaron referencias de archivos, sintaxis JavaScript, navegación de estudios, avance entre categorías, ampliación/cierre de imágenes, menú móvil y ausencia de desbordamiento horizontal en un viewport de 375 px. El carrusel se pausa al interactuar y respeta movimiento reducido. Versión pública desplegada en Cloudflare Workers Static Assets.

Ultrasonido modo A cuenta con una tarjeta independiente junto a modo B. Los reportes de modo A, modo B y Angio-OCT fueron aportados por la clínica.

El explorador muestra nombres alternativos, una explicación y usos clínicos frecuentes de cada estudio. Las referencias clínicas se guardan en los datos y se enlazan desde el pie de página. Se retiraron los pies de imagen y contadores de la interfaz, con reproducción/pausa mediante un icono compacto; las leyendas integradas en los reportes aportados se conservan.

## Publicación

Sitio: https://estudios.enlacevisual.com.mx/

Repositorio: https://github.com/letyglzrdz-bit/estudios

Para regenerar: `python3 build_page.py`. No requiere dependencias externas ni otros repositorios. Para revisar localmente: `python3 -m http.server 4173 --directory dist`.

Cloudflare sirve el contenido de `dist` en el Worker `enlace-visual-estudios`, vinculado al dominio personalizado. La publicación se realizó mediante la API de Workers Static Assets. Los cambios en GitHub requieren un nuevo despliegue; no hay sincronización automática configurada.

El reporte de cálculo de LIO es la imagen aportada por la clínica y conserva su indicación de ejemplo sin uso clínico.

Actualización móvil: portada integrada, títulos con separación, miniaturas completas de blog y tarjetas de estudios con imagen. Buscador en móvil y escritorio por nombre, sinónimos y utilidad clínica, combinado con filtros de categoría.

## Medición

Google Tag Manager `GTM-PXSVGBJC` se carga una vez desde el inicio del documento, con respaldo noscript. La etiqueta GA4 del contenedor envía a `G-54S89GD375` (propiedad 390764515, flujo 5632925326); no se agrega un gtag directo duplicado. GTM versión 11 incluye este dominio en el evento `whatsapp_click`. El evento mide un clic, no confirma una conversación o cita. La vinculación en Oftalmonet usa el sitio `studies` y filtra por este hostname.
