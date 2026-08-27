/**
 * Curso de Alfabetización Digital - Application Logic & Data Source
 */

const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1rw5NF41Rx9tXcjPoUFJbXn2EZGpKIWir?usp=sharing";

// Default dataset for 11 chapters
const COURSE_CHAPTERS = [
    {
        id: 1,
        title: "Bit, Bytes y Comunicación",
        description: "Comprende el lenguaje fundamental de las computadoras, la diferencia entre bits y bytes, y cómo se transmite la información digital.",
        videoFile: "1.El_Lenguaje_de_las_Computadoras.mp4",
        pdfFile: "Cap1 - Bit, bytes y comunicación.pdf",
        duration: "10 min",
        driveVideoId: "1MNKqvyUVnW_cYyyZVufli0COwhDFSxRH",
        drivePdfId: "",
        keyPoints: [
            "Un bit es la unidad mínima de información (0 o 1).",
            "8 bits forman un Byte, que representa un carácter o símbolo.",
            "Los datos viajan en paquetes de bits a través de redes físicas y telemáticas."
        ],
        quiz: {
            question: "¿Cuántos bits componen un Byte?",
            options: ["4 bits", "8 bits", "16 bits", "1024 bits"],
            answer: 1
        }
    },
    {
        id: 2,
        title: "Anatomía de los Datos",
        description: "Explora la estructura interna de la información digital, los tipos de archivos y cómo el sistema almacena datos.",
        videoFile: "2.La_Anatomía_de_los_Datos.mp4",
        pdfFile: "Cap2 - Datos.pdf",
        duration: "12 min",
        driveVideoId: "1fBVRgv88_CHoiQn-R1EUkFRON5QNZ7sR",
        drivePdfId: "",
        keyPoints: [
            "Diferencia entre datos estructurados y no estructurados.",
            "Tipos de archivos: texto, imágenes, video, ejecutables.",
            "Metadatos: la información oculta que describe a los archivos."
        ],
        quiz: {
            question: "¿Qué son los metadatos de un archivo?",
            options: [
                "Un virus de computadora",
                "Datos sobre los datos (autor, fecha, tamaño)",
                "La extensión del archivo",
                "El código fuente del sistema"
            ],
            answer: 1
        }
    },
    {
        id: 3,
        title: "Internet: De tu Casa al Mundo",
        description: "Aprende cómo funciona la red global de internet, desde tu módem local hasta los servidores intercontinentales.",
        videoFile: "3.Internet__de_tu_casa_al_mundo.mp4",
        pdfFile: "Cap3 - Internet.pdf",
        duration: "15 min",
        driveVideoId: "1tTm_by0po6Ag8dvi_qpkSWLKYukmTXuv",
        drivePdfId: "",
        keyPoints: [
            "Direcciones IP y cómo identifican cada dispositivo en la red.",
            "DNS: El sistema de nombres de dominio que traduce URLs en IPs.",
            "Servidores y Clientes: El modelo de comunicación web."
        ],
        quiz: {
            question: "¿Cuál es la función principal del servicio DNS?",
            options: [
                "Aumentar la velocidad del Wi-Fi",
                "Traducir nombres de dominio (como google.com) a direcciones IP",
                "Bloquear virus informáticos",
                "Almacenar archivos en la nube"
            ],
            answer: 1
        }
    },
    {
        id: 4,
        title: "Descifrando la Nube (Cloud)",
        description: "Descubre qué es el Cloud Computing, cómo funciona el almacenamiento remoto y la sincronización de archivos.",
        videoFile: "4.Descifrando_la_Nube .mp4",
        pdfFile: "Cap4 - Nube o Cloud.pdf",
        duration: "14 min",
        driveVideoId: "1txAHQMiA0E4wnqd8YI1AOg2EqtK3b9jJ",
        drivePdfId: "",
        keyPoints: [
            "La Nube no es un concepto abstracto: son datacenters físicos en el mundo.",
            "Modelos SaaS, PaaS e IaaS.",
            "Sincronización en tiempo real y copias de seguridad automáticas."
        ],
        quiz: {
            question: "¿Dónde se guardan físicamente tus datos cuando usas la Nube?",
            options: [
                "En el aire mediante ondas electromagnéticas",
                "En grandes centros de datos (Datacenters) conectados a internet",
                "En la memoria RAM del teléfono",
                "En la antena de tu proveedor de internet"
            ],
            answer: 1
        }
    },
    {
        id: 5,
        title: "Ciberseguridad: Tu Castillo Digital",
        description: "Principios esenciales para proteger tus activos digitales, cuentas y privacidad contra amenazas cibernéticas.",
        videoFile: "5.Ciberseguridad__Tu_Castillo.mp4",
        pdfFile: "Cap5 -Ciberseguridad.pdf",
        duration: "16 min",
        driveVideoId: "1VdEiF2UKtcEchKctoCPaq_yalEieTjmT",
        drivePdfId: "",
        keyPoints: [
            "Autenticación de Doble Factor (2FA): Tu segunda capa de defensa.",
            "Cifrado de datos en tránsito y en reposo.",
            "Buenas prácticas de seguridad informática preventiva."
        ],
        quiz: {
            question: "¿Por qué es crucial activar el Factor de Doble Autenticación (2FA)?",
            options: [
                "Para hacer la contraseña más corta",
                "Porque requiere un segundo paso de verificación incluso si alguien descubre tu contraseña",
                "Para evitar descargar archivos PDF",
                "No es necesario, una contraseña simple es suficiente"
            ],
            answer: 1
        }
    },
    {
        id: 6,
        title: "Piedras del Camino Digital (Amenazas)",
        description: "Conoce los principales riesgos del entorno digital: Phishing, Malware, Ransomware y Social Engineering.",
        videoFile: "6.Piedras_del_Camino_Digital.mp4",
        pdfFile: "Cap6 - Amenazas.pdf",
        duration: "13 min",
        driveVideoId: "1SXesRjH2_ooztOjCtivG_Yt-HKW07TTM",
        drivePdfId: "",
        keyPoints: [
            "Phishing: Engaños mediante correos y mensajes falsos.",
            "Ransomware: Secuestro de información digital mediante cifrado.",
            "Cómo identificar enlaces maliciosos y remitentes sospechosos."
        ],
        quiz: {
            question: "¿Qué caracteriza al ataque de Phishing?",
            options: [
                "Un error de hardware en el disco duro",
                "Un mensaje que suplanta a una entidad de confianza para robar credenciales",
                "Una falla de señal en la red Wi-Fi",
                "Una actualización automática de software"
            ],
            answer: 1
        }
    },
    {
        id: 7,
        title: "Tu Identidad e Higiene Digital",
        description: "Gestión de la huella digital, reputación en línea y buenas prácticas de privacidad en redes y navegación.",
        videoFile: "7.Tu_Identidad_Digital.mp4",
        pdfFile: "Cap7 - Higiene digital.pdf",
        duration: "11 min",
        driveVideoId: "1u1C9HBPxkIRZMqlqGFN-IxtrKFPL8Xm-",
        drivePdfId: "",
        keyPoints: [
            "Huella Digital: El rastro indeleble que dejamos al navegar.",
            "Higiene Digital: Limpieza periódica de permisos, cookies y cuentas obsoletas.",
            "Configuraciones de privacidad en navegadores y plataformas."
        ],
        quiz: {
            question: "¿En qué consiste la 'Higiene Digital'?",
            options: [
                "Limpiar la pantalla del computador con alcohol",
                "Revisar y gestionar permisos, contraseñas y privacidad periódicamente",
                "Borrar todas tus imágenes de internet",
                "Apagar el router de internet por las noches"
            ],
            answer: 1
        }
    },
    {
        id: 8,
        title: "La Oficina en la Nube (Trabajo Colaborativo)",
        description: "Herramientas de productividad colaborativa en tiempo real, edición compartida y gestión documental eficientemente.",
        videoFile: "8.La_Oficina_en_la_Nube.mp4",
        pdfFile: "Cap8 - Trabajo en la Nube.pdf",
        duration: "15 min",
        driveVideoId: "1M_tg9J1iEXyAWdFTDcSLqybjESgKwE5X",
        drivePdfId: "",
        keyPoints: [
            "Edición concurrente multiusuario en documentos y hojas de cálculo.",
            "Control de versiones e historial de cambios.",
            "Niveles de acceso: Lector, Comentador y Editor."
        ],
        quiz: {
            question: "¿Cuál es la ventaja del control de versiones en la nube?",
            options: [
                "Permite restaurar un documento a un estado anterior si hay errores",
                "Evita que otras personas read el documento",
                "Reduce el peso de las imágenes automáticamente",
                "Exporta los archivos a formato de video"
            ],
            answer: 0
        }
    },
    {
        id: 9,
        title: "Seguridad por Capas (Zero Trust)",
        description: "El paradigma de seguridad moderna 'Nunca confiar, siempre verificar': Arquitecturas Zero Trust.",
        videoFile: "9.Seguridad_por_Capas.mp4",
        pdfFile: "Cap9 - ZeroTrust.pdf",
        duration: "14 min",
        driveVideoId: "1pgktlQE3pfb-bip27f2GQL5RiuNn_ncr",
        drivePdfId: "",
        keyPoints: [
            "Principio Zero Trust: Asumir que la red ya está comprometida.",
            "Acceso con privilegios mínimos (Least Privilege).",
            "Segmentación de redes y verificación continua de identidades."
        ],
        quiz: {
            question: "¿Cuál es el pilar fundamental del modelo Zero Trust?",
            options: [
                "Confiar en todas las computadoras de la red local",
                "Nunca confiar por defecto y verificar explícitamente cada solicitud de acceso",
                "Desactivar todos los cortafuegos",
                "Utilizar únicamente computadoras sin conexión a internet"
            ],
            answer: 1
        }
    },
    {
        id: 10,
        title: "Gestor de Contraseñas",
        description: "Uso y ventajas de los gestores de contraseñas para crear claves robustas y únicas sin memorizarlas todas.",
        videoFile: "10.Gestor de contraseñas.mp4",
        pdfFile: "Cap10 - Gestor de contraseñas.pdf",
        duration: "12 min",
        driveVideoId: "1s9y5GBBJtcRZ4r0qgE5HB2BxiIrLDgrT",
        drivePdfId: "",
        keyPoints: [
            "Por qué reutilizar contraseñas es el mayor riesgo digital.",
            "Criptografía en un gestor: La Contraseña Maestra.",
            "Generación de claves aleatorias de alta entropía."
        ],
        quiz: {
            question: "¿Cuál es el riesgo principal de usar la misma contraseña en múltiples sitios?",
            options: [
                "La computadora se vuelve más lenta",
                "Si un sitio sufre una brecha de seguridad, todas tus cuentas quedan en riesgo",
                "El gestor de contraseñas deja de funcionar",
                "Los correos electrónicos rebotan"
            ],
            answer: 1
        }
    },
    {
        id: 11,
        title: "Escritorio Limpio",
        description: "Estrategias de organización digital para mantener un espacio de trabajo eficiente, libre de distracciones y ordenado.",
        videoFile: "11.Escritorio Limpio.mp4",
        pdfFile: "Cap11- Escritotio Limpio.pdf",
        duration: "10 min",
        driveVideoId: "18CsxLhVHpzXU8dP3yQcFJYNnrefC-75Q",
        drivePdfId: "",
        keyPoints: [
            "Regla del escritorio despejado: Minimizar accesos directos desordenados.",
            "Estructura de carpetas jerárquica y nomenclatura estandarizada.",
            "Archivado de proyectos finalizados y copias de seguridad de cierre."
        ],
        quiz: {
            question: "¿Qué beneficio aporta mantener un escritorio y sistema de archivos ordenado?",
            options: [
                "Mejora la velocidad de procesamiento de la tarjeta gráfica",
                "Reduce la fatiga cognitiva, ahorra tiempo de búsqueda y evita pérdidas de archivos",
                "Aumenta el almacenamiento del disco duro mágicamente",
                "Evita que la computadora se caliente"
            ],
            answer: 1
        }
    }
];

