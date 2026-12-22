# Viaje a Medellín

Itinerario del viernes 25 al jueves 31 de diciembre de 2026. Es una página estática: no necesita instalación, servidor ni claves.

## Publicar en GitHub Pages

1. Crea un repositorio y sube todo el contenido de esta carpeta. `index.html` debe quedar en la raíz.
2. Entra a **Settings > Pages**. En **Source** elige **Deploy from a branch**, luego la rama `main` y la carpeta `/ (root)`.
3. En uno o dos minutos la dirección queda como `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

La ubicación del teléfono solo funciona con `https`, y GitHub Pages ya lo incluye.

## Privacidad

Con una cuenta gratuita el repositorio debe ser público para usar Pages. La dirección de la casa y las fechas del viaje quedan visibles para quien encuentre el repositorio: comparte el enlace solo con el grupo y borra el repositorio al volver. No agregues documentos ni códigos de reserva. La página ya pide a los buscadores que no la indexen.

Al usar "Usar mi ubicación", la posición redondeada a unos 100 metros se envía a `router.project-osrm.org` para calcular el tiempo. No se guarda en ningún servidor de este proyecto.

## Cambiar el plan

Todo el contenido está en `datos.js`. Después de editarlo, sube el número de `VERSION` en `sw.js` y los `?v=` de `index.html`, para que ningún teléfono se quede con la versión anterior. Cambia también `ACTUALIZADO`: esa fecha aparece al pie de la página y sirve para comprobar qué versión se está viendo.


| Bloque | Qué contiene |
|---|---|
| `VIAJE` | Días y actividades. `inicio` y `fin` (24 horas) activan las etiquetas "Ahora" y "Sigue". |
| `LUGARES` | Nombre, búsqueda de Google Maps y coordenadas. |
| `HOSPEDAJE` | Dirección y referencia de **Mi hospedaje**. Las coordenadas están en `LUGARES.casa`. |
| `RUTAS` | Minutos en carro sin tráfico entre lugares. |
| `FOTOS` | Autor y licencia de cada foto. |
| `INFO` | Información útil del pie de página. |

Para cambiar una foto, reemplaza `img/nombre.jpg` y `img/mini/nombre.jpg` (cuadrada, 360 px), actualiza su crédito en `FOTOS` y sube el número de `VERSION` en `sw.js`.

## Ver cómo se verá un día del viaje

Agrega `?simular=2026-12-26T09:00` a la dirección, antes de `#`.

## Cómo se calculan los tiempos

- Con GPS y señal: ruta por carretera de OSRM, más un margen por tráfico.
- Sin señal: distancia en línea recta y velocidad promedio.
- El tráfico del momento está en el botón **Cómo llegar**, que abre Google Maps.

## Créditos

Fotos de Wikimedia Commons; autor y licencia de cada una en `datos.js` y en la página. Tipografía DM Sans (SIL Open Font License). Rutas de OSRM con datos de OpenStreetMap.
