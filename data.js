/* ===================================================================
   SNACI GAMES 2026 (V5 · Individual) — datos de la competencia
   Edita este archivo para actualizar atletas, resultados y horarios.
   No necesitas tocar app.js ni el html para capturar resultados.
   =================================================================== */

/*
  Cómo capturar un resultado según el tipo de WOD:

  - WOD tipo "time" (For Time):
      * Si el atleta TERMINÓ dentro del time cap:  { time: "12:34" }
      * Si NO terminó (quedó en el time cap):       { reps: 145 }

  - WOD tipo "reps" (AMRAP):
      * Siempre se anota el total de repeticiones:  { reps: 180 }

  Si un atleta no tiene resultado todavía, déjalo comentado o usa {}.
  Esa celda aparece en blanco y no afecta el cálculo de los demás.
  Mientras un atleta no tenga NINGÚN resultado, su puesto se ve como "—".

  ⚠ Revisa el "tipo" de cada WOD (time / reps) cuando tengas
    el detalle oficial de Anubis, Osiris, Apofis y la Final.
*/

// WODs que se usan en todas las categorías.
// Si una categoría tiene WODs distintos, escribe su propia lista "wods".
const WODS_2026 = [
  // ANUBIS: Time Cap 7 min → 18 Cal Row, 12 Thrusters (unbroken), 18 Burpees OTR, 9 Cal Row
  //         y después Max Reps Cluster. Se califica en dos partes (como Valhalla en la V4).
  { id: "anubis-a", label: "ANUBIS · PARTE A", tipo: "time" }, // tiempo del chipper (o reps si no terminó)
  { id: "anubis-b", label: "ANUBIS · PARTE B", tipo: "reps" }, // reps de Cluster
  // OSIRIS: AFAP 7 min → 12 Pull Ups (Av: 6 BMU / 9 CH2B), luego escalera 3-6-9-12...
  //         de DB Power Snatch + Box Jump Over (con 8/6 Cal Air Bike). Se anota el total de reps.
  { id: "osiris", label: "OSIRIS", tipo: "reps" },
  // APOFIS: For Time, cap 8 min → escalera de Wall Balls + Shuttle Runs + Carry/HS Walk + 24 Cal SkiErg.
  //         Si termina: { time: "07:12" }. Si no termina en 8 min: { reps: total de reps }.
  { id: "apofis", label: "APOFIS", tipo: "time" },
  { id: "final",  label: "FINAL",  tipo: "time" },
];

const SNACI_DATA = {
  evento: {
    nombre: "Snaci Games 2026",
    fecha: "2026-12-05T08:00:00-06:00", // se usa para la cuenta regresiva
    fechaTexto: "Sábado 5 de diciembre 2026",
    inicioTexto: "Inicio: 8:00 AM",
  },

  categorias: [
    /*---------- PRINCIPIANTES FEMENIL ----------*/
    {
      id: "principiantes-femenil",
      nombre: "Principiantes Femenil",
      wods: WODS_2026,
      atletas: [
        {
          nombre: "NORMA RENDÓN",
          box: "Bengala Training",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ANGÉLICA LEYVA",
          box: "Dragon Cross Z",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "GREISY ALBARRÁN",
          box: "Dragon Cross Z",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ARACELI CASELIN",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "KARINA ARELLANO",
          box: "Bengala Training",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "REGI NAVA",
          box: "Diamond",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
      ],
    },

    /*---------- PRINCIPIANTES VARONIL ----------*/
    {
      id: "principiantes-varonil",
      nombre: "Principiantes Varonil",
      wods: WODS_2026,
      atletas: [
        {
          nombre: "MAURICIO RAÚL",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "MIGUEL RENDÓN",
          box: "Bengala Training",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "EDGAR GUTIÉRREZ",
          box: "Diamond",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "DANIEL ALBARRÁN",
          box: "Dragon Cross Z",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "KAROL LARES",
          box: "Dragon Cross Z",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "CARLOS REGALADO",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "MIZAR MENDOZA",
          box: "Army's Garage",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
        {
          nombre: "ELIHÚ RAMÍREZ",
          box: "Beauty & Beast",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
      ],
    },

    /*---------- INTERMEDIOS FEMENIL ----------*/
    {
      id: "intermedios-femenil",
      nombre: "Intermedios Femenil",
      wods: WODS_2026,
      atletas: [
        {
          nombre: "VALERIA MUÑOZ",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" },
            //"anubis-b": { reps: 12 },
            //osiris: { reps: 150 },
            //apofis: { time: "06:10" },
            //final:  { time: "05:30" },
          },
        },
      ],
    },

    /*---------- INTERMEDIOS VARONIL ----------*/
    {
      id: "intermedios-varonil",
      nombre: "Intermedios Varonil",
      wods: WODS_2026,
      atletas: [
        {
          nombre: "CÉSAR VELASCO",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "VÍCTOR ALBARRÁN",
          box: "Dragon Cross Z",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
      ],
    },

    /*---------- AVANZADOS VARONIL ----------*/
    {
      id: "avanzados-varonil",
      nombre: "Avanzados Varonil",
      wods: WODS_2026,
      atletas: [
        {
          nombre: "LÁZARO GHERAS",
          box: "Diamond",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ALDO MARTÍNEZ",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ERNESTO JIMÉNEZ",
          box: "Snaci",
          resultados: {
            //"anubis-a": { time: "05:45" }, // time o reps
            //"anubis-b": { reps: 12 },      // reps de Cluster
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
      ],
    },
  ],
};

/* ===================================================================
   HORARIOS (página agenda.html)
   Por cada WOD y categoría, el horario de cada atleta.
   Si un atleta no aparece aquí, se muestra "Por confirmar".
   Formato libre, por ejemplo: "9:00 AM / Heat 1 / Carril 2"
   =================================================================== */
const SNACI_AGENDA = {
  anubis: {
    // "principiantes-femenil": { "NORMA RENDÓN": "8:00 AM / Heat 1 / Carril 1" },
  },
  osiris: {},
  apofis: {},
  final: {},
};