class CourseApp {
    constructor() {
        this.chapters = COURSE_CHAPTERS;
        this.currentChapterId = 1;
        this.currentTab = 'video'; // 'video' | 'pdf'
        this.completedChapters = JSON.parse(localStorage.getItem('completed_chapters') || '[]');
        
        this.initDOM();
        this.bindEvents();
        this.renderSidebar();
        this.loadChapter(1);
    }

    initDOM() {
        this.sidebarList = document.getElementById('chaptersList');
        this.progressBarFill = document.getElementById('progressBarFill');
        this.progressText = document.getElementById('progressText');
        
        this.lessonTitle = document.getElementById('lessonTitle');
        this.lessonDesc = document.getElementById('lessonDesc');
        this.tabVideoBtn = document.getElementById('tabVideoBtn');
        this.tabPdfBtn = document.getElementById('tabPdfBtn');
        
        this.playerContainer = document.getElementById('playerContainer');
        this.pdfContainer = document.getElementById('pdfContainer');
        this.fallbackBox = document.getElementById('fallbackBox');
        this.btnOpenDrive = document.getElementById('btnOpenDrive');
        
        this.keyPointsList = document.getElementById('keyPointsList');
        this.quizQuestion = document.getElementById('quizQuestion');
        this.quizOptions = document.getElementById('quizOptions');
        this.btnCompleteLesson = document.getElementById('btnCompleteLesson');
    }

