export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  color: string;
  content: {
    type: 'paragraph' | 'heading' | 'list' | 'highlight' | 'analogy' | 'table' | 'note';
    content?: string;
    items?: string[];
    title?: string;
    rows?: { concept: string; digital: string; explanation: string }[];
  }[];
  quiz: Question[];
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Capítulo 1",
    subtitle: "Bit, bytes y comunicación",
    image: "/chapter1-bits.jpg",
    color: "from-cyan-500 to-blue-600",
    content: [
      {
        type: "heading",
        content: "El Bit y el Byte: El Lenguaje de la Computadora"
      },
      {
        type: "paragraph",
        content: "La comunicación y el procesamiento de la información en una computadora se basan en el sistema binario. Las computadoras tienen su propio lenguaje, no entienden las palabras tal como nosotros, para ellas, todo son unos y ceros, que se transmiten como una onda eléctrica entre sus circuitos."
      },
      {
        type: "highlight",
        content: "El texto se traduce letra a letra en grupos de 8 bits, que forman un byte, y este se transmite entre computadores o circuitos. Estos bytes pueden guardarse en memoria o disco y luego, si es necesario, el sistema traduce la información para que sea legible en lenguaje humano."
      },
      {
        type: "note",
        content: "💡 **Ejemplo visual:** Aunque nosotros vemos la misma letra, la computadora interpreta impulsos eléctricos distintos dependiendo de si es mayúscula o minúscula:"
      },
      {
        type: "table",
        rows: [
          { concept: "Letra 'E' (Mayúscula)", digital: "01000101", explanation: "Representación binaria estándar ASCII 69" },
          { concept: "Letra 'e' (Minúscula)", digital: "01100101", explanation: "Representación binaria estándar ASCII 101" },
          { concept: "Carácter 'Espacio'", digital: "00100000", explanation: "¡Sí, el vacío también ocupa un byte de información!" }
        ]
      },
      {
        type: "heading",
        content: "Bit (Binary Digit)"
      },
      {
        type: "paragraph",
        content: "El bit es la unidad mínima de información digital."
      },
      {
        type: "list",
        items: [
          "Puede representar solo uno de dos valores: 0 (apagado o falso) o 1 (encendido o verdadero).",
          "El bit es el elemento esencial sobre el que se construyen todos los sistemas de comunicación y computación."
        ]
      },
      {
        type: "heading",
        content: "Byte"
      },
      {
        type: "paragraph",
        content: "El byte es la unidad de información de base utilizada en computación y telecomunicaciones."
      },
      {
        type: "list",
        items: [
          "Generalmente, un byte es un conjunto ordenado de ocho bits.",
          "Al agrupar 8 bits, el byte puede representar hasta 2⁸ = 256 combinaciones distintas (valores del 0 al 255).",
          "Esta capacidad permite codificar datos más complejos, como un solo carácter (una letra, un número o un símbolo), instrucciones o valores numéricos."
        ]
      },
      {
        type: "analogy",
        title: "Ejemplo de Velocidad",
        content: "Imagine que le envían un video cómico vía WhatsApp. Dicho video pesa 10 MB (Megabytes) y tarda dos o tres segundos en descargarse. Traducido a bits, la comunicación trasladó 10 × 8 × 1024 × 1024 = 83.8 millones de bits o Megabits (Mb) en esos pocos segundos."
      },
      {
        type: "highlight",
        content: "⚠️ **Diferencia clave de unidades:** La B mayúscula (**MB**) se usa para la capacidad de almacenamiento (Bytes), mientras que la b minúscula (**Mb/s**) se usa para la velocidad de transmisión de datos (bits por segundo)."
      },
      {
        type: "heading",
        content: "¿Cómo se Comunican las Computadoras?"
      },
      {
        type: "paragraph",
        content: "Las computadoras se comunican y almacenan datos a través del lenguaje binario."
      },
      {
        type: "list",
        items: [
          "Codificación Binaria: Toda la información, ya sea un texto, una imagen o una instrucción de programa, se codifica como una serie de 0s y 1s (una secuencia de bits) para que el dispositivo pueda entenderla.",
          "Almacenamiento: Una computadora almacena estos datos codificados en bits dentro de celdas de memoria electrónica. El procesador puede leer y escribir en estas celdas para procesar y recuperar la información.",
          "Velocidad de Datos: La rapidez con que la información se transmite se mide en la tasa de bits (o velocidad de datos), que indica cuántos bits se pueden transmitir por segundo (por ejemplo, megabits por segundo - Mbit/s)."
        ]
      },
      {
        type: "note",
        content: "📋 Estos bits se agrupan en bytes y luego se empaquetan para ser enviados entre sistemas o entre dispositivos. Estas comunicaciones están gobernadas por protocolos y estándares que los aparatos siguen para entenderse."
      },
      {
        type: "analogy",
        title: "Reglas de Conversación",
        content: "Para efectos de nuestro curso, vamos a entender que dichos protocolos y estándares regulan las reglas de la conversación. Podríamos ejemplificarlos como el lenguaje, la velocidad al hablar y el volumen de la voz. Si al iniciar una conversación una de las personas habla un idioma distinto, muy rápido o suave, podría entorpecer la comunicación. Las computadoras también necesitan ponerse de acuerdo en el cómo se van a comunicar."
      },
      {
        type: "heading",
        content: "Analogía: La Carta vs. La Comunicación Digital"
      },
      {
        type: "paragraph",
        content: "Para englobar toda la información vista, comparemos las comunicaciones de computadoras con una comunicación vía carta:"
      },
      {
        type: "table",
        rows: [
          { concept: "Cada trazo de tinta o Cada letra individual", digital: "Bit (0 o 1)", explanation: "Es la unidad mínima de información. No tiene significado por sí misma, pero es el componente base." },
          { concept: "Una Palabra", digital: "Byte (8 bits)", explanation: "Es la unidad básica con significado. Una palabra (o un byte) representa un carácter o un valor específico que el sistema puede entender." },
          { concept: "El Contenido de la Carta", digital: "El Mensaje / Datos", explanation: "La información total que se desea enviar (un texto, una imagen, un archivo)." },
          { concept: "El Sobre", digital: "El Paquete o Trama de Red", explanation: "Es la envoltura que agrupa los bytes. El sobre contiene la dirección de destino y la dirección de origen (información de los protocolos) que le dice a la computadora a dónde debe ir la información." },
          { concept: "El Servicio Postal", digital: "La Red (Internet, Ethernet)", explanation: "Es el medio por donde se transmite el paquete (el sobre) de un lugar a otro." },
          { concept: "El Acto de Enviar la Carta", digital: "Comunicación", explanation: "La acción de transferir información. Puede ser unidireccional (enviar un paquete de datos) o bidireccional (solicitar una página web y recibir la respuesta)." }
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Cuál es la unidad mínima de información digital?",
        options: ["Byte", "Bit", "Kilobyte", "Megabyte"],
        correctAnswer: 1,
        explanation: "El bit (Binary Digit) es la unidad mínima de información digital, que puede representar solo 0 o 1."
      },
      {
        id: 2,
        question: "¿Cuántos bits forman un byte?",
        options: ["4 bits", "8 bits", "16 bits", "32 bits"],
        correctAnswer: 1,
        explanation: "Un byte generalmente es un conjunto ordenado de 8 bits, permitiendo 256 combinaciones distintas."
      },
      {
        id: 3,
        question: "¿Qué diferencia hay entre MB y Mb?",
        options: [
          "No hay diferencia, son lo mismo",
          "MB es para almacenamiento (Bytes), Mb es para velocidad de transmisión (bits)",
          "MB es más grande que Mb",
          "MB se usa solo para videos, Mb para imágenes"
        ],
        correctAnswer: 1,
        explanation: "La B mayúscula (MB) se usa para capacidad de almacenamiento (Bytes), mientras que la b minúscula (Mb) se usa para velocidad de transmisión de datos (bits por segundo)."
      },
      {
        id: 4,
        question: "En la analogía de la carta, ¿qué representa el 'sobre'?",
        options: ["El bit", "El byte", "El paquete o trama de red", "El mensaje"],
        correctAnswer: 2,
        explanation: "En la analogía, el sobre representa el paquete o trama de red, que contiene la dirección de destino y origen."
      }
    ]
  },
  {
    id: 2,
    title: "Capítulo 2",
    subtitle: "Datos",
    image: "/chapter2-datos.jpg",
    color: "from-blue-500 to-indigo-600",
    content: [
      {
        type: "heading",
        content: "¿Qué es un dato?"
      },
      {
        type: "paragraph",
        content: "La gestión de la información en una empresa se basa en la jerarquía que existe entre el Dato, la Información y el Conocimiento."
      },
      {
        type: "heading",
        content: "Definición de dato, información y conocimiento"
      },
      {
        type: "table",
        rows: [
          { concept: "Dato (Bruto)", digital: "'39.5'", explanation: "Un elemento primario sin significado por sí solo." },
          { concept: "Información (Contexto)", digital: "'La temperatura es 39.5°C'", explanation: "Dato procesado con un propósito útil." },
          { concept: "Conocimiento (Acción)", digital: "'El paciente tiene fiebre alta'", explanation: "Aplicación de la información con experiencia para decidir." }
        ]
      },
      {
        type: "list",
        items: [
          "Dato: Elementos brutos, crudos y primarios que por sí solos no tienen significado relevante.",
          "Información: Conjunto de datos procesados que tienen significado, contexto y propósito.",
          "Conocimiento: Aplicación de la información combinada con la experiencia y el juicio para la acción estratégica."
        ]
      },
      {
        type: "note",
        content: "🎯 Acotación: Piensa en la jerarquía como una pirámide: en la base están los datos (muchos, sin procesar), en el medio la información (datos con contexto) y en la cima el conocimiento (información aplicada con experiencia)."
      },
      {
        type: "heading",
        content: "Tipos de datos: públicos, privados, sensibles"
      },
      {
        type: "paragraph",
        content: "Las organizaciones clasifican los datos para determinar cómo deben protegerlos:"
      },
      {
        type: "list",
        items: [
          "Datos Públicos: Datos a los que cualquiera puede acceder, usar y distribuir sin restricciones. Ejemplos: Materiales de marketing, comunicados de prensa, obras de dominio público.",
          "Datos Sensibles (Confidenciales): Todos los datos que una organización protege del acceso no autorizado. Incluye los datos de propiedad exclusiva de la empresa y los datos privados de personas. Ejemplos: Todo lo privado y de propiedad exclusiva, recetas de productos, contratos con proveedores, etc.",
          "Datos Privados: Información sobre una persona y su vida privada que no debe divulgarse sin su autorización. Ejemplos: Información de identificación personal (PII) e información médica protegida (PHI)."
        ]
      },
      {
        type: "heading",
        content: "Subcategorías de Datos Privados/Sensibles"
      },
      {
        type: "list",
        items: [
          "Información de Identificación Personal (PII): Datos que se pueden usar para identificar a alguien. Ejemplos: fechas de nacimiento, direcciones, números de teléfono, números de identificación emitidos por el gobierno y fotos.",
          "Información Médica Protegida (PHI): Datos médicos que pueden identificar a una persona, como diagnósticos, resultados de exámenes o recetas.",
          "Datos de Propiedad Exclusiva: Datos que pertenecen o son generados por la organización y son confidenciales, dando una ventaja competitiva. Ejemplos: secretos comerciales, investigación y desarrollo de productos, planes de productos, código fuente."
        ]
      },
      {
        type: "heading",
        content: "¿Por qué son importantes los datos en la empresa?"
      },
      {
        type: "paragraph",
        content: "Los datos permiten a las organizaciones transformar la información en conocimiento aplicable para predecir comportamientos, optimizar operaciones e impulsar la innovación, siendo esenciales para la toma de decisiones."
      },
      {
        type: "heading",
        content: "Impacto en operaciones, reputación y continuidad"
      },
      {
        type: "paragraph",
        content: "Si una organización no protege sus datos, las consecuencias pueden ser devastadoras:"
      },
      {
        type: "list",
        items: [
          "Impacto Financiero: Incluye sanciones, multas, tasas, acuerdos legales y los costos de las mejoras de seguridad.",
          "Impacto Operativo y Continuidad: La empresa debe detener las operaciones para investigar y restablecer los sistemas a los niveles normales. Esto afecta la continuidad del negocio y puede extenderse por meses.",
          "Impacto en la Reputación: Se genera por las críticas públicas sobre la falta de protección de los datos. Una reputación dañada reduce la confianza de los clientes, quienes pueden llevar sus negocios a otra parte, y puede llevar a socios a cortar lazos."
        ]
      },
      {
        type: "analogy",
        title: "Caso Real: Filtración de Equifax (2017)",
        content: "Los atacantes robaron datos críticos (nombres, números de seguridad social, y tarjetas de pago) de al menos 147 millones de consumidores. Consecuencia Financiera: Equifax accedió a pagar hasta $425 millones de dólares en acuerdos legales y mejoras de seguridad. Consecuencia Reputacional: Fue criticada en los medios por el prolongado retraso en informar la filtración y por la deficiente asistencia a los consumidores afectados."
      },
      {
        type: "heading",
        content: "¿Quiénes quieren nuestros datos y por qué?"
      },
      {
        type: "paragraph",
        content: "Diversos actores están interesados en nuestros datos, y sus motivaciones varían desde obtener una ventaja comercial legítima hasta cometer delitos."
      },
      {
        type: "heading",
        content: "Mercadotecnia y publicidad"
      },
      {
        type: "paragraph",
        content: "Motivación: Predecir el comportamiento, personalizar ofertas y optimizar las operaciones comerciales. Las empresas analizan el Big Data para generar perfiles de clientes, identificar patrones de compra, y entender el comportamiento en línea (ej. qué publicaciones y productos le das 'me gusta' o a qué sitios accedes)."
      },
      {
        type: "note",
        content: "💡 Ejemplo tangible: Una tarjeta de beneficios que identifique a un comprador permite a la empresa trazar patrones de compra y saber cuántos clientes compran un determinado producto y con qué frecuencia, optimizando así sus procesos de inventario."
      },
      {
        type: "heading",
        content: "Cibercriminales"
      },
      {
        type: "paragraph",
        content: "Los atacantes se mueven principalmente por motivos económicos o ideológicos:"
      },
      {
        type: "list",
        items: [
          "Cibercriminales: Motivación económica (Robo y extorsión). Riesgo: Estafas (phishing), suplantación de identidad y acceso a sistemas.",
          "Espionaje: Motivación de ventaja estratégica (obtener secretos). Riesgo: Robo de propiedad intelectual, datos de clientes o estrategias comerciales.",
          "Hacktivismo: Motivación política o social (exponer una causa). Riesgo: Filtración de información sensible (leaks) o doxing (exposición de información personal) para dañar la reputación de un objetivo."
        ]
      },
      {
        type: "highlight",
        content: "⚠️ Venta de datos en mercados ilegales: Cuando los datos robados (como números de tarjetas o números de identificación) no se usan directamente, se convierten en mercancía de alto valor en mercados ilegales en internet, a menudo ubicados en la Deep Web. Estos datos alimentan el ciclo de fraude y la suplantación de identidad."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Qué es un dato?",
        options: [
          "Información procesada con contexto",
          "Elementos brutos y primarios sin significado por sí solos",
          "Conocimiento aplicado con experiencia",
          "Decisiones estratégicas de la empresa"
        ],
        correctAnswer: 1,
        explanation: "Un dato son los elementos brutos, crudos y primarios que por sí solos no tienen significado ni son relevantes para la toma de decisiones."
      },
      {
        id: 2,
        question: "¿Cuál es la diferencia entre datos privados y datos sensibles?",
        options: [
          "No hay diferencia, son lo mismo",
          "Los datos privados son de personas, los sensibles incluyen también datos de propiedad exclusiva de la empresa",
          "Los datos sensibles son públicos",
          "Los datos privados son solo médicos"
        ],
        correctAnswer: 1,
        explanation: "Los datos privados son información sobre una persona, mientras que los datos sensibles incluyen tanto datos privados de personas como datos de propiedad exclusiva de la empresa."
      },
      {
        id: 3,
        question: "¿Qué significa PII?",
        options: [
          "Private Internet Information",
          "Personally Identifiable Information (Información de Identificación Personal)",
          "Protected Internal Information",
          "Personal Internet Identity"
        ],
        correctAnswer: 1,
        explanation: "PII significa Personally Identifiable Information (Información de Identificación Personal), datos que se pueden usar para identificar a alguien."
      },
      {
        id: 4,
        question: "¿Cuánto tuvo que pagar Equifax por su filtración de datos en 2017?",
        options: [
          "$10 millones",
          "$100 millones",
          "Hasta $425 millones",
          "$1 billón"
        ],
        correctAnswer: 2,
        explanation: "Equifax accedió a pagar hasta $425 millones de dólares en acuerdos legales y mejoras de seguridad tras la filtración que afectó a 147 millones de consumidores."
      }
    ]
  },
  {
    id: 3,
    title: "Capítulo 3",
    subtitle: "Internet",
    image: "/chapter3-internet.jpg",
    color: "from-indigo-500 to-purple-600",
    content: [
      {
        type: "heading",
        content: "¿Qué es y cómo funciona Internet?"
      },
      {
        type: "highlight",
        content: "Internet es una red de redes. Es una enorme y extensa colección de redes que se conectan entre sí. De hecho, podría decirse que la palabra 'Internet' proviene de los términos interconectadas y redes en inglés."
      },
      {
        type: "paragraph",
        content: "Ya que los ordenadores se conectan entre sí dentro de las redes y estas redes también se conectan entre sí, un ordenador puede comunicarse con otro ordenador de una red lejana gracias a Internet. Esto permite intercambiar rápidamente información entre ordenadores de todo el mundo."
      },
      {
        type: "paragraph",
        content: "Los ordenadores se conectan entre sí y a Internet mediante cables, ondas de radio y otros tipos de infraestructura de red. Todos los datos que se envían por Internet se traducen en pulsos de luz o electricidad, también conocidos como 'bits', que luego interpreta el ordenador receptor. Los cables y ondas de radio dirigen estos bits a la velocidad de la luz. Cuantos más bits puedan pasar por cables al mismo tiempo, más rápido funcionará Internet."
      },
      {
        type: "heading",
        content: "Red informática"
      },
      {
        type: "paragraph",
        content: "Una red informática es un sistema de dispositivos informáticos interconectados (que van desde entornos tradicionales hasta entornos basados en la nube) que se comunican y comparten recursos entre sí."
      },
      {
        type: "note",
        content: "🏠 Desde el punto de vista casero: En nuestras casas tenemos un módem o router perteneciente al ISP (proveedor de servicios de internet). Este router 'reparte' el internet dentro de nuestra casa."
      },
      {
        type: "heading",
        content: "Direcciones IP"
      },
      {
        type: "paragraph",
        content: "El router proporciona a cada dispositivo (TV, celular, laptop, etc.) una IP que es un número. En las redes caseras casi siempre es algo como 192.168.1.X, donde la X es un número entre 2 y 254 que cambia en cada dispositivo y actúa como el nombre del dispositivo en la red. Debe ser distinto para cada aparato."
      },
      {
        type: "highlight",
        content: "💡 Una vez asignadas estas direcciones, el dispositivo es capaz de comunicarse con el router y este a su vez, redirige esta comunicación hacia internet o a otro dispositivo."
      },
      {
        type: "heading",
        content: "Cliente-Servidor"
      },
      {
        type: "paragraph",
        content: "Un servidor es un aparato, dispositivo que brinda un servicio. Por ejemplo, el router es un servidor DHCP, este servicio es el que asigna automáticamente las IPs (nombres) a cada terminal dentro de la red. Un cliente es cualquier cosa que se conecte y consuma este servicio."
      },
      {
        type: "analogy",
        title: "Ejemplo claro: Netflix",
        content: "El televisor, celular, Tablet, Chromecast, etc. que se conecta al servicio es un cliente y el servidor está, en este caso, en la nube."
      },
      {
        type: "heading",
        content: "Conceptos importantes"
      },
      {
        type: "list",
        items: [
          "Host: Es cualquier cosa conectada a una red, puede ser cliente o servidor.",
          "LAN (Local Area Network): Es una red restringida a un área pequeña, sea una casa, empresa o universidad.",
          "WLAN: Es una LAN inalámbrica.",
          "La interconexión de todas estas LANs es la que forma internet."
        ]
      },
      {
        type: "heading",
        content: "IP Pública vs IP Privada"
      },
      {
        type: "paragraph",
        content: "Dentro de la LAN se usan IPs privadas únicas que identifican a cada dispositivo. En internet pasa lo mismo: podemos imaginar el mundo entero como una LAN y cada servicio de internet como un host. A cada casa o empresa se le otorga una IP pública única que diferencia este servicio del resto de servicios en el mundo."
      },
      {
        type: "note",
        content: "🔍 Si visitas https://www.whatismyip.com/es/, podrás ver cuál es tu IP pública en internet. Estas IPs suelen ser variables en los servicios caseros y fijas en los corporativos."
      },
      {
        type: "highlight",
        content: "⚠️ Es importante mencionar que saber la IP pública de alguien puede permitir a delincuentes realizar ataques contra esa IP."
      },
      {
        type: "heading",
        content: "DNS: Domain Name Server"
      },
      {
        type: "paragraph",
        content: "El DNS (servidor de nombre de dominios) es el servicio que nos permite acceder al internet usando lenguaje natural, o sea, los nombres de las webs y no tener que usar sus IPs, lo que sería imposible de recordar."
      },
      {
        type: "paragraph",
        content: "Una URL (Uniform Resource Locator, o Localizador Uniforme de Recursos) es una dirección web que identifica un recurso específico en Internet, como una página web, una imagen o un documento, por ejemplo: www.yahoo.com"
      },
      {
        type: "analogy",
        title: "El DNS es como la agenda de tu teléfono",
        content: "Imagina que quieres llamar a Juan. No marcas su número de memoria, buscas 'Juan' en tu lista de contactos. El DNS hace lo mismo: tú escribes 'google.com' en el navegador, y el DNS marca el número '142.250.190.46' para conectarte automáticamente."
      },
      {
        type: "heading",
        content: "Resumen"
      },
      {
        type: "list",
        items: [
          "Una red es un grupo de dispositivos que se interconectan entre sí y pueden intercambiar información o servicios.",
          "Dentro de la LAN se usan IPs privadas únicas que identifican a cada dispositivo.",
          "El internet es una gran red que interconecta todas las redes mundiales e identifica a los servicios brindados por un ISP con una IP pública única.",
          "El DNS traduce estas IPs públicas de distintos servicios en URL, las cuales los humanos sí somos capaces de recordar y digitar en un navegador."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Qué significa que Internet es una 'red de redes'?",
        options: [
          "Que hay muchas redes separadas",
          "Que es una colección de redes que se conectan entre sí",
          "Que solo conecta computadoras",
          "Que es una red inalámbrica"
        ],
        correctAnswer: 1,
        explanation: "Internet es una enorme colección de redes que se conectan entre sí, permitiendo que ordenadores de redes diferentes puedan comunicarse."
      },
      {
        id: 2,
        question: "¿Qué es una dirección IP?",
        options: [
          "Un nombre de usuario",
          "Un número que identifica un dispositivo en la red",
          "Una contraseña de red",
          "Un tipo de cable de red"
        ],
        correctAnswer: 1,
        explanation: "Una IP es un número que identifica un dispositivo en la red, actuando como su 'nombre' o dirección única."
      },
      {
        id: 3,
        question: "¿Qué hace el DNS?",
        options: [
          "Protege la red de virus",
          "Traduce nombres de dominio (URLs) a direcciones IP",
          "Asigna IPs automáticamente",
          "Conecta dispositivos a la red"
        ],
        correctAnswer: 1,
        explanation: "El DNS (Domain Name Server) traduce las URLs que los humanos podemos recordar (como google.com) a las direcciones IP que las computadoras usan para comunicarse."
      },
      {
        id: 4,
        question: "¿Cuál es la diferencia entre IP privada e IP pública?",
        options: [
          "No hay diferencia",
          "La privada identifica dispositivos dentro de una LAN, la pública identifica servicios en internet",
          "La privada es más segura que la pública",
          "La pública solo se usa en empresas"
        ],
        correctAnswer: 1,
        explanation: "La IP privada identifica dispositivos dentro de una red local (LAN), mientras que la IP pública identifica servicios en internet y es única a nivel mundial."
      }
    ]
  },
  {
    id: 4,
    title: "Capítulo 4",
    subtitle: "Nube o Cloud",
    image: "/chapter4-nube.jpg",
    color: "from-sky-400 to-blue-500",
    content: [
      {
        type: "heading",
        content: "¿Qué es la nube?"
      },
      {
        type: "paragraph",
        content: "El término 'nube' se ha popularizado desde hace algunos años para describir servicios que se obtienen desde internet, pero ¿qué es la nube? Para entenderlo, volvamos al concepto cliente-servidor."
      },
      {
        type: "analogy",
        title: "Analogía de la música",
        content: "Imagínate tu música. Antes tenías que comprar un CD o guardar archivos MP3 en tu disco duro (un servidor local o en tus 'instalaciones'). Ahora, pagas una suscripción y escuchas millones de canciones desde cualquier lugar con una aplicación, sin tener que descargar nada. Toda esa música y la potencia para reproducirla están en 'la nube'."
      },
      {
        type: "paragraph",
        content: "Cuando iniciaba la era digital, las redes eran pequeñas y apenas se compartían recursos. Una pequeña oficina tenía un servidor donde almacenaba un sistema y compartía datos o servicios y una impresora, y todos los clientes tomaban y guardaban información de este o imprimían mediante red."
      },
      {
        type: "paragraph",
        content: "Conforme se hizo más común tener computadoras y manejar volúmenes de datos mucho mayores, los requerimientos de hardware (equipo informático) se fue haciendo mayor. Ya no alcanzaban los discos duros instalados en un servidor o la memoria RAM y el CPU no era suficiente para desarrollar todos los procesos, así que nacieron los Datacenter."
      },
      {
        type: "note",
        content: "🏢 Cuando la capacidad de los servidores locales se empezó a ver sobrepasada por la demanda de servicios de sus clientes, nacieron los modelos de alquiler de cómputo en empresas como Microsoft con Azure, Amazon con AWS, Digital Ocean, Oracle y otros."
      },
      {
        type: "paragraph",
        content: "Se crearon enormes centros de datos y alquilan su poder de computo a terceros. Así, al usar un servicio como Teams y enviar un mensaje, nuestro celular o computador no se conecta a un servidor dentro de las instalaciones centrales de Microsoft, sino a uno de sus centros de datos, normalmente al que tenga la latencia más baja desde nuestra ubicación."
      },
      {
        type: "heading",
        content: "¿Qué es la latencia?"
      },
      {
        type: "paragraph",
        content: "La latencia se refiere al tiempo que tarda la información en ir desde nuestro dispositivo al servidor y volver. No siempre el Datacenter más cercano presenta la menor latencia respecto a una ubicación, que ya también depende del ancho de banda disponible y del número de solicitudes entrantes."
      },
      {
        type: "analogy",
        title: "Analogía del Pedido a Domicilio",
        content: "Piensa en la latencia como el tiempo que tarda un pedido de comida en llegar a tu casa: 1) Tu envío de información es tu pedido. 2) El Centro de Datos es la cocina. 3) La latencia es el tiempo que tarda la información en ir de tu dispositivo a la cocina y volver con la respuesta."
      },
      {
        type: "heading",
        content: "Modelos de Servicio: La analogía de la Pizza"
      },
      {
        type: "table",
        rows: [
          { concept: "SaaS (Software)", digital: "Como comer en restaurante", explanation: "Tú solo te sientas y consumes el servicio (ej. Gmail, Netflix)." },
          { concept: "PaaS (Plataforma)", digital: "Como pedir pizza a domicilio", explanation: "Ellos ponen la comida, tú pones la mesa y los cubiertos (ej. Azure SQL)." },
          { concept: "IaaS (Infraestructura)", digital: "Como cocinar en tu propia cocina", explanation: "Ellos te dan el horno (servidor), pero tú compras y cocinas todo (ej. AWS EC2)." }
        ]
      },
      {
        type: "heading",
        content: "Tipos de modelos de implementación de computación en la nube"
      },
      {
        type: "list",
        items: [
          "Nube pública: Se ejecutan mediante proveedores de servicios en la nube externos. Ofrecen recursos de procesamiento, almacenamiento y red a través de Internet, permitiendo que las empresas accedan a recursos compartidos bajo demanda.",
          "Nube privada: La compila, administra y posee una sola organización y se alojan de forma privada en sus propios centros de datos ('local' o 'en las instalaciones'). Proporcionan mayor control, seguridad y administración de datos.",
          "Nube híbrida: Combina modelos de nube pública y privada, permitiendo a las empresas aprovechar los servicios de nube pública y mantener las capacidades de seguridad y cumplimiento de las arquitecturas de nube privada."
        ]
      },
      {
        type: "heading",
        content: "Ventajas de la computación en la nube"
      },
      {
        type: "list",
        items: [
          "Es flexible: Las empresas y sus usuarios pueden acceder a los servicios de la nube desde cualquier lugar con una conexión a Internet para escalar servicios según sea necesario.",
          "Es eficiente: Las empresas pueden desarrollar nuevas aplicaciones y ponerlas a producir rápidamente sin preocuparse por la infraestructura subyacente.",
          "Ofrece valor estratégico: Los proveedores de servicios en la nube se mantienen al tanto de las innovaciones más recientes y las ofrecen como servicios a los clientes.",
          "Es segura: La seguridad de la computación en la nube se reconoce como más sólida en comparación con los centros de datos empresariales, debido a la profundidad y amplitud de los mecanismos de seguridad que implementan los proveedores."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Qué es la nube en términos simples?",
        options: [
          "Un lugar físico en el cielo",
          "Servicios que se obtienen desde internet, alojados en centros de datos",
          "Un tipo de computadora especial",
          "Una red privada de empresa"
        ],
        correctAnswer: 1,
        explanation: "La nube son servicios que se obtienen desde internet, alojados en grandes centros de datos de proveedores como Microsoft Azure, AWS, etc."
      },
      {
        id: 2,
        question: "¿Qué es la latencia?",
        options: [
          "La capacidad de almacenamiento",
          "El tiempo que tarda la información en ir del dispositivo al servidor y volver",
          "La velocidad de descarga",
          "El número de usuarios conectados"
        ],
        correctAnswer: 1,
        explanation: "La latencia es el tiempo que tarda la información en ir desde nuestro dispositivo al servidor y volver."
      },
      {
        id: 3,
        question: "¿Cuál de estos es un ejemplo de SaaS?",
        options: [
          "Comprar un servidor físico",
          "Usar Gmail o Microsoft 365",
          "Configurar una red virtual",
          "Instalar un sistema operativo"
        ],
        correctAnswer: 1,
        explanation: "Gmail y Microsoft 365 son ejemplos de Software como Servicio (SaaS), donde el proveedor administra toda la infraestructura y el software."
      },
      {
        id: 4,
        question: "¿Cuál es la ventaja principal de la nube híbrida?",
        options: [
          "Es más barata que todas las demás",
          "Combina lo mejor de la nube pública y privada",
          "No necesita conexión a internet",
          "Es solo para grandes empresas"
        ],
        correctAnswer: 1,
        explanation: "La nube híbrida combina modelos de nube pública y privada, permitiendo aprovechar los servicios de nube pública y mantener las capacidades de seguridad de la nube privada."
      }
    ]
  },
  {
    id: 5,
    title: "Capítulo 5",
    subtitle: "Ciberseguridad",
    image: "/chapter5-ciberseguridad.jpg",
    color: "from-emerald-500 to-teal-600",
    content: [
      {
        type: "heading",
        content: "¿Qué es la Ciberseguridad?"
      },
      {
        type: "analogy",
        title: "Más que computadoras: Protegiendo nuestro entorno digital",
        content: "Imagina que la ciberseguridad es como el sistema de seguridad de un edificio inteligente. No se trata solo de poner una cerradura en la puerta principal; es el conjunto de cámaras, guardias, reglas de acceso y alarmas que trabajan en equipo para que las personas correctas entren y los 'amigos de lo ajeno' se queden fuera."
      },
      {
        type: "paragraph",
        content: "En el mundo profesional, la ciberseguridad es la práctica de proteger nuestras herramientas digitales (laptops, celulares, redes y datos) de ataques maliciosos o errores que puedan poner en riesgo el trabajo de todos."
      },
      {
        type: "heading",
        content: "Los tres pilares: La Triada 'CIA'"
      },
      {
        type: "paragraph",
        content: "Para que nuestra empresa funcione sin sobresaltos, nos basamos en tres principios fundamentales. Piensa en ellos como las patas de una silla; si falta una, todo se cae:"
      },
      {
        type: "table",
        rows: [
          { concept: "Confidencialidad", digital: "Solo lectura autorizada", explanation: "Ejemplo de fallo: Un correo enviado a la persona equivocada." },
          { concept: "Integridad", digital: "Datos sin alterar", explanation: "Ejemplo de fallo: Un virus que cambia los números de una cuenta bancaria." },
          { concept: "Disponibilidad", digital: "Sistemas siempre listos", explanation: "Ejemplo de fallo: Un corte de luz que apaga el servidor central." }
        ]
      },
      {
        type: "note",
        content: "🔐 Acotación: La Triada CIA (Confidencialidad, Integridad, Disponibilidad) es el fundamento de toda estrategia de seguridad de la información. Cada control de seguridad implementado busca proteger al menos uno de estos tres pilares."
      },
      {
        type: "heading",
        content: "¿Dónde aplicamos esta seguridad?"
      },
      {
        type: "list",
        items: [
          "Seguridad de la Red: Es como las autopistas y calles por donde viaja nuestra información. Usamos 'peajes' o muros (llamados Firewalls) para revisar quién entra y sale de nuestra conexión wi-fi o por cable.",
          "Seguridad de Dispositivos (Endpoints): Son tus herramientas de mano: la laptop, la tablet o el celular. Protegerlos es como tener un guardaespaldas personal (antivirus) para cada dispositivo que usas.",
          "Seguridad en la Nube: Hoy guardamos mucho trabajo en 'la nube' (como AWS o Google Drive). Esto es como alquilar una caja fuerte en un banco externo; el banco pone la estructura, pero nosotros somos responsables de quién tiene la llave y cómo cerramos la puerta.",
          "Seguridad de los Datos: Esta es la joya de la corona. Se trata de proteger la información en sí misma, esté donde esté, mediante copias de seguridad (backups) y 'candados digitales' (cifrado) para que, si alguien la roba, no pueda leerla."
        ]
      },
      {
        type: "heading",
        content: "Ejemplos de nuestra vida diaria en la oficina"
      },
      {
        type: "heading",
        content: "Para mantener el secreto (Confidencialidad)"
      },
      {
        type: "list",
        items: [
          "El 'Doble Candado' (MFA): No basta con una contraseña. Usamos un segundo código en el móvil, como cuando el banco te pide un código SMS para autorizar una compra.",
          "Escritorio Limpio: Al igual que no dejarías tu cartera abierta sobre la mesa al irte a almorzar, bloqueamos la sesión de la computadora cada vez que nos levantamos del asiento."
        ]
      },
      {
        type: "heading",
        content: "Para asegurar la verdad (Integridad)"
      },
      {
        type: "list",
        items: [
          "Huellas Digitales (Hashes): Usamos tecnología que funciona como un sello de lacre en un sobre; si alguien lo abre o cambia algo, el sello se rompe y nos damos cuenta de inmediato.",
          "¿Quién hizo qué? (Logs): Llevamos un registro de cambios, similar a un libro de actas, para saber quién modificó un documento y poder volver atrás si hay un error."
        ]
      },
      {
        type: "heading",
        content: "Para que nada se detenga (Disponibilidad)"
      },
      {
        type: "list",
        items: [
          "La 'Rueda de Repuesto' (Redundancia): Al igual que un coche lleva una llanta extra, tenemos servidores duplicados. Si uno falla, el otro entra en acción automáticamente para que no dejes de trabajar.",
          "Copias de Seguridad: Hacemos respaldos periódicos, como tener una fotocopia de tus documentos importantes guardada en un lugar seguro por si pierdes los originales."
        ]
      },
      {
        type: "highlight",
        content: "💡 Reflexión final: Aunque la tecnología parece compleja, el objetivo es simple: proteger nuestro trabajo y nuestra información personal. La ciberseguridad es una responsabilidad compartida; nosotros ponemos las herramientas, pero tú eres el guardián más importante."
      },
      {
        type: "note",
        content: "📚 La ciberseguridad es una rama de la Seguridad de la Información. Esta se centra en activos digitales, pero la seguridad de la información abarca temas más generales, como el robo de datos en papel, ver por encima del hombro cuando alguien escribe su contraseña o la destrucción de archivos."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Qué significa la 'C' en la Triada CIA?",
        options: [
          "Computación",
          "Confidencialidad",
          "Contraseña",
          "Control"
        ],
        correctAnswer: 1,
        explanation: "La 'C' en la Triada CIA significa Confidencialidad, que garantiza que la información solo sea vista por quienes tienen permiso."
      },
      {
        id: 2,
        question: "¿Qué pilar de la Triada CIA garantiza que los datos no sean modificados sin autorización?",
        options: [
          "Confidencialidad",
          "Integridad",
          "Disponibilidad",
          "Control de acceso"
        ],
        correctAnswer: 1,
        explanation: "La Integridad garantiza que los datos sean exactos y no hayan sido modificados sin autorización, como un sello de lacre en un sobre."
      },
      {
        id: 3,
        question: "¿Qué es el MFA en ciberseguridad?",
        options: [
          "Multi-Function Application",
          "Multi-Factor Authentication (Autenticación de Múltiples Factores)",
          "Main Firewall Access",
          "Mobile File Access"
        ],
        correctAnswer: 1,
        explanation: "MFA significa Multi-Factor Authentication (Autenticación de Múltiples Factores), como cuando el banco te pide un código SMS además de tu contraseña."
      },
      {
        id: 4,
        question: "¿Cuál es la diferencia entre Seguridad de la Red y Seguridad de Datos?",
        options: [
          "No hay diferencia",
          "La red protege las conexiones, los datos protegen la información en sí misma",
          "La red es solo para Wi-Fi",
          "Los datos son solo para la nube"
        ],
        correctAnswer: 1,
        explanation: "La Seguridad de la Red protege las autopistas por donde viaja la información (firewalls), mientras que la Seguridad de Datos protege la información en sí misma con backups y cifrado."
      }
    ]
  },
  {
    id: 6,
    title: "Capítulo 6",
    subtitle: "Amenazas",
    image: "/chapter6-amenazas.jpg",
    color: "from-red-500 to-orange-600",
    content: [
      {
        type: "heading",
        content: "Las Piedras en el Camino Digital (Nuestras Amenazas)"
      },
      {
        type: "paragraph",
        content: "En el mundo de la tecnología, una amenaza no es solo un 'hacker' con capucha en una habitación oscura. Es cualquier situación que pueda poner en riesgo nuestras operaciones, nuestra reputación o el valor de nuestra información."
      },
      {
        type: "analogy",
        title: "Analogía del edificio",
        content: "Imagina que nuestra empresa es un edificio de oficinas: una amenaza puede ser desde un ladrón que intenta forzar la cerradura, hasta un empleado que olvida cerrar un grifo y provoca una inundación."
      },
      {
        type: "heading",
        content: "1. Phishing e Ingeniería Social: El 'Cuento del Tío' Digital"
      },
      {
        type: "paragraph",
        content: "Esta es la amenaza número uno porque no ataca a las máquinas, sino a nuestra buena voluntad y curiosidad."
      },
      {
        type: "list",
        items: [
          "¿Qué es? Son mensajes (correos, SMS o llamadas) que fingen ser de una fuente confiable para que entregues tus claves o descargues archivos dañinos.",
          "La Analogía: Es como un pescador que lanza un anzuelo con una carnada muy atractiva (un premio, una factura urgente o una alerta de seguridad) esperando que alguien 'muerda'."
        ]
      },
      {
        type: "analogy",
        title: "Ejemplo Real: Spear Phishing",
        content: "Un empleado recibe un correo que parece ser de su propio Director General (CEO), solicitando una transferencia de dinero urgente para un 'negocio confidencial'. Al ser 'el jefe', el empleado se siente presionado y cae en la trampa."
      },
      {
        type: "note",
        content: "⚠️ Variante Moderna (Qrishing): Ahora usan códigos QR falsos en pegatinas o menús. Al escanearlos, te llevan a una web que roba tus datos de acceso."
      },
      {
        type: "heading",
        content: "2. Ransomware: El Secuestro de tu Trabajo"
      },
      {
        type: "paragraph",
        content: "Es actualmente la amenaza más temida por las empresas debido a su enorme impacto económico."
      },
      {
        type: "list",
        items: [
          "¿Qué es? Un programa malicioso que 'bloquea' (cifra) todos tus archivos. El atacante te deja una nota exigiendo un pago (rescate) para devolverte el acceso.",
          "Importante: Pagar no garantiza que te devuelvan las llaves."
        ]
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Imagina que llegas a tu oficina y alguien ha cambiado la cerradura de todos tus archivadores y de la puerta principal. Te dejan un número de teléfono diciendo que, si quieres las llaves nuevas, debes pagar una fortuna."
      },
      {
        type: "highlight",
        content: "📰 Ejemplo Real: En 2021, la empresa Colonial Pipeline (una gran red de combustible) tuvo que detener sus operaciones por días tras un ataque de ransomware, provocando caos y escasez de gasolina en ciudades enteras."
      },
      {
        type: "heading",
        content: "3. Malware y Virus: La Gripe de los Sistemas"
      },
      {
        type: "paragraph",
        content: "El malware es el término general para cualquier software 'malvado' diseñado para infiltrarse o dañar tu equipo."
      },
      {
        type: "list",
        items: [
          "¿Cómo funciona? A veces vienen como 'Troyanos' (programas que parecen útiles, como un conversor de archivos gratuito, pero traen un regalo envenenado dentro).",
          "Propagación: Es exactamente como una enfermedad contagiosa. Si una computadora se infecta y no tiene 'defensas' (antivirus), puede contagiar a todas las demás de la red."
        ]
      },
      {
        type: "note",
        content: "🦠 Ejemplo Real: El virus WannaCry en 2017 infectó a cientos de miles de computadoras en hospitales y empresas de todo el mundo en cuestión de horas porque los equipos no tenían instaladas las últimas actualizaciones de seguridad."
      },
      {
        type: "heading",
        content: "4. Ataques DDoS: El Bloqueo de la Puerta"
      },
      {
        type: "paragraph",
        content: "A diferencia de otros, este ataque no busca robar información, sino que nada funcione."
      },
      {
        type: "list",
        items: [
          "¿Qué es? Inundar un sitio web con tantas visitas falsas al mismo tiempo que el servidor 'se desmaya' y deja de funcionar para los clientes reales.",
          "Objetivo: Dejar el servicio fuera de línea para dañar la imagen de la marca."
        ]
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Es como si mil personas que no van a comprar nada se pararan en la puerta de nuestra tienda y se sentaran en todas las sillas. Los clientes de verdad no pueden entrar y el negocio pierde dinero cada minuto que pasa."
      },
      {
        type: "heading",
        content: "5. La Amenaza Interna: El Error Humano"
      },
      {
        type: "paragraph",
        content: "No siempre el peligro viene de fuera. A veces, el riesgo más grande está en casa."
      },
      {
        type: "list",
        items: [
          "¿Qué es? No suele ser mala intención, sino descuidos: perder un USB con datos de clientes, usar una red Wi-Fi pública sin protección para ver cuentas del banco, o dejar la sesión abierta en una computadora compartida."
        ]
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Es como cuando un familiar olvida cerrar la puerta principal con llave al salir. No quería que robaran, pero dejó la casa vulnerable por una simple distracción."
      },
      {
        type: "heading",
        content: "Nuestra Armadura: ¿Cómo reaccionar?"
      },
      {
        type: "paragraph",
        content: "Para que estas amenazas no pasen de ser un intento fallido, aplicamos nuestra cultura de prevención:"
      },
      {
        type: "list",
        items: [
          "Sentido Común: Si el correo parece demasiado urgente o el premio es demasiado bueno, desconfía.",
          "Verificación Doble: Si recibes una petición extraña de un compañero o jefe, confírmalo por otro canal (una llamada o un chat interno).",
          "Vacunas Digitales: Mantener el sistema actualizado y el antivirus activo es como lavarse las manos: evita que los virus se propaguen.",
          "Copia de Seguridad (Backup): Tener copias de seguridad es como tener un neumático de repuesto. Si el ransomware 'pincha' tus archivos, simplemente pones el repuesto y sigues trabajando.",
          "Cifrado: Guardar la información sensible bajo clave es como escribir en un código secreto; si alguien roba el mensaje, no podrá leerlo."
        ]
      },
      {
        type: "highlight",
        content: "🛡️ Recuerda: En ciberseguridad, tú no eres solo un usuario; eres la primera y más importante línea de defensa de nuestra empresa."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Por qué el phishing es la amenaza número uno?",
        options: [
          "Porque usa tecnología muy avanzada",
          "Porque ataca a las personas, no a las máquinas",
          "Porque solo afecta a grandes empresas",
          "Porque no se puede detectar"
        ],
        correctAnswer: 1,
        explanation: "El phishing es la amenaza número uno porque no ataca a las máquinas, sino a nuestra buena voluntad y curiosidad, explotando el factor humano."
      },
      {
        id: 2,
        question: "¿Qué es el ransomware?",
        options: [
          "Un virus que borra archivos",
          "Un programa que cifra archivos y exige rescate",
          "Un ataque que roba contraseñas",
          "Un tipo de firewall"
        ],
        correctAnswer: 1,
        explanation: "El ransomware es un programa malicioso que cifra (bloquea) todos tus archivos y el atacante exige un pago (rescate) para devolverte el acceso."
      },
      {
        id: 3,
        question: "¿Qué es un ataque DDoS?",
        options: [
          "Un robo de información",
          "Inundar un sitio con visitas falsas para dejarlo fuera de servicio",
          "Un virus que se propaga por correo",
          "Un tipo de phishing"
        ],
        correctAnswer: 1,
        explanation: "Un ataque DDoS (Distributed Denial of Service) inunda un sitio web con tantas visitas falsas que el servidor deja de funcionar para los clientes reales."
      },
      {
        id: 4,
        question: "¿Cuál es la mejor defensa contra el ransomware?",
        options: [
          "Pagar el rescate inmediatamente",
          "Tener copias de seguridad (backups) actualizadas",
          "Desconectar internet",
          "Cambiar de computadora"
        ],
        correctAnswer: 1,
        explanation: "La mejor defensa contra el ransomware es tener copias de seguridad (backups) actualizadas, para poder restaurar los archivos sin pagar el rescate."
      }
    ]
  },
  {
    id: 7,
    title: "Capítulo 7",
    subtitle: "Higiene digital",
    image: "/chapter7-higiene.jpg",
    color: "from-green-500 to-emerald-600",
    content: [
      {
        type: "heading",
        content: "Higiene Digital – Gestión de Identidad y la 'Llave Maestra'"
      },
      {
        type: "paragraph",
        content: "En los capítulos anteriores aprendimos que la empresa tiene muros y alarmas (como el firewall), pero de nada sirven si la llave de la puerta principal es fácil de copiar. En el mundo digital, tú eres tu usuario y tu contraseña. Si alguien los consigue, 'se convierte' en ti."
      },
      {
        type: "highlight",
        content: "Vamos a aprender a que tu identidad sea un búnker y no un libro abierto."
      },
      {
        type: "heading",
        content: "1. El Peligro de lo Obvio: ¿Por qué tu cumpleaños es una mala 'llave'?"
      },
      {
        type: "paragraph",
        content: "Muchos usamos fechas de nacimiento, nombres de hijos o de mascotas porque son fáciles de recordar. Pero piénsalo un segundo: toda esa información suele ser pública."
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Usar tu fecha de nacimiento como clave es como esconder la llave de tu casa debajo del tapete que dice 'Familia Pérez - Bienvenidos'. Es el primer lugar donde cualquier extraño va a buscar."
      },
      {
        type: "heading",
        content: "2. ¿Cómo nos atacan? Los Diccionarios de Contraseñas"
      },
      {
        type: "paragraph",
        content: "Los delincuentes no adivinan claves probando letra por letra manualmente. Ellos usan Diccionarios de Contraseñas."
      },
      {
        type: "list",
        items: [
          "¿Qué son? Imagina un archivo gigante que contiene millones de combinaciones: palabras comunes, nombres de ciudades, años, equipos de fútbol y contraseñas que ya han sido robadas en otros sitios.",
          "¿Cómo funcionan? Los atacantes usan programas que 'leen' este diccionario y prueban miles de palabras por segundo contra tu cuenta.",
          "El Diccionario Personalizado: Si el atacante sabe que te llamas Juan y te gusta el fútbol, su programa no probará palabras al azar; probará combinaciones como Juan2026, Goleador#1 o JuanMarzo85."
        ]
      },
      {
        type: "heading",
        content: "3. La Solución: Frases de Acceso (Más largas, más fuertes)"
      },
      {
        type: "paragraph",
        content: "Para vencer a los diccionarios, necesitamos Frases de Acceso en lugar de palabras simples. Es mejor una frase larga que sea fácil de recordar para ti, pero imposible de adivinar para una máquina."
      },
      {
        type: "table",
        rows: [
          { concept: "Muy Débil", digital: "123456 o password", explanation: "Está en el primer renglón de cualquier diccionario." },
          { concept: "Débil", digital: "Marzo2026", explanation: "Mezcla datos comunes y predecibles." },
          { concept: "Fuerte", digital: "MiPerroSalta100!", explanation: "Es una frase con números y símbolos." },
          { concept: "Nivel Experto", digital: "Café-Caliente-Lunes-99#", explanation: "Larga, aleatoria y sin relación con tus datos públicos." }
        ]
      },
      {
        type: "heading",
        content: "4. Gestores de Contraseñas: Tu 'Mayordomo Digital'"
      },
      {
        type: "paragraph",
        content: "Seguro piensas: 'No puedo memorizar 20 frases así'. Y tienes razón, no deberías. Para eso existen los Gestores de Contraseñas (como Bitwarden, 1Password o KeePass)."
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Imagina que tienes una caja fuerte blindada donde guardas todas tus llaves complicadas. Para entrar a la caja fuerte, solo necesitas una única llave maestra que solo tú conoces."
      },
      {
        type: "note",
        content: "✅ El gestor guarda tus frases, las escribe por ti cuando entras a un sitio y hasta te ayuda a crear contraseñas súper seguras que tú no tienes que memorizar. Es mucho más seguro que un Excel o un papelito, porque el gestor 'esconde' (cifra) la información."
      },
      {
        type: "heading",
        content: "5. No Repudio: Lo que haces con tu usuario, es tu responsabilidad"
      },
      {
        type: "paragraph",
        content: "Este concepto es vital para tu carrera profesional. El No Repudio es la garantía tecnológica de que una acción fue realizada por alguien específico y que esa persona no puede negar haberla hecho."
      },
      {
        type: "highlight",
        content: "En palabras simples: Si algo se hace desde tu cuenta (enviar un correo, borrar un archivo, aprobar un pago), el sistema deja una 'huella digital' con tu nombre. Ante la empresa, tú eres el autor."
      },
      {
        type: "heading",
        content: "El peligro de 'prestar' o compartir tu cuenta"
      },
      {
        type: "list",
        items: [
          "No existe el 'yo no fui': Si le prestas tu usuario a un colega para 'ayudarlo' y esa persona comete un error grave o borra datos, los registros dirán que fuiste tú. Legal y profesionalmente, la responsabilidad recae sobre el dueño de la cuenta.",
          "El caos de las claves compartidas: Cuando todo un equipo usa la misma clave (ej. Ventas2026), se pierde el control. Si algo sale mal, no hay forma de saber quién lo hizo para corregirlo o aprender del error. Es como si todos en una oficina tuvieran la misma firma; nadie es realmente responsable de lo que se firma."
        ]
      },
      {
        type: "heading",
        content: "6. Cierre de Sesiones: No dejes la puerta entornada"
      },
      {
        type: "paragraph",
        content: "Dejar tu sesión abierta al levantarte de tu puesto es como salir de una habitación de hotel dejando la puerta abierta de par en par y tu maleta con dinero sobre la cama."
      },
      {
        type: "list",
        items: [
          "Hábito de oro: Si te levantas por un café o vas a una reunión, bloquea tu equipo (Teclado: Windows + L).",
          "Equipos compartidos: Si usas una computadora que no es la tuya, nunca elijas 'Recordar contraseña' y asegúrate de dar clic en 'Cerrar Sesión'. No basta con cerrar la pestaña del navegador; hay que avisarle al sistema que ya te retiraste."
        ]
      },
      {
        type: "heading",
        content: "Resumen para llevar"
      },
      {
        type: "list",
        items: [
          "Crea frases, no palabras.",
          "No uses datos públicos (como tu cumpleaños).",
          "Usa un gestor para ser más eficiente y seguro.",
          "Tu usuario es tu firma: Lo que se haga con él es tu responsabilidad (No Repudio)."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Por qué es peligroso usar tu fecha de nacimiento como contraseña?",
        options: [
          "Porque es difícil de recordar",
          "Porque es información pública que los atacantes pueden encontrar fácilmente",
          "Porque las computadoras no aceptan números",
          "Porque es muy larga"
        ],
        correctAnswer: 1,
        explanation: "Tu fecha de nacimiento es información pública que los atacantes pueden encontrar en tus redes sociales, haciendo que sea fácil de adivinar."
      },
      {
        id: 2,
        question: "¿Qué es un diccionario de contraseñas?",
        options: [
          "Un libro para aprender palabras nuevas",
          "Un archivo con millones de combinaciones de contraseñas comunes que los atacantes usan",
          "Un gestor de contraseñas",
          "Un tipo de virus"
        ],
        correctAnswer: 1,
        explanation: "Un diccionario de contraseñas es un archivo gigante que contiene millones de combinaciones de palabras comunes, nombres, años y contraseñas robadas que los atacantes usan para probar miles de combinaciones por segundo."
      },
      {
        id: 3,
        question: "¿Qué significa 'No Repudio'?",
        options: [
          "Que no puedes cambiar tu contraseña",
          "Que una acción realizada desde tu cuenta es tu responsabilidad y no puedes negarla",
          "Que no necesitas usar contraseña",
          "Que tu cuenta no puede ser hackeada"
        ],
        correctAnswer: 1,
        explanation: "El No Repudio es la garantía tecnológica de que una acción fue realizada por alguien específico y que esa persona no puede negar haberla hecho. Lo que se haga con tu usuario es tu responsabilidad."
      },
      {
        id: 4,
        question: "¿Cuál es el atajo de teclado para bloquear tu computadora Windows?",
        options: [
          "Ctrl + Alt + Del",
          "Windows + L",
          "Alt + F4",
          "Ctrl + S"
        ],
        correctAnswer: 1,
        explanation: "Windows + L es el atajo de teclado para bloquear rápidamente tu computadora cuando te levantas de tu puesto."
      }
    ]
  },
  {
    id: 8,
    title: "Capítulo 8",
    subtitle: "Trabajo en la Nube",
    image: "/chapter8-trabajo-nube.jpg",
    color: "from-cyan-400 to-blue-500",
    content: [
      {
        type: "heading",
        content: "Colaboración en la Nube – Trabajando en Equipo sin Caos ni Riesgos"
      },
      {
        type: "paragraph",
        content: "En los capítulos anteriores aseguramos la 'puerta' con contraseñas fuertes. Ahora vamos a aprender a movernos dentro de nuestra oficina virtual: La Nube."
      },
      {
        type: "note",
        content: "☁️ En nuestra empresa usamos OneDrive. No es un lugar místico en el cielo; es simplemente un servidor muy potente que nos permite trabajar juntos en tiempo real. Pero, como en toda oficina, hay reglas de convivencia y seguridad que debemos seguir."
      },
      {
        type: "heading",
        content: "1. Edición Colaborativa: Dile adiós al 'Archivo_Final_v2_ESTE_SI.docx'"
      },
      {
        type: "paragraph",
        content: "¿Te ha pasado que envías un Excel por correo, alguien le hace cambios, te lo devuelve y de repente hay seis versiones distintas del mismo documento? Eso genera errores graves."
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Imagina que el documento es una pizarra blanca gigante en una sala de juntas. Todos los que tienen un marcador pueden escribir al mismo tiempo. No necesitas sacarle una foto a la pizarra y mandarla por correo; todos están viendo la misma pizarra en vivo."
      },
      {
        type: "highlight",
        content: "✅ El Beneficio: Siempre trabajamos sobre la 'Única Verdad'. Si entras al link de OneDrive, tienes la seguridad de que es la versión más reciente."
      },
      {
        type: "heading",
        content: "2. ¿Quién es el 'Dueño' del archivo y quién tiene el poder?"
      },
      {
        type: "list",
        items: [
          "El Dueño (Propietario): Es quien creó el archivo o lo subió primero. Es tu cuaderno personal. Tú decides quién lo ve y quién puede escribir en él. Tú puedes quitarle el cuaderno a cualquiera en cualquier momento.",
          "El Editor (Copiloto): Puede escribir y borrar contenido. ¡Cuidado! Por defecto, un editor también puede invitar a otras personas. Es como darle la llave de tu casa a un amigo para que riegue las plantas y que él decida sacar copias para sus propios conocidos.",
          "El Lector (Espectador): Como un cuadro en un museo. Puede verlo, pero no tocarlo. Úsalo para informes finales o reglamentos."
        ]
      },
      {
        type: "note",
        content: "💡 Consejo Pro: Si eres el dueño, puedes desactivar la opción 'Los editores pueden cambiar permisos' al compartir. Así, solo tú controlas quién entra."
      },
      {
        type: "heading",
        content: "3. Sincronización: El 'Espejo Mágico' (¡Mucho cuidado aquí!)"
      },
      {
        type: "paragraph",
        content: "OneDrive tiene una función llamada Sincronización que conecta tu computadora con la nube."
      },
      {
        type: "analogy",
        title: "La Analogía",
        content: "Imagina que tienes un Espejo Mágico. Lo que tú hagas frente al espejo en tu laptop (borrar una carpeta, cambiar un nombre), se refleja instantáneamente en el espejo de la oficina central (la nube)."
      },
      {
        type: "highlight",
        content: "⚠️ El Error de la 'Limpieza': Si ves que tu computadora tiene poco espacio y borras archivos de tu carpeta de OneDrive 'para limpiar', los estás borrando para todo el mundo."
      },
      {
        type: "note",
        content: "✅ La Solución: Si necesitas espacio en tu disco duro, haz clic derecho en el archivo y elige 'Liberar espacio'. El archivo desaparecerá de tu PC pero se quedará a salvo en la nube (con un icono de nube azul)."
      },
      {
        type: "heading",
        content: "4. Lo que SÍ y lo que NO debes hacer"
      },
      {
        type: "list",
        items: [
          "✅ SÍ: Usa enlaces en lugar de archivos adjuntos. En lugar de mandar un archivo pesado por correo, manda el link de OneDrive. Es más rápido, seguro y puedes quitar el acceso si te equivocas de destinatario.",
          "✅ SÍ: Mantén 'Iglesia y Estado' separados. No sincronices tus fotos personales o archivos familiares en la cuenta de la empresa. Todo lo que subas a OneDrive corporativo puede ser auditado.",
          "❌ NO: Compartas con 'Cualquier persona que tenga el vínculo'. Esto es como dejar la llave pegada a la cerradura por fuera. Si ese link se reenvía por error, cualquiera en internet podría entrar. Comparte siempre con 'Personas determinadas' usando su correo.",
          "❌ NO: Dejes permisos abiertos para siempre. Si terminaste un proyecto con un consultor externo, entra a 'Gestionar acceso' y quítale el permiso. Las ventanas abiertas son una invitación al riesgo."
        ]
      },
      {
        type: "heading",
        content: "5. ¡Socorro, borré todo! (La Máquina del Tiempo)"
      },
      {
        type: "paragraph",
        content: "Si alguien (o tú mismo) cometió un error grave en un documento o borraste información importante por accidente, OneDrive tiene un salvavidas: el Historial de Versiones."
      },
      {
        type: "heading",
        content: "Cómo viajar en el tiempo (Paso a paso)"
      },
      {
        type: "list",
        items: [
          "Ve a tu carpeta de OneDrive en la PC.",
          "Haz clic derecho sobre el archivo dañado.",
          "Elige 'Historial de versiones'.",
          "Verás una lista con horas, fechas y quién hizo los cambios.",
          "Elige la versión de 'hace una hora' (cuando todo estaba bien), haz clic en los tres puntitos y dale a 'Restaurar'."
        ]
      },
      {
        type: "highlight",
        content: "✨ ¡Mágicamente, el archivo volverá a estar como si nada hubiera pasado!"
      },
      {
        type: "heading",
        content: "6. Responsabilidad y No Repudio"
      },
      {
        type: "paragraph",
        content: "Recuerda: Si tú eres el dueño de un archivo y le das permiso de 'Editor' a alguien que termina borrando información sensible o compartiéndola con extraños, el registro de seguridad dirá que tú fuiste quien autorizó ese acceso."
      },
      {
        type: "highlight",
        content: "En el mundo digital, dar un permiso es como poner tu firma en un contrato de confianza. Sé tacaño con los permisos de edición y generoso con los de lectura. Así proteges tu trabajo, tu reputación y la seguridad de toda la empresa."
      },
      {
        type: "heading",
        content: "Resumen de Oro"
      },
      {
        type: "list",
        items: [
          "Un solo archivo: Todos trabajamos sobre el mismo link.",
          "Controla el poder: No dejes que los editores inviten a más gente sin tu permiso.",
          "Libera espacio, no borres: Usa el botón derecho para ahorrar memoria en tu PC.",
          "Usa la máquina del tiempo: El historial de versiones es tu mejor amigo ante errores."
        ]
      },
      {
        type: "highlight",
        content: "¡Trabajar en la nube es más rápido, pero requiere que seamos guardianes conscientes de nuestra información!"
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Cuál es el beneficio principal de la edición colaborativa en la nube?",
        options: [
          "Puedes trabajar sin internet",
          "Todos trabajan sobre la 'única verdad', la versión más reciente",
          "No necesitas contraseña",
          "Los archivos ocupan menos espacio"
        ],
        correctAnswer: 1,
        explanation: "La edición colaborativa permite que todos trabajen sobre la misma versión del documento en tiempo real, eliminando el problema de múltiples versiones."
      },
      {
        id: 2,
        question: "¿Qué puede hacer un 'Editor' en OneDrive por defecto?",
        options: [
          "Solo ver el archivo",
          "Escribir, borrar e invitar a otras personas",
          "Solo comentar",
          "Nada, solo el dueño puede editar"
        ],
        correctAnswer: 1,
        explanation: "Por defecto, un Editor puede escribir, borrar contenido e incluso invitar a otras personas al archivo."
      },
      {
        id: 3,
        question: "¿Qué pasa si borras archivos de tu carpeta sincronizada de OneDrive?",
        options: [
          "Solo se borran de tu computadora",
          "Se borran para todos (también en la nube)",
          "Nada, OneDrive no permite borrar",
          "Se mueven a la papelera de reciclaje"
        ],
        correctAnswer: 1,
        explanation: "Al sincronizar, lo que haces en tu laptop se refleja en la nube. Si borras archivos 'para limpiar espacio', los estás borrando para todo el mundo."
      },
      {
        id: 4,
        question: "¿Cómo puedes recuperar una versión anterior de un archivo en OneDrive?",
        options: [
          "No se puede recuperar",
          "Usando el Historial de Versiones",
          "Pidiendo a soporte técnico",
          "Reinstalando OneDrive"
        ],
        correctAnswer: 1,
        explanation: "OneDrive tiene la función 'Historial de versiones' que te permite ver versiones anteriores del archivo y restaurar la que necesites."
      }
    ]
  },
  {
    id: 9,
    title: "Capítulo 9",
    subtitle: "ZeroTrust",
    image: "/chapter9-zerotrust.jpg",
    color: "from-violet-500 to-purple-600",
    content: [
      {
        type: "heading",
        content: "El Modelo de 'Confianza Cero' y el Arte de Proteger por Capas"
      },
      {
        type: "paragraph",
        content: "En el pasado, la seguridad informática se parecía a un huevo: duro por fuera (una muralla digital), pero blando por dentro. Si alguien lograba romper la cáscara, tenía acceso a todo el interior. Hoy, en nuestra empresa, usamos un modelo mucho más inteligente: el Zero Trust (Confianza Cero)."
      },
      {
        type: "heading",
        content: "1. Zero Trust: 'Cuentas claras, amistades largas'"
      },
      {
        type: "paragraph",
        content: "La idea de Zero Trust no es que desconfiemos de ti como profesional. Es una estrategia técnica que asume que, en el mundo digital, las identidades pueden ser suplantadas. Por eso, el sistema adopta una postura de 'verificar siempre, antes de permitir'."
      },
      {
        type: "analogy",
        title: "Ejemplo de la vida real: El Valet Parking",
        content: "Imagina que vas a un restaurante elegante y dejas tu coche en el valet parking. El encargado no te da las llaves de todos los coches del parking solo porque te vio llegar en uno. Cada vez que alguien quiere sacar un coche, el encargado debe verificar el ticket (tu identidad) y confirmar que ese ticket corresponde exactamente a ese vehículo (el recurso)."
      },
      {
        type: "note",
        content: "🏢 En la oficina: Aunque ya hayas iniciado sesión en tu ordenador por la mañana, si intentas entrar a una base de datos sensible dos horas después, el sistema podría pedirte una nueva confirmación. Es el 'encargado del parking' asegurándose de que sigues siendo tú y no alguien que se sentó en tu silla mientras fuiste a por un café."
      },
      {
        type: "heading",
        content: "2. El Principio de Privilegios Mínimos: La Llave Justa"
      },
      {
        type: "paragraph",
        content: "Este es el concepto de 'necesidad de saber'. Significa que cada profesional debe tener acceso únicamente a las herramientas y datos indispensables para realizar su labor actual."
      },
      {
        type: "analogy",
        title: "La analogía del Edificio de Apartamentos",
        content: "Imagina que vives en un edificio de 10 plantas. Tú tienes la llave de la entrada principal y la llave de tu apartamento en el piso 3. ¿Necesitas la llave del ático? No. ¿Necesitas la llave del apartamento del vecino del 5º? Tampoco. Si un ladrón te roba las llaves en la calle, solo podrá entrar en tu casa. Pero si el administrador te hubiera dado una 'Llave Maestra' que abre todo el edificio por 'comodidad', el ladrón tendría acceso a las 50 viviendas."
      },
      {
        type: "highlight",
        content: "💡 Aplicación en la empresa: Si alguien de Marketing recibe por error un archivo con un virus, ese virus solo podrá 'ver' lo que esa persona puede ver. Si ese profesional no tiene permisos de administrador ni acceso a la nómina de la empresa, el virus se queda 'encerrado' en una habitación pequeña y no puede infectar todo el edificio. Limitar tus permisos es, en realidad, protegerte a ti y a toda la organización."
      },
      {
        type: "heading",
        content: "3. Defensa en Capas: La Seguridad 'Cebolla'"
      },
      {
        type: "paragraph",
        content: "La ciberseguridad no es un producto que se compra, es una estrategia de obstáculos. Si un delincuente supera un obstáculo, debe encontrarse con otro inmediatamente. A esto le llamamos Defensa en Capas."
      },
      {
        type: "analogy",
        title: "Ejemplo de la vida real: La Seguridad en un Aeropuerto",
        content: "Para subir a un avión, no pasas un solo control, pasas varios: 1) Capa 1: Muestras tu billete para entrar a la zona de facturación. 2) Capa 2: Pasas el arco de metales y el escáner de equipaje. 3) Capa 3: Un agente revisa tu pasaporte físicamente. 4) Capa 4: En la puerta de embarque, vuelven a verificar que tu cara coincida con el documento. Si solo hubiera una capa, alguien podría llevar algo prohibido fácilmente. Al haber varias, si algo falla en el escáner, el agente de seguridad lo detectará en el siguiente paso."
      },
      {
        type: "heading",
        content: "Cómo lo aplicamos aquí: El 'efecto cebolla'"
      },
      {
        type: "table",
        rows: [
          { concept: "Capa Exterior", digital: "Firewall", explanation: "Muro que rodea toda nuestra red empresarial." },
          { concept: "Capa Intermedia", digital: "MFA / 2FA", explanation: "Tu contraseña combinada con el código de tu móvil." },
          { concept: "Capa Interna", digital: "Antivirus Proactivo", explanation: "Software que vigila tus archivos en tiempo real." },
          { concept: "Capa Núcleo", digital: "Cifrado", explanation: "Datos escritos en lenguaje secreto por si son robados." }
        ]
      },
      {
        type: "heading",
        content: "Conclusión: Tu papel en este plan"
      },
      {
        type: "paragraph",
        content: "La tecnología hace su parte, pero la capa más importante eres tú."
      },
      {
        type: "list",
        items: [
          "Zero Trust es nuestra política de seguridad.",
          "Privilegios Mínimos es nuestra forma de limitar el riesgo.",
          "Defensa en Capas es nuestra estructura de protección."
        ]
      },
      {
        type: "highlight",
        content: "🎯 Cuando entiendes que estos procesos no son 'trabas' para tu trabajo, sino las cerraduras de nuestra casa común, logramos una verdadera Cultura de Ciberseguridad."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Qué significa Zero Trust (Confianza Cero)?",
        options: [
          "Que no confiamos en nadie",
          "Verificar siempre antes de permitir el acceso",
          "No usar contraseñas",
          "Bloquear todo el tráfico de red"
        ],
        correctAnswer: 1,
        explanation: "Zero Trust es una estrategia que adopta la postura de 'verificar siempre, antes de permitir', asumiendo que las identidades pueden ser suplantadas."
      },
      {
        id: 2,
        question: "¿Qué es el Principio de Privilegios Mínimos?",
        options: [
          "Dar a todos los mismos permisos",
          "Cada persona tiene acceso solo a lo indispensable para su trabajo",
          "No dar ningún permiso",
          "Dar permisos de administrador a todos"
        ],
        correctAnswer: 1,
        explanation: "El Principio de Privilegios Mínimos significa que cada profesional debe tener acceso únicamente a las herramientas y datos indispensables para realizar su labor actual."
      },
      {
        id: 3,
        question: "¿Por qué se llama 'Defensa en Capas' la seguridad tipo 'cebolla'?",
        options: [
          "Porque huele mal",
          "Porque si un atacante supera una capa, encuentra otra inmediatamente",
          "Porque solo tiene una capa",
          "Porque es difícil de pelar"
        ],
        correctAnswer: 1,
        explanation: "La Defensa en Capas es como una cebolla: si un delincuente supera un obstáculo (capa), debe encontrarse con otro inmediatamente, creando múltiples barreras de protección."
      },
      {
        id: 4,
        question: "¿Cuál es la capa más importante de la seguridad?",
        options: [
          "El firewall",
          "El antivirus",
          "El usuario (tú)",
          "El cifrado"
        ],
        correctAnswer: 2,
        explanation: "Aunque la tecnología hace su parte, la capa más importante de la seguridad eres tú, el usuario consciente y responsable."
      }
    ]
  }
];

export default chapters;