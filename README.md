# Snaci Games 2026 — V5 (temática egipcia · individual)

Sitio estático (HTML/CSS/JS puro). Tiene las mismas funciones que la V4: inicio, leaderboard con puntos automáticos, workouts y horarios.
Esta versión usa la temática de Anubis, Osiris y Apofis.

## Archivos

- `index.html`: inicio con cuenta regresiva, ubicación, los 3 WODs y categorías
- `leaderboard.html`: leaderboard por categoría (selector y detalle por WOD)
- `workouts.html`: los WODs con imagen por nivel
- `agenda.html`: horarios; **ahora se llenan desde `data.js`**
- `data.js`: **el único archivo que necesitas editar** (atletas, resultados, horarios, fecha)
- `app.js`: cálculo de lugares y puntos (misma lógica de la V4)
- `common.js`: menú móvil, plegables, cuenta regresiva
- `styles.css`: diseño egipcio

## Imágenes

Ya incluidas (recortadas de Instagram): `logo.png`, `anubis.jpg`, `osiris.jpg`, `apofis.jpg`.
Para una mejor calidad, reemplázalas por los archivos originales con el mismo nombre.

Pendientes (mientras no existan se ve un recuadro "Imagen próximamente"):

- `final.jpg`
- `final-principiantes.jpg`, `final-intermedios.jpg`, `final-avanzados.jpg`

## Capturar resultados

En `data.js`, quita el `//` del resultado y pon el valor:

```js
resultados: {
  "anubis-a": { time: "05:45" }, // Anubis parte A: terminó el chipper
  "anubis-b": { reps: 12 },      // Anubis parte B: reps de Cluster
  osiris: { reps: 150 },       // AMRAP
  apofis: { reps: 120 },       // For Time NO terminado → reps
}
```

Mientras un atleta no tenga ningún resultado, su puesto se muestra como "—".

## Capturar horarios

Al final de `data.js`, en `SNACI_AGENDA`:

```js
anubis: {
  "principiantes-varonil": { "EDGAR GUTIÉRREZ": "8:00 AM / Heat 1 / Carril 2" },
},
```

El nombre debe coincidir exactamente con el de `atletas`.
Los que no tengan horario aparecen como "Por confirmar".

## Publicar

Igual que la V4: súbelo a tu repositorio de GitHub Pages (`git add .`, `git commit`, `git push`).
