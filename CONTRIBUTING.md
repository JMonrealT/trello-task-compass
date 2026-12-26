# Cómo contribuir a Task Compass

Puedes comunicar fallos, proponer mejoras, corregir la documentación o aportar código y traducciones. Los cambios se revisan mediante [pull requests](https://github.com/JMonrealT/trello-task-compass/pulls).

## Reproducir un problema

Abre una [incidencia](https://github.com/JMonrealT/trello-task-compass/issues) con los pasos para reproducirlo, el comportamiento esperado y el observado. Indica el navegador, el modo **Etiquetas** o **Código**, el eje y los filtros que intervienen. Si puedes, usa la demo y títulos ficticios. Elimina datos de tableros privados, credenciales y tokens de cualquier captura, ejemplo o registro que publiques.

Si el fallo expone credenciales o información privada, avisa al mantenedor por un canal privado antes de compartir detalles técnicos. [Perfil del mantenedor](https://github.com/JMonrealT)

## Ejecutar y probar el proyecto

Clona el repositorio o tu fork y arranca el servidor desde su carpeta.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[Demo local en español](http://127.0.0.1:8765/matrix.html?demo=1&lang=es) · [Demo local en inglés](http://127.0.0.1:8765/matrix.html?demo=1&lang=en)

Para ejecutar la prueba del modelo necesitas Node.js. La prueba de navegador usa Playwright y Chromium:

```sh
node --test tests/model.test.cjs tests/directory.test.cjs
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tests/browser.test.cjs
```

Si ya tienes Chrome o Chromium, puedes ejecutar la última orden con `CHROMIUM=/ruta/al/ejecutable` y omitir la descarga. La prueba de navegador usa un SDK simulado y tarjetas ficticias. Cubre la interfaz, el conector y los flujos de lectura sin acceder a Trello. El archivo auxiliar `tests/ui-mock.test.cjs` usa un DOM simulado anterior a la interfaz actual. La prueba de navegador es la referencia para comprobar la interfaz.

## Enviar un cambio

1. Crea una rama en tu fork y mantén el cambio centrado en el problema que resuelve.
2. Si cambias un texto visible, revisa su traducción en `locale.js`. Si cambias filtros o acceso a datos, comprueba con tarjetas ficticias qué listas se consultan y cuáles se excluyen.
3. Abre una pull request hacia `main`. Describe el cambio, las pruebas ejecutadas y cualquier limitación que deba conocer quien lo revise.
4. Conserva los créditos de archivos reutilizados y explica su procedencia y licencia. Consulta las condiciones aplicables al proyecto. [Licencia del repositorio](LICENSE)
