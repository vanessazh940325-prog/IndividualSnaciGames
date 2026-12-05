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

  Anubis por total de reps; Osiris por reps; Apofis por tiempo; Final por anunciar.
*/

// WODs que se usan en todas las categorías.
// Si una categoría tiene WODs distintos, escribe su propia lista "wods".
const WODS_2026 = [
  // ANUBIS: Time Cap 7 min → 18 Cal Row, 12 Thrusters (unbroken), 18 Burpees OTR, 9 Cal Row
  //         y después Max Reps Cluster. Score = TOTAL de reps (chipper + Cluster). Ej.: 8 de 9 cal → 56.
  { id: "anubis", label: "ANUBIS", tipo: "reps" }, // total de reps
  // OSIRIS: AFAP 7 min. Cada ronda: 12 Pull Ups (Av: 6 BMU / 9 C2B) + n DB Power Snatch + n Box + 8/6 cal Air Bike,
  //         con n = 3, 6, 9, 12... Score = TOTAL de reps (PU + DB + Box + Cal).
  { id: "osiris", label: "OSIRIS", tipo: "reps" },
  // APOFIS: For Time, cap 8 min → escalera de Wall Balls + Shuttle Runs + Carry/HS Walk + 24 Cal SkiErg.
  //         Si termina: { time: "07:12" }. Si no termina en 8 min: { reps: total de reps }.
  { id: "apofis", label: "APOFIS", tipo: "time" },
  // FINAL: WOD por anunciar. Cambia "tipo" a "reps" si resulta ser AMRAP.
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
          nombre: "REGI NAVA",
          box: "Diamond CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "KARINA ARELLANO",
          box: "Bengala Training",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "GREYSI ALBARRÁN",
          box: "Dragon Cross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ANGÉLICA LEYVA",
          box: "Dragon Cross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ARACELI CASELIN",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "MAGALY BENITO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "LOREIN ROLDÁN",
          box: "Army's Garage",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "DIANA ARREDONDO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "NORMA RENDÓN",
          box: "Bengala Training",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "PATRICIA REYES",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "VICTORIA REYES",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "FRIDA ALMANZA",
          box: "Lezama Cross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "EVELIN TAVARES",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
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
          nombre: "MISAR MENDOZA",
          box: "Army's Garage",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ELIHÚ RAMÍREZ",
          box: "Beauty",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ALAN GUTIÉRREZ",
          box: "Ajolocross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "CARLOS REGALADO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "KAROL ALBARRÁN",
          box: "Dragon Cross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "DANIEL ALBARRÁN",
          box: "Dragon Cross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "MIGUEL RENDÓN",
          box: "Bengala Training",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "MAURICIO RAÚL",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "OMAR ORTEGA",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "JOHAN ÁLVARES",
          box: "Centuriones",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "JUAN CASTILLO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "LUIS ÁNGEL VILLEADA",
          box: "Army's Garage",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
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
          nombre: "DANIELA MARITZA AGUILAR",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "VALERIA MUÑOZ",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "NATALIA ROMERO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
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
          nombre: "VÍCTOR ALBARRÁN",
          box: "Dragon Cross",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "DIEGO HIRAM",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "CÉSAR VELASCO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "PEDRO NARVÁEZ",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ALFREDO LECHUGA",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "LUIS PACHECO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "KARIN FRAGOSO",
          box: "Pipe Hitter CF",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
      ],
    },

    /*---------- AVANZADOS FEMENIL ----------*/
    {
      id: "avanzados-femenil",
      nombre: "Avanzados Femenil",
      wods: WODS_2026,
      atletas: [
        {
          nombre: "MAFER CASTILLO",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ALEXIA LAGUNAS",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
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
          nombre: "LÁZARO GERAS",
          box: "Diamond CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ALEJANDRO OJEDA",
          box: "CLF CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ALDO MARTÍNEZ",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "ERNESTO MORALES",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
            //osiris: { reps: 150 },         // reps
            //apofis: { time: "06:10" },     // time o reps
            //final:  { time: "05:30" },     // time o reps
          },
        },
        {
          nombre: "JULIO MELCHOR",
          box: "Snaci CrossFit",
          resultados: {
            //anubis: { reps: 69 },          // total de reps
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
   - heats: quién va en cada heat (el mismo heat en los 3 WODs).
   - bloques: a qué hora sale cada heat, en qué WOD y en qué escenario.
     "grupos" permite juntar heats de varias categorías en la misma salida.
   Los nombres deben coincidir EXACTO con los de "atletas".
   Reglas usadas: heats de 5, 2 min entre heats, 5 min al cambiar de categoría.
   Anubis y Osiris (7 min) en 2 escenarios a la vez; Apofis (8 min) en 1 escenario.
   Termina Anubis/Osiris: 10:01 AM · Apofis 10:30 AM – 12:20 PM
   Intermedias Femenil y Avanzadas Femenil comparten heat (cada una con su peso y su leaderboard).
   =================================================================== */
const SNACI_AGENDA = {
  heats: {
    "principiantes-femenil": [
      ["REGI NAVA", "KARINA ARELLANO", "GREYSI ALBARRÁN", "ANGÉLICA LEYVA", "ARACELI CASELIN"],
      ["MAGALY BENITO", "LOREIN ROLDÁN", "DIANA ARREDONDO", "NORMA RENDÓN"],
      ["PATRICIA REYES", "VICTORIA REYES", "FRIDA ALMANZA", "EVELIN TAVARES"],
    ],
    "principiantes-varonil": [
      ["MISAR MENDOZA", "ELIHÚ RAMÍREZ", "ALAN GUTIÉRREZ", "CARLOS REGALADO"],
      ["KAROL ALBARRÁN", "DANIEL ALBARRÁN", "MIGUEL RENDÓN", "MAURICIO RAÚL"],
      ["OMAR ORTEGA", "JOHAN ÁLVARES", "JUAN CASTILLO", "LUIS ÁNGEL VILLEADA"],
    ],
    "intermedios-femenil": [
      ["DANIELA MARITZA AGUILAR", "VALERIA MUÑOZ", "NATALIA ROMERO"],
    ],
    "intermedios-varonil": [
      ["VÍCTOR ALBARRÁN", "DIEGO HIRAM", "CÉSAR VELASCO"],
      ["PEDRO NARVÁEZ", "ALFREDO LECHUGA", "LUIS PACHECO", "KARIN FRAGOSO"],
    ],
    "avanzados-femenil": [
      ["MAFER CASTILLO", "ALEXIA LAGUNAS"],
    ],
    "avanzados-varonil": [
      ["LÁZARO GERAS", "ALEJANDRO OJEDA", "ALDO MARTÍNEZ", "ERNESTO MORALES", "JULIO MELCHOR"],
    ],
  },
  bloques: [
    { hora: "8:00 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "principiantes-femenil", heat: 1 }] },
    { hora: "8:00 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "principiantes-varonil", heat: 1 }] },
    { hora: "8:09 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "principiantes-femenil", heat: 2 }] },
    { hora: "8:09 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "principiantes-varonil", heat: 2 }] },
    { hora: "8:18 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "principiantes-femenil", heat: 3 }] },
    { hora: "8:18 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "principiantes-varonil", heat: 3 }] },
    { hora: "8:30 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "intermedios-femenil", heat: 1 }, { categoria: "avanzados-femenil", heat: 1 }] },
    { hora: "8:30 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "intermedios-varonil", heat: 1 }] },
    { hora: "8:39 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "intermedios-varonil", heat: 2 }] },
    { hora: "8:51 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "avanzados-varonil", heat: 1 }] },
    { hora: "9:03 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "principiantes-varonil", heat: 1 }] },
    { hora: "9:03 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "principiantes-femenil", heat: 1 }] },
    { hora: "9:12 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "principiantes-varonil", heat: 2 }] },
    { hora: "9:12 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "principiantes-femenil", heat: 2 }] },
    { hora: "9:21 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "principiantes-varonil", heat: 3 }] },
    { hora: "9:21 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "principiantes-femenil", heat: 3 }] },
    { hora: "9:33 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "intermedios-varonil", heat: 1 }] },
    { hora: "9:33 AM", wod: "osiris", escenario: "Escenario 2", grupos: [{ categoria: "intermedios-femenil", heat: 1 }, { categoria: "avanzados-femenil", heat: 1 }] },
    { hora: "9:42 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "intermedios-varonil", heat: 2 }] },
    { hora: "9:54 AM", wod: "anubis", escenario: "Escenario 1", grupos: [{ categoria: "avanzados-varonil", heat: 1 }] },
    { hora: "10:30 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "principiantes-femenil", heat: 1 }] },
    { hora: "10:40 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "principiantes-femenil", heat: 2 }] },
    { hora: "10:50 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "principiantes-femenil", heat: 3 }] },
    { hora: "11:03 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "principiantes-varonil", heat: 1 }] },
    { hora: "11:13 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "principiantes-varonil", heat: 2 }] },
    { hora: "11:23 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "principiantes-varonil", heat: 3 }] },
    { hora: "11:36 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "intermedios-femenil", heat: 1 }, { categoria: "avanzados-femenil", heat: 1 }] },
    { hora: "11:49 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "intermedios-varonil", heat: 1 }] },
    { hora: "11:59 AM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "intermedios-varonil", heat: 2 }] },
    { hora: "12:12 PM", wod: "apofis", escenario: "Escenario único", grupos: [{ categoria: "avanzados-varonil", heat: 1 }] },
  ],
};
