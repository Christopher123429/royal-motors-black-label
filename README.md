# ROYAL MOTORS — BLACK LABEL 5.6

Experiencia web conceptual de automóviles de lujo y alto rendimiento. Versión 5.6 con configurador fotográfico y solicitudes de cotización por WhatsApp.

## Incluye
- Diseño editorial negro y dorado, responsive para escritorio, tablet y móvil.
- Hero cinematográfico, animaciones de entrada, efectos al pasar el cursor y barra de progreso.
- Catálogo con 12 vehículos, búsqueda, filtros por categoría y ordenamiento.
- Fichas emergentes de vehículos.
- Comparador dinámico de dos modelos.
- Configurador conceptual de color e interior.
- Favoritos guardados localmente en el navegador.
- Royal Journal con artículos editoriales.
- Formulario de contacto que prepara un mensaje en WhatsApp.
- Botón flotante de WhatsApp.
- Página 404 y servidor local nativo de Node.js.

## Cómo iniciar
1. Instala Node.js LTS si todavía no lo tienes.
2. Abre esta carpeta en Visual Studio Code.
3. Abre una terminal dentro de la carpeta del proyecto.
4. Ejecuta:

   ```bash
   npm start
   ```

5. Abre `http://localhost:3000`.

No necesitas ejecutar `npm install`: el servidor usa módulos nativos de Node.js.

## WhatsApp
El proyecto está configurado con el número proporcionado para contacto:
`+52 442 665 1185`

Si en el futuro deseas cambiarlo, edita la constante `WHATSAPP` en `js/app.js` y los enlaces `wa.me` de `index.html`. El número debe ir con código de país, sin espacios ni signos.

## Personalización
- Vehículos y datos: `js/data.js`
- Diseño: `css/styles.css`
- Interacciones: `js/app.js`
- Servidor: `server.js`
- Revista: `pages/journal.html`

## Consideraciones
- Es un proyecto conceptual, no una agencia ni distribuidor oficial de las marcas mostradas.
- Las fichas técnicas son orientativas y pueden variar según año, versión y mercado. Verifica con cada fabricante antes de publicar datos como definitivos.
- Las fotografías y tipografías se cargan desde servicios externos; se requiere internet para verlas. Revisa las licencias y condiciones de cada proveedor antes de publicar el sitio.
- El formulario abre WhatsApp con el mensaje preparado; la persona debe presionar **Enviar** en WhatsApp. El sitio no almacena datos ni envía mensajes por su cuenta.
- El configurador es visual e ilustrativo, no representa un configurador oficial de fabricante.

## Git
```bash
git init
git add .
git commit -m "Royal Motors Black Label 5.0"
```


## Actualización Black Label 5.1
- Se recuperó el bloque editorial **Royal Lamborghini** con su enlace al sitio oficial.
- Se integró **Royal Motors Film — Aventador SVJ / Shaping the Future** mediante el video incrustado que se utilizaba en la versión anterior (`viW44cUfxCE`). El reproductor incluye controles de YouTube para reproducir, pausar y activar sonido.
- Se reforzó el tamaño y contraste de navegación, textos secundarios y botones; se añadieron estados hover, active y focus más notorios.
- El bloque de video se adapta a pantallas móviles y utiliza `youtube-nocookie.com`.

**Nota de video:** requiere conexión a internet y que el video siga disponible en YouTube. No se incluye un archivo MP4 local; se conserva mediante inserción externa.


## Corrección visual 5.2 — imágenes y Royal Journal
- Ferrari Roma, Aston Martin DB12, Bugatti Chiron, Lamborghini Urus Performante y McLaren 720S tienen imágenes específicas de sus respectivos modelos.
- El artículo de diseño ahora incluye una imagen visible de detalles aerodinámicos/fibra de carbono.
- El artículo «El sonido de una leyenda» ahora muestra un Lamborghini Aventador SVJ, en lugar de una imagen que no correspondía.
- Se conserva la tarjeta de «El lujo vive en los detalles» (Camaro) sin cambiar su imagen.
- Las imágenes corregidas se cargan desde sus sitios de origen y requieren conexión a internet. Si el proveedor bloquea hotlinking o cambia la URL, será necesario alojarlas localmente.

### Referencias de imágenes incorporadas
- Ferrari Roma: Carsales editorial.
- Aston Martin DB12: The Review Magazine.
- Bugatti Chiron: WIRED.
- Lamborghini Urus Performante: 24auto.
- McLaren 720S: Diariomotor.
- Lamborghini Aventador SVJ: Autocar.
- Detalle aerodinámico Aventador SVJ: Telegrafi.

## Versión 5.3 — Royal Configurator
- Se amplió el configurador con selector de vista exterior/interior.
- Se añadieron seis acabados exteriores y cuatro ambientes interiores.
- Los cambios se reflejan en una previsualización conceptual y en el resumen que se puede consultar por WhatsApp.
- La previsualización usa filtros CSS sobre fotografías; no es una modificación realista por zonas ni un configurador 3D. Las imágenes externas requieren conexión a internet.


## Actualización 5.5 — Solicitud de cotización y compra
- Se conserva el configurador visual basado en fotografías de la versión 5.3; se elimina la dependencia de modelos 3D.
- Desde la ficha de cada automóvil se puede solicitar cotización y consultar disponibilidad por WhatsApp. El mensaje incluye marca, modelo y año de referencia.
- Desde el configurador, la solicitud incluye también el color exterior y el ambiente interior elegidos.
- Se conserva el acceso para agendar una cita y el formulario general de contacto.
- No se procesan pagos ni se confirma una compra en el sitio. WhatsApp abre un mensaje preparado y el usuario debe pulsar **Enviar**. El asesor confirma precio, disponibilidad, opciones de pago y condiciones.
- Número de atención: +52 442 665 1185.


## Actualización 5.6 — compra directa e interiores
- Cada tarjeta incluye un acceso Comprar que abre la ficha del vehículo, sin redirigir al comparador.
- La ficha muestra el estado del precio como “Precio vigente por confirmar” y permite iniciar directamente la solicitud de compra por WhatsApp. No se inventan precios.
- El configurador conserva la selección de pintura exterior y ahora muestra una fotografía de interior distinta por modelo; se retiraron los selectores de color interior que no cambiaban la fotografía real.
- Las fotografías interiores son referencias visuales de los modelos; la disponibilidad de imágenes externas depende de sus respectivos servidores.
