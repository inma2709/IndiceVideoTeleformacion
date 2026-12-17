
import type { Module, TrainingUnit } from '../types/course';

export const trainingUnits: TrainingUnit[] = [

  // ==========================================
  // UF1302 - HTML
  // ==========================================

  {
    slug: 'uf1302',
    code: 'UF1302',
    title: 'Creación de páginas web con el lenguaje de marcas',
    hours: 80,
    accent: 'green',

    units: [

      // UD1 - LOS LENGUAJES DE MARCAS

      {
        slug: 'ud1',
        title: 'Los lenguajes de marcas',
        activities: 12,

        resources: [

          // ACTIVIDADES 4 Y 5

          {
            id: 'actividad-4-5',
            activities: [4, 5],
            title: 'Texto preformateado y fórmulas',

            description:
              'Aplica etiquetas para presentar texto preformateado, subíndices y superíndices.',

            videos: [
              {
                title: 'Texto preformateado y fórmulas',
                url: 'https://youtu.be/c9i8xLhy9jA'
              }
            ],

            manuals: [
              {
                title: 'Etiquetas y atributos',
                url: 'https://resumen-rho.vercel.app/temas/etiquetas-atributos/'
              }
            ],

            concepts: [
              'pre',
              'sup',
              'sub'
            ],

            tutorNote:
              'Visualiza el vídeo con Visual Studio Code abierto y practica al mismo tiempo. No es necesario memorizar todas las etiquetas antes de empezar.'
          },


          // RECURSO COMPLEMENTARIO: LISTAS

          {
            id: 'actividad-6',
            activities: [6],
            title: 'Listas en HTML',

            description:
              'Organiza información mediante listas ordenadas, no ordenadas y de definición.',

            videos: [
              {
                title: 'Listas en HTML',
                url: 'https://youtu.be/_5AoVZ_-yLg'
              }
            ],

            manuals: [
              {
                title: 'Listas HTML',
                url: 'https://resumen-rho.vercel.app/temas/listas/'
              }
            ],

            concepts: [
              'ul',
              'ol',
              'li',
              'dl',
              'dt',
              'dd',
              'Listas anidadas'
            ]
          },


          // ACTIVIDADES 6, 7 Y 8

          {
            id: 'actividad-7-8',
            activities: [7, 8],
            title: 'Tablas en HTML',

            description:
              'Construye tablas estructuradas y accesibles paso a paso.',

            videos: [
              {
                title: 'Vídeo de apoyo sobre tablas 1',
                url: 'https://youtu.be/Ghfaf_79tRA'
              },
              {
                title: 'Vídeo de apoyo sobre tablas 2',
                url: 'https://youtu.be/k5DJd7DTs34'
              },
              {
                title: 'Vídeo de apoyo sobre tablas 3',
                url: 'https://youtu.be/nIN7O0aSlZg'
              }
            ],

            manuals: [
              {
                title: 'Tablas HTML',
                url: 'https://resumen-rho.vercel.app/temas/tablas/'
              }
            ],

            concepts: [
              'table',
              'tr',
              'td',
              'th',
              'caption',
              'colspan',
              'rowspan'
            ],

            tutorNote:
              'Realiza las actividades en orden y comprueba los resultados en el navegador.'
          },


          // ACTIVIDAD 9

          {
            id: 'actividad-9',
            activities: [9],
            title: 'Enlaces y anclas',

            description:
              'Crea enlaces internos, externos y rutas para navegar por una web.',

            videos: [
              {
                title: 'Enlaces y anclas',
                url: 'https://youtu.be/zzD2LIj6mTk'
              }
            ],

            manuals: [
              {
                title: 'Enlaces y rutas',
                url: 'https://resumen-rho.vercel.app/temas/enlaces-rutas/'
              }
            ],

            concepts: [
              'Etiqueta a',
              'Atributo href',
              'Atributo target',
              'Identificadores y anclas',
              'Rutas absolutas y relativas',
              'Enlaces internos y externos'
            ]
          },


          // ACTIVIDAD 10

          {
            id: 'actividad-10',
            activities: [10],
            title: 'Frameset y frame',

            description:
              'Conoce cómo se estructuraban algunas páginas web antes de HTML5.',

            videos: [
              {
                title: 'Frameset y frame',
                url: 'https://youtu.be/jLCIVwAyPhM'
              }
            ],

            concepts: [
              'frameset',
              'frame',
              'Código heredado'
            ],

            downloads: [
              {
                title: 'Actividad 10: frameset y frame',
                url: '/ejercicio10.zip'
              }
            ],

            tutorNote:
              'Descarga la actividad, revísala y súbela al apartado correspondiente del campus. Los frames son importantes para reconocer código antiguo de HTML4; actualmente, las técnicas de CSS han sustituido esta forma de estructurar las páginas.'
          },


          // ACTIVIDAD 11

          {
            id: 'actividad-11',
            activities: [11],
            title: 'Capas y display inline-block',

            description:
              'Coloca dos cajas una al lado de la otra mediante HTML y CSS.',

            videos: [
              {
                title: 'Capas y display inline-block',
                url: 'https://youtu.be/sHNCKCabAgE'
              }
            ],

            concepts: [
              'div',
              'display: block',
              'display: inline-block',
              'width',
              'height',
              'margin',
              'padding',
              'background-color'
            ],

            tutorNote:
              'Experimenta modificando las dimensiones, colores y márgenes de las cajas para comprender el funcionamiento de las propiedades CSS.'
          },


          // ACTIVIDAD 12

          {
            id: 'actividad-12',
            activities: [12],
            title: 'Usabilidad y mapa web',

            description:
              'Crea un mapa web que represente la estructura y organización de un sitio web.',

            videos: [
              {
                title: 'Usabilidad y mapa web',
                url: 'https://youtu.be/CSb2r95SCG4'
              }
            ],

            manuals: [
              {
                title: 'Recurso de consulta: usabilidad web',
                url: 'https://uf1843uxyaccesibilidad.vercel.app/usabilidad.html'
              }
            ],

            concepts: [
              'Usabilidad',
              'Arquitectura de la información',
              'Jerarquía de contenidos',
              'Navegación',
              'Mapa web'
            ],

            tutorNote:
              'Esta es la última actividad de la UD1, la unidad didáctica con mayor número de actividades del módulo. Una vez terminada, recuerda realizar el test de autoevaluación correspondiente.'
          }

        ]
      },


      // UD2 - IMÁGENES Y MULTIMEDIA

      {
        slug: 'ud2',
        title: 'Imágenes y elementos multimedia',
        activities: 5,
        resources: [
          {
            id: 'actividad-1',
            activities: [1],
            title: 'Actividad 1: imágenes y elementos multimedia',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 1',
                url: 'https://youtu.be/QUat4wq6zjo'
              }
            ],
            manuals: [
              {
                title: 'Recurso teórico: imágenes y multimedia',
                url: 'https://resumen-rho.vercel.app/temas/imagenes-multimedia/'
              }
            ]
          },
          {
            id: 'actividad-2',
            activities: [2],
            title: 'Actividad 2: imágenes y elementos multimedia',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 2',
                url: 'https://youtu.be/rfPNMGPjhNY'
              }
            ],
            manuals: [
              {
                title: 'Recurso teórico: imágenes y multimedia',
                url: 'https://resumen-rho.vercel.app/temas/imagenes-multimedia/'
              }
            ]
          },
          {
            id: 'actividad-3',
            activities: [3],
            title: 'Actividad 3: imágenes y elementos multimedia',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 3',
                url: 'https://youtu.be/Sc50hv_PJ9M'
              }
            ],
            manuals: [
              {
                title: 'Recurso teórico: imágenes y multimedia',
                url: 'https://resumen-rho.vercel.app/temas/imagenes-multimedia/'
              }
            ]
          },
          {
            id: 'actividad-4',
            activities: [4],
            title: 'Crear un mapa de imágenes',
            videos: [
              {
                title: 'Vídeo: crear un mapa de imágenes',
                url: 'https://youtu.be/5yZm8hP-pug'
              }
            ]
          },
          {
            id: 'actividad-5',
            activities: [5],
            title: 'Insertar música y vídeos',
            videos: [
              {
                title: 'Vídeo: insertar música y vídeos',
                url: 'https://youtu.be/2rxkhowa92E'
              }
            ],
            warning:
              'Aunque el vídeo de YouTube esté bien insertado, a veces puede no mostrarse por la política de privacidad. No te preocupes: revisa que hayas seguido los pasos del vídeo y continúa con la actividad.'
          }
        ]
      },


      // UD3 - ACCESIBILIDAD Y USABILIDAD

      {
        slug: 'ud3',
        title: 'Técnicas de accesibilidad y usabilidad',
        activities: 4,
        resources: [
          {
            id: 'accesibilidad-usabilidad',
            title: 'Accesibilidad y usabilidad',
            videos: [
              {
                title: 'Vídeo: accesibilidad y usabilidad',
                url: 'https://youtu.be/G_krlSC6t98'
              }
            ],
            manuals: [
              {
                title: 'Recurso de consulta: accesibilidad y usabilidad',
                url: 'https://uf1843uxyaccesibilidad.vercel.app/index.html'
              }
            ],
            warning:
              'HERA ya está obsoleta, por lo que no debes utilizarla para revisar la accesibilidad de tus páginas.',
            tutorNote:
              'Utiliza Lighthouse, la herramienta de Google integrada en las herramientas para desarrolladores de Chrome. Abre tu página en el navegador, pulsa F12, entra en la pestaña Lighthouse y genera el informe para comprobar aspectos de accesibilidad.'
          }
        ]
      },


      // UD4 - HERRAMIENTAS DE EDICIÓN

      {
        slug: 'ud4',
        title: 'Herramientas de edición web',
        activities: 3,
        resources: [
          {
            id: 'edicion-imagenes-web',
            title: 'Herramientas de edición de imágenes para web',
            videos: [
              {
                title: 'Vídeo: edición de imágenes para web',
                url: 'https://youtu.be/OASzfZNaCrY'
              }
            ],
            manuals: [
              {
                title: 'Ver la guía de herramientas de edición de imágenes',
                url: '/guia-herramientas-edicion-imagenes-uf1302.pdf'
              }
            ],
            downloads: [
              {
                title: 'Guía de herramientas de edición de imágenes para web',
                url: '/guia-herramientas-edicion-imagenes-uf1302.pdf'
              }
            ]
          }
        ]
      }

    ]
  },


  // ==========================================
  // UF1303 - CSS
  // ==========================================

  {
    slug: 'uf1303',
    code: 'UF1303',
    title: 'Elaboración de hojas de estilo',
    hours: 70,
    accent: 'ochre',

    units: [

      {
        slug: 'ud1',
        title: 'Hojas de estilo CSS',
        activities: 4,
        resources: [
          {
            id: 'actividad-1',
            activities: [1],
            title: 'Actividad 1: introducción a CSS',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 1',
                url: 'https://youtu.be/NzTOY3p5FGU'
              }
            ],
            manuals: [
              {
                title: 'Recurso teórico de CSS',
                url: 'https://resumencss.vercel.app/'
              }
            ]
          },
          {
            id: 'actividad-2',
            activities: [2],
            title: 'Actividad 2: selectores CSS',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 2',
                url: 'https://youtu.be/l9YOW8scT9s'
              }
            ],
            manuals: [
              {
                title: 'Recurso teórico: selectores CSS',
                url: 'https://resumencss.vercel.app/selectores/'
              }
            ]
          },
          {
            id: 'actividad-3',
            activities: [3],
            title: 'Enlaces, pseudoclases y clases',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 3',
                url: 'https://studio.youtube.com/video/Oj880P7MJLE/edit'
              }
            ]
          },
          {
            id: 'actividad-4',
            activities: [4],
            title: 'Responsividad',
            manuals: [
              {
                title: 'Recurso teórico: diseño responsive',
                url: 'https://resumencss.vercel.app/responsive/'
              }
            ]
          }
        ]
      },

      {
        slug: 'ud2',
        title: 'Diseño de páginas web con CSS',
        activities: 2,
        resources: [
          {
            id: 'reset-css',
            title: 'Archivo reset.css para las actividades 4 y 5',
            videos: [
              {
                title: 'Vídeo de apoyo: reset CSS',
                url: 'https://youtu.be/OpTPutLLHEE'
              }
            ],
            downloads: [
              {
                title: 'Archivo reset.css',
                url: '/reset.css'
              }
            ],
            tutorNote:
              'Puedes usar este archivo reset.css si lo necesitas. Está permitido enviar el mismo archivo en las actividades 4 y 5.'
          }
        ]
      }

    ]
  },


  // ==========================================
  // UF1304 - FORMULARIOS Y PLANTILLAS
  // ==========================================

  {
    slug: 'uf1304',
    code: 'UF1304',
    title: 'Elaboración de formularios y plantillas',
    hours: 60,
    accent: 'green',

    units: [

      {
        slug: 'ud1',
        title: 'Formularios web',
        activities: 4,
        resources: [
          {
            id: 'actividad-1',
            activities: [1],
            title: 'Actividad 1: etiquetas básicas de formularios',
            description:
              'Actividad teórica: enumera cuatro o cinco etiquetas básicas de formularios.',
            manuals: [
              {
                title: 'Recurso teórico: formularios HTML',
                url: 'https://resumen-rho.vercel.app/temas/formularios/'
              }
            ]
          },
          {
            id: 'actividad-2',
            activities: [2],
            title: 'Actividad 2: formularios web',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 2',
                url: 'https://youtu.be/yzb_W_JyD9U'
              }
            ]
          },
          {
            id: 'actividad-3',
            activities: [3],
            title: 'Actividad 3: formularios web',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 3',
                url: 'https://youtu.be/umwC7eZHwgw'
              }
            ]
          },
          {
            id: 'actividad-4',
            activities: [4],
            title: 'Actividad 4: formularios web',
            videos: [
              {
                title: 'Vídeo de apoyo para la actividad 4',
                url: 'https://youtu.be/BO-4Ukr8qAU'
              }
            ]
          }
        ]
      },

      {
        slug: 'ud2',
        title: 'Plantillas web',
        activities: 3,
        resources: [
          {
            id: 'plantillas-web',
            title: 'Plantillas web',
            videos: [
              {
                title: 'Vídeo: plantillas web',
                url: 'https://youtu.be/VAfbF9YiXac'
              }
            ],
            manuals: [
              {
                title: 'Recurso teórico: plantillas web',
                url: 'https://resumen-rho.vercel.app/temas/plantillas/'
              }
            ]
          }
        ]
      }

    ]
  }

];


// ==========================================
// INFORMACIÓN GENERAL DEL MÓDULO
// ==========================================

export const moduleData: Module = {
  code: 'MF0950_2',
  title: 'Creación de páginas web con el lenguaje de marcas',
  certificate: 'IFCD110',
  trainingUnits
};


// ==========================================
// INDICADORES CALCULADOS AUTOMÁTICAMENTE
// ==========================================

const didacticUnits = trainingUnits.flatMap(
  (unit) => unit.units
);

export const moduleMetrics = {

  trainingUnits: trainingUnits.length,

  didacticUnits: didacticUnits.length,

  activities: didacticUnits.reduce(
    (total, unit) => total + unit.activities,
    0
  ),

  selfAssessmentTests: didacticUnits.length,

  finalTests: trainingUnits.length,

  hours: trainingUnits.reduce(
    (total, unit) => total + unit.hours,
    0
  )

};


// ==========================================
// FUNCIONES DE CONSULTA
// ==========================================

export const getUnit = (uf: string) =>
  trainingUnits.find((unit) => unit.slug === uf)!;

export const getDidacticUnit = (uf: string, ud: string) =>
  getUnit(uf).units.find((unit) => unit.slug === ud)!;