    bindEvents() {
        this.tabVideoBtn.addEventListener('click', () => this.switchTab('video'));
        this.tabPdfBtn.addEventListener('click', () => this.switchTab('pdf'));
        this.btnCompleteLesson.addEventListener('click', () => this.toggleCompleteCurrentChapter());
    }

    renderSidebar() {
        this.sidebarList.innerHTML = '';
        this.chapters.forEach(ch => {
            const isCompleted = this.completedChapters.includes(ch.id);
            const isActive = ch.id === this.currentChapterId;
            
            const item = document.createElement('div');
            item.className = `chapter-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
            item.onclick = () => this.loadChapter(ch.id);

            item.innerHTML = `
                <div class="chapter-number">${isCompleted ? '✓' : ch.id}</div>
                <div class="chapter-details">
                    <div class="chapter-title">${ch.title}</div>
                    <div class="chapter-meta">⏱ ${ch.duration} • Cap. ${ch.id}</div>
                </div>
                <div class="chapter-status-icon">${isCompleted ? '⭐' : '❯'}</div>
            `;
            this.sidebarList.appendChild(item);
        });

        this.updateProgressUI();
    }

    updateProgressUI() {
        const total = this.chapters.length;
        const count = this.completedChapters.length;
        const pct = Math.round((count / total) * 100);
        
        this.progressBarFill.style.width = `${pct}%`;
        this.progressText.textContent = `${pct}% (${count}/${total})`;
    }

    loadChapter(id) {
        this.currentChapterId = id;
        const ch = this.chapters.find(c => c.id === id);
        if (!ch) return;

        this.lessonTitle.textContent = `Capítulo ${ch.id}: ${ch.title}`;
        this.lessonDesc.textContent = ch.description;

        // Key Points
        this.keyPointsList.innerHTML = '';
        ch.keyPoints.forEach(kp => {
            const li = document.createElement('li');
            li.textContent = kp;
            this.keyPointsList.appendChild(li);
        });

        // Quiz
        this.renderQuiz(ch.quiz);

        // Complete Button state
        const isCompleted = this.completedChapters.includes(id);
        this.btnCompleteLesson.innerHTML = isCompleted 
            ? `<span>✓ Capítulo Completado</span>` 
            : `<span>Marcar como Completado</span> ➔`;

        // Render Media Tabs
        this.renderMedia(ch);
        this.renderSidebar();
    }

    switchTab(tab) {
        this.currentTab = tab;
        this.tabVideoBtn.classList.toggle('active', tab === 'video');
        this.tabPdfBtn.classList.toggle('active', tab === 'pdf');

        const ch = this.chapters.find(c => c.id === this.currentChapterId);
        if (ch) this.renderMedia(ch);
    }

    renderMedia(ch) {
        const isVideo = this.currentTab === 'video';

        this.playerContainer.style.display = isVideo ? 'block' : 'none';
        this.pdfContainer.style.display = isVideo ? 'none' : 'block';

        if (isVideo) {
            const videoUrl = ch.driveVideoId 
                ? `https://drive.google.com/file/d/${ch.driveVideoId}/view`
                : encodeURI(ch.videoFile);
            
            if (ch.driveVideoId) {
                const videoEmbedUrl = `https://drive.google.com/file/d/${ch.driveVideoId}/preview`;
                this.playerContainer.innerHTML = `<iframe src="${videoEmbedUrl}" allow="autoplay; encrypted-media" allowfullscreen style="width:100%; height:100%; border:none; border-radius:12px;"></iframe>`;
            } else {
                this.playerContainer.innerHTML = `
                    <video controls style="width:100%; height:100%; max-height:480px; background:#000; border-radius:12px;" controlsList="nodownload">
                        <source src="${encodeURI(ch.videoFile)}" type="video/mp4">
                        Tu navegador no soporta la reproducción directa. 
                        <a href="${encodeURI(ch.videoFile)}" target="_blank" style="color:var(--accent-cyan); text-decoration:underline;">Haz clic aquí para abrir ${ch.videoFile}</a>.
                    </video>
                `;
            }

            this.btnOpenDrive.href = videoUrl;
            this.btnOpenDrive.target = "_blank";
            this.btnOpenDrive.innerHTML = `<span>🎬 Abrir Video en Google Drive (${ch.title})</span>`;

        } else {
            const pdfUrl = ch.drivePdfId 
                ? `https://drive.google.com/file/d/${ch.drivePdfId}/view`
                : DRIVE_FOLDER_URL;

            if (ch.drivePdfId) {
                const pdfEmbedUrl = `https://drive.google.com/file/d/${ch.drivePdfId}/preview`;
                this.pdfContainer.innerHTML = `<iframe src="${pdfEmbedUrl}" style="width:100%; height:100%; border:none; border-radius:12px;"></iframe>`;
            } else {
                this.pdfContainer.innerHTML = `
                    <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; padding:32px 20px; text-align:center; background:#1e293b; color:#94a3b8; border-radius:12px; box-sizing:border-box;">
                        <div style="font-size:2.8rem; margin-bottom:10px;">📄</div>
                        <h3 style="color:#f8fafc; margin-bottom:6px; font-size:1.15rem;">${ch.pdfFile}</h3>
                        <p style="font-size:0.9rem; max-width:480px; margin-bottom:16px; color:#94a3b8;">Abre la carpeta de Google Drive para ver la guía PDF correspondiente a este capítulo.</p>
                        <a href="${DRIVE_FOLDER_URL}" target="_blank" style="display:inline-flex; align-items:center; gap:8px; background:linear-gradient(135deg, #00F5A0, #00D9F6); color:#0b0f19; font-weight:700; padding:10px 20px; border-radius:8px; text-decoration:none;">📖 Abrir PDF en Google Drive</a>
                    </div>
                `;
            }

            this.btnOpenDrive.href = pdfUrl;
            this.btnOpenDrive.target = "_blank";
            this.btnOpenDrive.innerHTML = `<span>📄 Abrir PDF en Google Drive</span>`;
        }
    }

    renderQuiz(quiz) {
        this.quizQuestion.textContent = quiz.question;
        this.quizOptions.innerHTML = '';

        quiz.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.textContent = `${String.fromCharCode(65 + idx)}) ${opt}`;
            
            btn.onclick = () => {
                const allBtns = this.quizOptions.querySelectorAll('.quiz-option-btn');
                allBtns.forEach(b => b.classList.remove('correct', 'incorrect'));

                if (idx === quiz.answer) {
                    btn.classList.add('correct');
                } else {
                    btn.classList.add('incorrect');
                    allBtns[quiz.answer].classList.add('correct');
                }
            };

            this.quizOptions.appendChild(btn);
        });
    }

    toggleCompleteCurrentChapter() {
        const id = this.currentChapterId;
        const idx = this.completedChapters.indexOf(id);

        if (idx === -1) {
            this.completedChapters.push(id);
        } else {
            this.completedChapters.splice(idx, 1);
        }

        localStorage.setItem('completed_chapters', JSON.stringify(this.completedChapters));
        this.loadChapter(id);

        // Auto advance to next chapter if completed
        if (idx === -1 && id < this.chapters.length) {
            setTimeout(() => this.loadChapter(id + 1), 600);
        }
    }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CourseApp();
});
