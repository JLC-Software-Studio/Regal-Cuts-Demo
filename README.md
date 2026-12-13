# Regal Cuts · Demo de barbería

Demostración frontend de **JLC Software Studio**. Conserva la estética oscura y dorada del diseño original y presenta una carta de ejemplo, una galería y un flujo de cita simulado.

## Probar en local

No requiere instalación ni compilación. Desde la raíz:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre <http://127.0.0.1:8000/>. En **Simulador**, elige un servicio, un puesto, una fecha y una hora. El botón muestra el resumen en la misma página. No crea una cita real.

## Alcance e imágenes

- Sin servidor de aplicación, Odoo, agenda, pagos, contactos, cuentas, formularios de datos personales, analítica ni almacenamiento propio. El simulador solo usa el estado de la página.
- Los servicios, precios, puestos y horarios son ejemplos. Las ilustraciones representan el concepto, no documentan personal, clientes o instalaciones de un negocio real.
- Las referencias de Unsplash del archivo de partida no cargaron durante la revisión, así que las sustituimos por ilustraciones SVG locales y no copiamos las fotos al repositorio. Sus URLs originales eran [corte](https://images.unsplash.com/photo-1599351431405-41e8b8f1d7dc), [cuidado](https://images.unsplash.com/photo-1605497788048-1ab0e8f6cf2e) y [barbería](https://images.unsplash.com/photo-1599351431202-1e0f013789ae). Esta demo no solicita recursos de Unsplash ni de otros servicios. Si quieres utilizar fotos de Unsplash en otra versión, revisa sus [condiciones](https://unsplash.com/license).
- No se concede una licencia general de reutilización desde este repositorio. La publicación del código no cambia las condiciones aplicables a recursos de terceros.
