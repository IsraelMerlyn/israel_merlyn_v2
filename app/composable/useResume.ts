// composables/useResume.ts
import type { ExperienceItem, InstitutionItem, ProjectItem, SkillCategory } from '~/type/resume'

export const useResume = () => {

    const workExperience: ExperienceItem[] = [
        {
            id: 1,
            name: 'MUNICIPIO DE TLAXIACO',
            roles: [
                {
                    id: 10,
                    title: 'Software Engineer',
                    period: 'Mayo - Octubre 2026',
                    description: 'Diseñé, arquitecté y desplegué en producción SIMTLAX, sistema municipal de planeación y auditoría bajo arquitectura hexagonal y DDD (Next.js 16, Spring Boot 3, PostgreSQL) sobre infraestructura física propia (Ubuntu Server, Docker, Nginx) con ciclo de vida completo. Implementé un asistente de IA con RAG local dentro del sistema (Ollama + Gemma), conectándolo a endpoints de datos reales con aceleración en Spring Cache. Diseñé un módulo de auditoría con IA que analiza avances físico-financieros contra reglamentos normativos mediante cortocircuito determinista para decisiones sin alucinaciones. Orquesté pipelines de ingeniería asistida por agentes CLI (Gemini, Claude) con etapas de validación e implementé control de calidad con SonarQube (complejidad cognitiva <= 15) y 80+ pruebas unitarias e integradas. Coordiné técnicamente a 5 residentes en 2 equipos.',
                    techStack: ['Spring Boot 3', 'Next.js 16', 'PostgreSQL', 'Ollama (Gemma)', 'Spring AI', 'Docker', 'DDD', 'SonarQube']
                }
            ]
        },
        {
            id: 2,
            name: 'NARAES ID S. de R.L. de C.V.',
            roles: [
                {
                    id: 20,
                    title: 'Mobile Developer (Flutter) | Remoto',
                    period: 'Marzo 2026 - Actualidad',
                    description: 'Lideré el ciclo de vida completo (E2E) y release de la aplicación móvil fschool en Google Play Store, administrando empaquetado de artefactos .aab y gestión de release en Google Play Console. Diseñé e implementé arquitectura modular bajo Feature-Sliced Design (FSD), Clean Architecture y BLoC/Cubit para dos aplicaciones móviles nativas. Implementé resolución dinámica de entornos en tiempo de ejecución (Multi-Tenant Mobile), permitiendo que un único binario .aab opere múltiples instituciones B2B. Integré flujos de trabajo asistidos por agentes LLM locales para validación de features y prototipado arquitectónico. Refactoricé la interfaz visual de una aplicación en React Native (Expo/EAS) estableciendo una librería de UI reutilizable.',
                    techStack: ['Flutter', 'Dart', 'BLoC', 'FSD', 'Clean Architecture', 'Play Store (.aab)', 'Multi-Tenant']
                },
                {
                    id: 21,
                    title: 'Frontend Engineer (Vue/Nuxt)',
                    period: 'Octubre 2025 - Junio 2026',
                    description: 'Dirigí la reingeniería y migración de una plataforma web con alta deuda técnica hacia Clean Architecture y Feature-Sliced Design con componentes modulares reutilizables. Diseñé e implementé un sistema de permisos globales para gestionar autorización de usuarios sobre vistas y componentes críticos. Construí catálogos dinámicos complejos (CRUDs relacionales) consumiendo APIs REST con validación estricta de payloads y manejo resiliente de errores.',
                    techStack: ['Vue.js', 'Nuxt 3', 'TypeScript', 'Clean Architecture', 'FSD', 'REST APIs']
                },
                {
                    id: 22,
                    title: 'Frontend Developer',
                    period: 'Diciembre 2024 - Septiembre 2025',
                    description: 'Diseñé y desarrollé interfaces dinámicas consumiendo APIs REST para módulos funcionales de la plataforma web. Implementé pruebas unitarias y de regresión con Vitest para fortalecer la estabilidad de las entregas y eliminar regresiones en producción.',
                    techStack: ['Vue.js', 'TypeScript', 'Vitest', 'REST APIs', 'Tailwind CSS']
                }
            ]
        },
        {
            id: 3,
            name: 'LA TLAXIAQUEÑA 91.5 FM',
            roles: [
                {
                    id: 30,
                    title: 'Desarrollador Móvil Android | Híbrida',
                    period: 'Septiembre - Diciembre 2024',
                    description: 'Desarrollé fragments y animaciones fluidas para la aplicación nativa utilizando Kotlin, aplicando patrones arquitectónicos MVVM para asegurar desacoplamiento y estabilidad en streaming de audio.\n\n(Roles previos por contrato: Desarrollador Backend [Spring Boot/React] en CITI VALUE IN REAL TIME [Marzo–Ago 2023], Frontend Web Developer en Inxeniux [Oct–Nov 2022] y FullStack en Bitfx [Ene–Jun 2022], enfocados en rediseño de interfaces y consumo de APIs con Vue, Bootstrap, PHP y Laravel).',
                    techStack: ['Kotlin', 'Android SDK', 'MVVM', 'Material Design']
                }
            ]
        }
    ];

    const teachingExperience: InstitutionItem[] = [
        {
            id: 1,
            name: 'INSTITUTO TECNOLÓGICO DE TLAXIACO | Presencial',
            roles: [
                {
                    id: 101,
                    title: 'Docente de Especialidad TI & Instructor Ágil',
                    period: 'Enero 2025 - Actualidad',
                    description: 'Cátedra Tecnológica: Diseño e imparto la planeación técnica de materias de especialidad: Desarrollo Web (Vue/React/Spring Boot), Desarrollo Móvil (React Native/Flutter), Inteligencia Artificial, Ciberseguridad y Cómputo en la Nube.\nInstructor de Diplomado - Desarrollo Ágil: Diseñé y dicté diplomado de actualización metodológica para docentes del TecNM en gestión de backlogs, criterios de aceptación (DoD), estimación ágil y la integración ética de herramientas de Inteligencia Artificial (Agentes) en el ciclo de vida del software.',
                    techStack: ['Flutter', 'React Native', 'Spring Boot', 'Agile', 'Scrum', 'IA']
                }
            ]
        },
        {
            id: 2,
            name: 'CENTRO ESCOLAR DE CAPACITACIÓN Y CERTIFICACIÓN EDUCATIVA | Remoto',
            roles: [
                {
                    id: 102,
                    title: 'Docente de Herramientas Tecnológicas',
                    period: 'Mayo - Agosto 2025',
                    description: 'Diseño Instruccional: Desarrollé e impartí el programa de Herramientas Tecnológicas y Educación enfocado en adopción de soluciones digitales para optimización de procesos de aprendizaje.',
                    techStack: ['Diseño Instruccional', 'E-learning', 'Herramientas Digitales']
                }
            ]
        },
        {
            id: 3,
            name: 'INSTITUTO TECNOLÓGICO SUPERIOR DE SAN MIGUEL EL GRANDE | Presencial',
            roles: [
                {
                    id: 103,
                    title: 'Docente de TI',
                    period: 'Enero - Junio 2024',
                    description: 'Impartí materias formativas en Fundamentos de Programación y Matemáticas Discretas para carreras de TI y Administración.',
                    techStack: ['Algoritmos', 'Estructuras de Datos', 'Programación']
                }
            ]
        }
    ];

    const educationHistory: InstitutionItem[] = [
        {
            id: 1,
            name: 'INEC (INSTITUTO NACIONAL DE ESTANDARIZACIÓN Y CERTIFICACIÓN)',
            roles: [
                {
                    id: 200,
                    title: 'Certificación Especialista en desarrollo de Software con Python PDEVS',
                    period: 'Mayo - Actualidad',
                    description: 'Certificación profesional en estandarización, desarrollo estructurado y patrones de arquitectura de software con Python.',
                    techStack: ['Python', 'Software Engineering', 'Testing']
                }
            ]
        },
        {
            id: 2,
            name: 'AXITY',
            roles: [
                {
                    id: 201,
                    title: 'Programa de Formación Java Full Stack (136 horas)',
                    period: 'Febrero - Mayo 2026',
                    description: 'Capacitación intensiva en desarrollo Java empresarial, bases de datos relacionales, Spring Framework, Spring Boot y microservicios.',
                    techStack: ['Java', 'Spring Boot', 'SQL', 'Git']
                }
            ]
        },
        {
            id: 3,
            name: 'TECNOLÓGICO NACIONAL DE MÉXICO',
            roles: [
                {
                    id: 202,
                    title: 'Diplomado en Pensamiento Crítico para la Educación Tecnológica',
                    period: 'Mayo 2026 - Actualidad',
                    description: 'Capacitación y diseño pedagógico orientado a incentivar metodologías de resolución de problemas e innovación técnica en ingeniería.',
                    techStack: ['Educación', 'Pensamiento Crítico']
                },
                {
                    id: 203,
                    title: 'Diplomado en Integración de Inteligencia Artificial en Escenarios de Aprendizaje',
                    period: 'Enero - Mayo 2025',
                    description: 'Estudio de modelos LLM y agentes de IA aplicados a la educación tecnológica y automatización en el ciclo de desarrollo de software.',
                    techStack: ['Inteligencia Artificial', 'Prompt Engineering']
                }
            ]
        },
        {
            id: 4,
            name: 'INSTITUTO TECNOLÓGICO DE TLAXIACO',
            roles: [
                {
                    id: 205,
                    title: 'Ingeniería en Sistemas Computacionales',
                    period: 'Agosto 2017 - Junio 2022',
                    description: 'Formación profesional en ingeniería de software, bases de datos relacionales, redes, algoritmos, arquitectura de sistemas y seguridad informática.',
                    techStack: ['Ingeniería de Software', 'Bases de Datos', 'Algoritmos']
                }
            ]
        }
    ];

    const featuredProjects: ProjectItem[] = [
        {
            id: 'predicops',
            tier: 'A',
            title: 'PREDICOPS Enterprise',
            clientOrContext: 'GovTech SaaS / Solución Enterprise',
            role: 'Lead Systems Architect & Full-Stack Engineer',
            scope: 'Arquitectura Hexagonal, Bóveda Forense Criptográfica y RAG Local Air-Gapped',
            category: 'SaaS B2B & GovTech',
            status: 'En producción',
            accessType: 'enterprise_private',
            statusLabel: 'Producción On-Premise · Air-Gapped',
            description: 'Plataforma de planeación estratégica y control presupuestal con motor documental de marca blanca y auditoría forense automatizada.',
            technicalDetail: 'Bóveda forense criptográfica (SHA-256 + extracción de metadatos EXIF/GPS) combinada con motor RAG de pre-auditoría asistido por IA local (Gemma vía Ollama) en entorno físico Air-Gapped.',
            problem: 'Desfase físico-financiero, fraude por reciclaje de evidencias fotográficas y pérdida de trazabilidad en auditorías durante el cambio de administraciones.',
            technicalChallenge: 'Desfase físico-financiero, fraude por reciclaje de evidencias fotográficas y pérdida de trazabilidad en auditorías durante el cambio de administraciones.',
            architectureDecision: 'Arquitectura Hexagonal (Spring Boot 3 + Next.js 15) con bóveda forense criptográfica (SHA-256 + EXIF/GPS) y motor RAG pre-auditoría asistido por IA local (Gemma vía Ollama) en entorno Air-Gapped.',
            metrics: [
                'Cero fugas de datos (IA Local)',
                'Prevención determinista de fraude documental',
                'Factory Reset con blindaje de cierres fiscales'
            ],
            stackByLayer: {
                backend: ['Spring Boot 3 (Java 21)', 'Spring AI', 'Spring Security 6 (RBAC)', 'Spring Data JPA'],
                frontend: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS'],
                database: ['PostgreSQL 15+', 'Ollama (Gemma Local)', 'Bóveda Criptográfica SHA-256'],
                architecture: ['Arquitectura Hexagonal', 'Auditoría Forense EXIF/GPS', 'Air-Gapped Ubuntu Server', 'Docker']
            },
            diagramMermaid: `graph TD
    Client[Next.js 15 Enterprise Web UI] -->|HTTPS / JWT| Gateway[Nginx Reverse Proxy]
    Gateway --> Core[Spring Boot 3 - Hexagonal Core]
    Core --> Vault[Boveda Forense SHA-256 + EXIF/GPS]
    Vault --> DocStore[(Evidencias Cifradas PostgreSQL)]
    Core --> PreAudit[Motor Pre-Auditoria Determinista]
    PreAudit --> RAG[RAG Orchestrator / Spring AI]
    RAG --> Ollama[Ollama Local Engine / Gemma]
    Ollama --> JSONParser[BeanOutputConverter / JSON Schema]
    JSONParser --> AuditDB[(Historico Forense Inmutable)]
    Core --> ResetEngine[Factory Reset & Blindaje Fiscal]`,
            techStack: ['Next.js 15', 'Java 21', 'Spring Boot 3', 'PostgreSQL', 'Ollama', 'Docker'],
            links: {
                demo: '#',
                repo: '#'
            }
        },
        {
            id: 'fschool',
            tier: 'A',
            title: 'fschool: Plataforma Móvil Multi-Tenant B2B',
            clientOrContext: 'NARAES ID / Google Play Store',
            role: 'Mobile Systems Architect & Lead Developer',
            scope: 'Diseño arquitectónico, desarrollo Flutter y publicación en Play Store',
            category: 'mobile',
            status: 'Play Store',
            accessType: 'play_store',
            statusLabel: 'Google Play Store Live',
            description: 'Aplicación móvil de gestión escolar publicada en Google Play Store que unifica comunicación, calificaciones y control de accesos bajo arquitectura B2B multi-inquilino.',
            technicalDetail: 'Resolución dinámica de entornos y endpoints en tiempo de ejecución (Dynamic Tenant Resolution) desde un único artefacto binario (.aab), gobernado por FSD y BLoC/Cubit.',
            problem: 'Requerimiento comercial de desplegar la plataforma para múltiples instituciones educativas privadas sin compilar, firmar ni gestionar versiones independientes en tiendas de aplicaciones para cada cliente.',
            technicalChallenge: 'Diseñar un sistema de inyección dinámica de configuración segura en el arranque del cliente móvil, manteniendo estricto aislamiento de datos, persistencia local cifrada y estabilidad reactiva.',
            architectureDecision: 'Feature-Sliced Design (FSD) y Clean Architecture en Flutter. Middleware de resolución dinámica de tenants en runtime que reconfigura endpoints y persistencia local cifrada según la institución, distribuyendo un único artefacto binario (.aab) universal.',
            metrics: [
                'Publicada y activa en Google Play Store (Ownership E2E)',
                '1 Solo Artefacto (.aab) para múltiples instituciones B2B',
                'Resolución Dinámica de Endpoints en Tiempo de Ejecución',
                '0 Acoplamiento entre Capas con FSD + Clean Architecture'
            ],
            stackByLayer: {
                mobile: ['Flutter', 'Dart', 'BLoC / Cubit', 'Dio Interceptors'],
                architecture: ['Feature-Sliced Design (FSD)', 'Clean Architecture', 'Dynamic Tenant Resolver'],
                database: ['sqflite (Local Cache)', 'Flutter Secure Storage'],
                devops: ['Google Play Console', 'Android App Bundle (.aab)']
            },
            diagramMermaid: `sequenceDiagram
    autonumber
    actor User as Estudiante / Tutor
    participant App as Flutter Mobile App (fschool)
    participant Resolver as Dynamic Tenant Resolver
    participant Storage as Secure Storage
    participant Backend as Gateway API
    
    User->>App: Ingresa Tenant ID + Credenciales
    App->>Resolver: Evalua Identificador Institucional
    Resolver->>Storage: Persiste Base URL Cifrada
    Resolver->>App: Reconfigura Cliente HTTP en Runtime
    App->>Backend: Handshake con Headers de Tenant
    Backend-->>App: Sesion Validada & UI Configurada
    Note over App,Backend: 1 solo binario .aab opera N colegios`,
            techStack: ['Flutter', 'Dart', 'BLoC', 'FSD', 'Clean Architecture', 'Play Store', 'Multi-Tenant'],
            links: {
                demo: 'https://play.google.com/store/apps/details?id=mx.com.naraes.fschool',
                repo: '#'
            }
        },
        {
            id: 'simtlax',
            tier: 'A',
            title: 'SIMTLAX: Planeación, Auditoría e IA Soberana',
            clientOrContext: 'Municipio de Tlaxiaco / Producción On-Premise',
            role: 'Software Engineer & Systems Architect',
            scope: 'Arquitectura completa y despliegue físico Air-Gapped',
            category: 'fullstack',
            status: 'En producción',
            accessType: 'enterprise_private',
            statusLabel: 'Producción On-Premise · Air-Gapped',
            description: 'Sistema empresarial municipal de planeación y auditoría técnica bajo arquitectura hexagonal y DDD, con inferencia local de IA sin dependencia de servicios cloud.',
            technicalDetail: 'Motor de auditoría normativa con cortocircuito determinista y RAG embebido con Spring AI + Ollama (Gemma) sobre Ubuntu Server sin acceso a nube pública.',
            problem: 'Imposibilidad legal y operativa de transferir expedientes técnicos y presupuestales a servicios de IA en la nube pública por estricta soberanía de datos, aunada a la lentitud del dictamen manual de obras públicas.',
            technicalChallenge: 'Ejecutar inferencia semántica y auditoría de reglas normativas en servidores físicos locales sin conexión a internet, garantizando respuestas estructuradas en esquemas JSON válidos y latencias estables.',
            architectureDecision: 'Arquitectura Hexagonal con Domain-Driven Design (DDD) en Spring Boot 3 y Next.js 16. Implementación de RAG local con Ollama (Gemma) orquestado por Spring AI, con caché en memoria (Spring Cache) y un motor de cortocircuito determinista que valida consistencia normativa antes de consultar al modelo.',
            metrics: [
                '0% Fuga de Datos (Operación 100% Air-Gapped en Ubuntu Server)',
                '100% Automatización de Dictámenes Normativos Preliminares',
                '80+ Pruebas Unitarias e Integradas (SonarQube Complejidad <= 15)',
                '5 Ingenieros Coordinados Técnicamente en 2 Células'
            ],
            stackByLayer: {
                backend: ['Spring Boot 3 (Java 21)', 'Spring AI', 'Spring Security 6 (RBAC)', 'Spring Cache'],
                frontend: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS'],
                database: ['PostgreSQL 15+', 'Ollama (Gemma Local)', 'RAG Híbrido'],
                architecture: ['Arquitectura Hexagonal', 'Domain-Driven Design (DDD)', 'Air-Gapped Ubuntu Server', 'Docker']
            },
            diagramMermaid: `graph TD
    Client[Next.js 16 Web UI] -->|HTTPS / JWT| Nginx[Nginx Reverse Proxy]
    Nginx --> Core[Spring Boot 3 - Hexagonal Core]
    Core --> Cache{Spring Cache In-Memory}
    Cache -->|Hit| Client
    Cache -->|Miss| Rules{Cortocircuito Determinista}
    Rules -->|Anomalia Normativa| Reject[Rechazo Inmediato]
    Rules -->|Validado| RAG[RAG Orchestrator / Spring AI]
    RAG --> DocStore[(PostgreSQL Data)]
    RAG --> Ollama[Ollama Local Engine / Gemma]
    Ollama --> JSONParser[BeanOutputConverter / JSON Schema]
    JSONParser --> AuditDB[(Historico de Auditoria)]`,
            techStack: ['Spring Boot 3', 'Next.js 16', 'Spring AI', 'Ollama', 'PostgreSQL', 'Docker', 'DDD', 'SonarQube'],
            links: {
                demo: '#',
                repo: '#'
            }
        },
        {
            id: 'cv-llm-lab',
            tier: 'A',
            title: 'cv-llm-lab: Ingesta Documental & Evaluación Semántica',
            clientOrContext: 'Arquitectura Backend / Enterprise AI Lab',
            role: 'Backend & AI Systems Architect',
            scope: 'Microservicio On-Premise con Spring AI',
            category: 'backend',
            status: 'En producción',
            accessType: 'open_source',
            statusLabel: 'Código Abierto / GitHub',
            description: 'Microservicio On-Premise para ingesta documental, aislamiento de PII y evaluación semántica de compatibilidad mediante Spring AI y Ollama (Gemma local).',
            technicalDetail: 'Pipeline desacoplado con Apache PDFBox 3.x para extracción determinista y BeanOutputConverter para validación de esquemas JSON estructurados sin alucinaciones.',
            problem: 'Riesgos de privacidad al enviar información personal identificable (PII) a APIs cloud y alucinaciones en evaluación de compatibilidad contra vacantes.',
            technicalChallenge: 'Extracción determinista de texto en PDFs no estructurados y garantía de respuestas en formato JSON fuertemente tipado mediante inferencia local.',
            architectureDecision: 'Pipeline desacoplado con Apache PDFBox 3.x, persistencia intermedia con Spring Data JPA y orquestación con Spring AI + Ollama (Gemma), aplicando BeanOutputConverter para forzar cumplimiento estricto de esquemas JSON.',
            metrics: [
                '100% On-Premise (0% fuga de datos sensibles/PII)',
                '100% de consistencia en contratos JSON estructurados',
                '< 3.2s tiempo promedio de extracción, inferencia y scoring'
            ],
            stackByLayer: {
                backend: ['Spring Boot 3', 'Java 17', 'Spring AI', 'Ollama (Gemma)'],
                database: ['PostgreSQL', 'Spring Data JPA', 'Apache PDFBox 3.x'],
                architecture: ['Clean Architecture', 'BeanOutputConverter', 'REST APIs']
            },
            diagramMermaid: `flowchart TD
    Client[Cliente / Multipart Request] -->|PDF o TXT| Controller[REST Ingestion Controller]
    Controller --> Parser[Apache PDFBox 3.x Parser]
    Parser -->|Texto Normalizado| Repo[(Persistencia JPA)]
    Repo --> PromptEngine[Spring AI Prompt Template]
    PromptEngine -->|Prompt + JSON Schema| Ollama[Ollama Engine / Gemma Local]
    Ollama --> OutputConverter[Spring AI BeanOutputConverter]
    OutputConverter -->|JSON Fuertemente Tipado| Client`,
            techStack: ['Spring Boot 3', 'Spring AI', 'Ollama', 'PDFBox', 'PostgreSQL', 'Jackson'],
            links: {
                demo: 'https://github.com/IsraelMerlyn/cv-llm-lab',
                repo: 'https://github.com/IsraelMerlyn/cv-llm-lab'
            }
        },
        {
            id: 'erp-obras',
            title: 'ERP Obras Públicas',
            category: 'fullstack',
            status: 'En producción',
            accessType: 'enterprise_private',
            statusLabel: 'Enterprise / Código Confidencial',
            description: 'Sistema empresarial municipal para planeación presupuestal, auditoría y bitácora de 50+ obras de infraestructura pública.',
            technicalDetail: 'Control transaccional estricto con Liquibase para migraciones sin downtime y arquitectura monolítica modular en Spring Boot 3 con frontend en Nuxt 3.',
            problem: 'Falta de trazabilidad en desembolsos presupuestales y riesgo de inconsistencias auditoras en más de 50 obras de infraestructura gubernamental.',
            technicalChallenge: 'Asegurar la integridad transaccional estricta del historial de cambios sin downtime en base de datos PostgreSQL.',
            architectureDecision: 'Monolito modular desacoplado en Spring Boot con Liquibase para versionado declarativo de esquemas de BD y seguridad RBAC.',
            metrics: [
                '50+ obras públicas gestionadas y auditadas en tiempo real',
                '0 discrepancias en versionado de base de datos PostgreSQL',
                '100% digitalización del expediente técnico-financiero municipal'
            ],
            stackByLayer: {
                backend: ['Spring Boot 3', 'Java 21', 'Spring Security', 'REST APIs'],
                frontend: ['Nuxt 3', 'Vue 3', 'TypeScript', 'Tailwind CSS'],
                database: ['PostgreSQL', 'Liquibase'],
                architecture: ['Monolito Modular', 'RBAC Security', 'Transaction Management']
            },
            techStack: ['Nuxt 3', 'Spring Boot', 'PostgreSQL', 'Liquibase', 'Spring Security', 'TypeScript'],
            links: {
                demo: '#',
                repo: '#'
            }
        },
        {
            id: 'scaneame',
            title: 'Scaneame',
            category: 'mobile',
            status: 'Play Store',
            accessType: 'play_store',
            statusLabel: 'Disponible en Google Play',
            description: 'Aplicación móvil offline-first para escaneo inteligente de documentos físicos y procesamiento local de imágenes, publicada en Google Play Store.',
            technicalDetail: 'Delegación de tareas pesadas de compresión y procesamiento de imagen a Dart Isolates para mantener 60 FPS en el hilo de UI.',
            problem: 'Lentitud y congelamientos de interfaz en teléfonos móviles al procesar y comprimir imágenes pesadas en el hilo de UI.',
            technicalChallenge: 'Ejecutar algoritmos de manipulación de píxeles sin bloquear el hilo principal (Event Loop) de Flutter.',
            architectureDecision: 'Feature-Sliced Design (FSD) + Clean Architecture y uso de Isolates para procesamiento multi-hilo en segundo plano.',
            metrics: [
                'Publicada y activa en Google Play Store',
                '60 FPS mantenidos durante compresión pesada de imágenes',
                '100% procesamiento local (Privacidad total sin servidor)'
            ],
            stackByLayer: {
                mobile: ['Flutter', 'Dart', 'BLoC / Cubit', 'Dart Isolates', 'sqflite'],
                architecture: ['Clean Architecture', 'Feature-Sliced Design (FSD)', 'Offline-First']
            },
            techStack: ['Flutter', 'Dart', 'BLoC', 'Clean Architecture', 'FSD', 'Isolates', 'sqflite'],
            links: {
                demo: 'https://play.google.com/store/apps/details?id=com.israelmerlyn.scaneame',
                repo: '#'
            }
        }
    ];

    const secondaryProjects: ProjectItem[] = [
        {
            id: 'destino-fullstack',
            title: 'Destino Fullstack',
            category: 'fullstack',
            status: 'En producción',
            accessType: 'open_source',
            statusLabel: 'Código Abierto / Web Live',
            description: 'Aplicación web interactiva para exploración turística usando renderizado híbrido (SSR/CSR) en Nuxt 3 y Supabase.',
            technicalDetail: 'Caching y revalidación asíncrona de datos con middlewares de Nitro y Supabase JS.',
            techStack: ['Nuxt 3', 'Supabase', 'Nitro', 'TypeScript', 'Tailwind CSS'],
            links: {
                demo: 'https://conocetudestino.netlify.app/',
                repo: 'https://github.com/IsraelMerlyn'
            }
        },
        {
            id: 'aniversario-tlaxiaco',
            title: 'Acreditación QR Eventos',
            category: 'fullstack',
            status: 'En producción',
            accessType: 'open_source',
            statusLabel: 'Web Evento / Live',
            description: 'Plataforma web de registro y acreditación mediante códigos QR con validación instantánea en puerta (<200ms).',
            technicalDetail: 'Lectura de QR en tiempo real e integración con API REST para sincronización instantánea de asistencia.',
            techStack: ['React', 'Supabase', 'Redux', 'QR Engine'],
            links: {
                demo: 'https://tlaxiacoaniversario.vercel.app/',
                repo: 'https://github.com/IsraelMerlyn'
            }
        }
    ];

    const projects: ProjectItem[] = [...featuredProjects, ...secondaryProjects];

    const skillCategories: SkillCategory[] = [
        {
            title: 'Agentic Engineering & AI',
            icon: 'material-symbols:terminal',
            domainDescription: 'Orquestación de agentes CLI locales y desarrollo de sistemas con LLMs On-Premise sin fuga de datos sensibles.',
            skills: [
                { name: 'Ollama & Gemma (Local LLMs)', icon: 'fa6-solid:robot' },
                { name: 'Spring AI & RAG Híbrido', icon: 'fa6-solid:server' },
                { name: 'Agentic Workflows (CLI)', icon: 'material-symbols:terminal' },
                { name: 'Structured Outputs (JSON Schema)', icon: 'material-symbols:code' },
                { name: 'Human-in-the-Loop Governance', icon: 'material-symbols:verified' },
                { name: 'Cortocircuito Determinista', icon: 'material-symbols:shield' }
            ]
        },
        {
            title: 'Mobile Architectures',
            icon: 'material-symbols:phone-android',
            domainDescription: 'Desarrollo de aplicaciones móviles modulares, arquitecturas multi-tenant y ciclo de vida E2E en tiendas oficiales.',
            skills: [
                { name: 'Flutter & Dart (Clean Arch + FSD)', icon: 'fa6-brands:flutter' },
                { name: 'BLoC & Cubit State Management', icon: 'material-symbols:memory' },
                { name: 'Multi-Tenant Runtime Resolver', icon: 'material-symbols:hub' },
                { name: 'Google Play Console & .aab Release', icon: 'fa6-brands:google-play' },
                { name: 'Dart Isolates (Multithreading)', icon: 'material-symbols:bolt' },
                { name: 'Offline-First & sqflite Storage', icon: 'material-symbols:database' }
            ]
        },
        {
            title: 'Backend & DevOps On-Premise',
            icon: 'material-symbols:dns',
            domainDescription: 'Sistemas empresariales bajo arquitectura hexagonal, versionado declarativo de bases de datos y despliegues en servidores físicos.',
            skills: [
                { name: 'Spring Boot 3 (Java 21) Hexagonal', icon: 'fa6-brands:java' },
                { name: 'Domain-Driven Design (DDD)', icon: 'material-symbols:developer-board' },
                { name: 'Liquibase Database Versioning', icon: 'material-symbols:database' },
                { name: 'Air-Gapped Ubuntu Server Deploy', icon: 'fa6-solid:server' },
                { name: 'Docker & Nginx Reverse Proxy', icon: 'fa6-brands:docker' },
                { name: 'Spring Security 6 (RBAC & JWT)', icon: 'material-symbols:lock' }
            ]
        },
        {
            title: 'Modern Web',
            icon: 'material-symbols:web',
            domainDescription: 'Interfaces web de alto rendimiento, modularidad estricta con tipado estático y pruebas automatizadas.',
            skills: [
                { name: 'Next.js 16 & React 19', icon: 'fa6-brands:react' },
                { name: 'Vue 3 & Nuxt 3 (Nitro Engine)', icon: 'fa6-brands:vuejs' },
                { name: 'TypeScript Estricto', icon: 'material-symbols:code' },
                { name: 'SonarQube (Complejidad <= 15)', icon: 'material-symbols:verified' },
                { name: 'Testing Unitario (Vitest & MockMvc)', icon: 'material-symbols:check-circle' },
                { name: 'Tailwind CSS & Web Components', icon: 'material-symbols:layers' }
            ]
        }
    ];

    return {
        workExperience,
        teachingExperience,
        educationHistory,
        featuredProjects,
        secondaryProjects,
        projects,
        skillCategories
    };
};