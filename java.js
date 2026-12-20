<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Singularidad Cuarzo Nórdico: Edición J</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Fuentes: Bricolage Grotesque, Inter y Space Mono -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Inter:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        display: ['Bricolage Grotesque', 'sans-serif'],
                        sans: ['Inter', 'sans-serif'],
                        mono: ['Space Mono', 'monospace'],
                    },
                    colors: {
                        nordic: '#f1f5f4',
                        charcoal: '#1c2423',
                        glacier: '#0e7490',
                        fjord: '#155e75',
                        roseclay: '#be123c',
                        mist: '#e2eceb'
                    }
                }
            }
        }
    </script>

    <style>
        /* Estética Minimalista Nórdica / Revista de Arquitectura en gris hielo, cian glaciar, carbón y rosa arcilla */
        body {
            background-color: #f1f5f4;
            color: #1c2423;
        }

        .nordic-box {
            background: #ffffff;
            border: 1px solid rgba(28, 36, 35, 0.12);
        }

        /* Optimización para guardar / imprimir en .PDF */
        @media print {
            body {
                background: #ffffff !important;
                color: #111827 !important;
            }
            .no-print {
                display: none !important;
            }
            .nordic-box {
                border: 1px solid #cbd5e1 !important;
                break-inside: avoid;
            }
            .print-header-j {
                display: block !important;
            }
        }
    </style>
</head>
<body class="antialiased selection:bg-glacier selection:text-white">

    <!-- Notificación flotante (sin alert) -->
    <div id="toast-j" class="fixed bottom-6 left-6 z-50 transition-all duration-300 opacity-0 translate-y-6 pointer-events-none no-print">
        <div class="bg-charcoal text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium">
            <i class="fa-solid fa-snowflake text-cyan-300"></i>
            <span id="toast-j-msg">Listo</span>
        </div>
    </div>

    <!-- Barra lateral fija en escritorio / superior en móvil -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-charcoal/10 no-print">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="#" class="flex items-center gap-3">
                <span class="w-8 h-8 rounded-md bg-charcoal text-white flex items-center justify-center font-mono text-xs font-bold">
                    J10
                </span>
                <div class="leading-none">
                    <span class="font-display font-bold text-lg text-charcoal tracking-tight block">CUARZO<span class="text-glacier">.AI</span></span>
                    <span class="font-mono text-[10px] text-charcoal/60 uppercase tracking-widest">Edición J • Singularidad</span>
                </div>
            </a>

            <nav class="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-charcoal/70">
                <a href="#definicion-j" class="hover:text-glacier transition">01_Concepto</a>
                <a href="#medidor-j" class="hover:text-glacier transition">02_Impacto</a>
                <a href="#musk-j" class="hover:text-glacier transition">03_Elon_Musk</a>
                <a href="#guion-j" class="hover:text-glacier transition">04_Guion_2m</a>
                <a href="#fuentes-j" class="hover:text-glacier transition">05_Fuentes</a>
            </nav>

            <button onclick="exportarPDF_J()" class="bg-glacier hover:bg-fjord text-white font-semibold px-4 py-2 rounded-lg text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer">
                <i class="fa-solid fa-file-pdf"></i>
                <span>Guardar PDF</span>
            </button>
        </div>
    </header>

    <!-- Encabezado exclusivo para PDF -->
    <div class="hidden print-header-j max-w-4xl mx-auto pt-8 pb-4 border-b-2 border-charcoal mb-6 px-4">
        <p class="font-mono text-xs uppercase text-slate-500">Documento de Investigación • Edición J</p>
        <h1 class="font-display text-3xl font-bold mt-1">La Superinteligencia en la Era de la Singularidad</h1>
        <p class="text-sm text-slate-600 mt-1">Análisis sobre automejora autónoma de la IA, postura de Elon Musk y fuentes bibliográficas.</p>
    </div>

    <!-- Portada Asimétrica Estilo Revista de Arquitectura -->
    <section class="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="nordic-box rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-8 p-8 sm:p-12 lg:p-16 space-y-6">
                <span class="inline-block font-mono text-xs font-bold uppercase tracking-widest text-roseclay bg-roseclay/10 px-3 py-1 rounded">
                    Investigación Académica • Futuro Cercano
                </span>

                <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-charcoal leading-[1.05] tracking-tight">
                    La Superinteligencia en la Era de la <span class="text-glacier">Singularidad</span>
                </h1>

                <p class="text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-2xl">
                    Imagina el instante exacto en que la Inteligencia Artificial deja de ser una simple herramienta programada por nosotros y se vuelve tan avanzada que puede <strong>mejorarse a sí misma sin ayuda humana</strong>, creando una <strong>Superinteligencia</strong> millones de veces más lista que todas las mentes de la Tierra juntas.
                </p>

                <div class="flex flex-wrap gap-3 pt-2 no-print">
                    <a href="#definicion-j" class="px-6 py-3 rounded-lg bg-charcoal hover:bg-glacier text-white font-semibold text-sm transition flex items-center gap-2">
                        <span>Explorar Contenido</span>
                        <i class="fa-solid fa-arrow-down text-xs"></i>
                    </a>
                    <a href="#guion-j" class="px-6 py-3 rounded-lg bg-mist hover:bg-slate-200 text-charcoal font-semibold text-sm transition flex items-center gap-2">
                        <i class="fa-solid fa-microphone text-roseclay"></i>
                        <span>Guion Avatar (≤ 2 min)</span>
                    </a>
                </div>
            </div>

            <div class="lg:col-span-4 bg-charcoal text-white p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                    <span class="font-mono text-xs text-cyan-300 uppercase tracking-widest block mb-4">Síntesis Ejecutiva</span>
                    <div class="space-y-4 text-sm text-slate-200">
                        <div class="border-l-2 border-cyan-400 pl-3">
                            <span class="font-bold text-white block">Punto de Quiebre</span>
                            La IA se mejora a sí misma sin intervención humana.
                        </div>
                        <div class="border-l-2 border-rose-400 pl-3">
                            <span class="font-bold text-white block">Escala Intelectual</span>
                            Millones de veces más lista que toda la humanidad junta.
                        </div>
                        <div class="border-l-2 border-slate-400 pl-3">
                            <span class="font-bold text-white block">Elon Musk</span>
                            Señala que este avance tecnológico ya ha llegado.
                        </div>
                    </div>
                </div>
                <div class="pt-4 border-t border-white/15 font-mono text-[11px] text-slate-400">
                    FORMATO: WEB INTERACTIVA + .PDF
                </div>
            </div>
        </div>
    </section>

    <!-- 01. Conceptos Fundamentales -->
    <section id="definicion-j" class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex items-end justify-between border-b border-charcoal/15 pb-4">
            <div>
                <span class="font-mono text-xs text-glacier font-bold uppercase tracking-widest">01 / Fundamentos</span>
                <h2 class="font-display text-3xl sm:text-4xl font-bold text-charcoal mt-1">Tres fases hacia la Singularidad</h2>
            </div>
            <span class="hidden sm:inline font-mono text-xs text-charcoal/50">TRANSICIÓN COGNITIVA</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="nordic-box rounded-xl p-6 space-y-3">
                <span class="font-mono text-xs font-bold text-charcoal/50">01 — BASE</span>
                <h3 class="font-display text-xl font-bold text-charcoal">IA como herramienta</h3>
                <p class="text-sm text-charcoal/75 leading-relaxed">
                    Hoy la inteligencia artificial depende del diseño, los datos y las actualizaciones creadas manualmente por ingenieros y equipos humanos.
                </p>
            </div>

            <div class="nordic-box rounded-xl p-6 space-y-3 border-t-4 border-t-glacier">
                <span class="font-mono text-xs font-bold text-glacier">02 — QUIEBRE</span>
                <h3 class="font-display text-xl font-bold text-charcoal">Automejora autónoma</h3>
                <p class="text-sm text-charcoal/75 leading-relaxed">
                    El sistema aprende a analizar su propio código, corregir sus errores y diseñar versiones más potentes sin requerir ayuda humana.
                </p>
            </div>

            <div class="nordic-box rounded-xl p-6 space-y-3 border-t-4 border-t-roseclay">
                <span class="font-mono text-xs font-bold text-roseclay">03 — ESCALA</span>
                <h3 class="font-display text-xl font-bold text-charcoal">Superinteligencia</h3>
                <p class="text-sm text-charcoal/75 leading-relaxed">
                    Nace una mente artificial millones de veces más inteligente que todas las mentes de la Tierra juntas, con impacto global irreversible.
                </p>
            </div>
        </div>
    </section>

    <!-- 02. Selector Interactivo de Prioridad Social -->
    <section id="medidor-j" class="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 no-print">
        <div class="nordic-box rounded-2xl p-6 sm:p-10 space-y-6">
            <div>
                <span class="font-mono text-xs text-glacier font-bold uppercase tracking-widest">02 / Panel Interactivo</span>
                <h2 class="font-display text-2xl sm:text-3xl font-bold text-charcoal mt-1">¿Qué debemos vigilar ante la Superinteligencia?</h2>
            </div>

            <div class="flex flex-wrap gap-2">
                <button onclick="cambiarPilar('seguridad')" id="pilar-seguridad" class="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-charcoal text-white cursor-pointer transition">
                    Seguridad y Control
                </button>
                <button onclick="cambiarPilar('ciencia')" id="pilar-ciencia" class="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-mist text-charcoal hover:bg-slate-200 cursor-pointer transition">
                    Avance Científico
                </button>
                <button onclick="cambiarPilar('sociedad')" id="pilar-sociedad" class="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-mist text-charcoal hover:bg-slate-200 cursor-pointer transition">
                    Impacto Social
                </button>
            </div>

            <div class="bg-nordic border border-charcoal/10 rounded-xl p-6 space-y-3">
                <div class="flex items-center justify-between">
                    <h3 id="pilar-titulo" class="font-display text-xl font-bold text-charcoal">Seguridad y Alineamiento</h3>
                    <span id="pilar-tag" class="font-mono text-xs font-bold text-roseclay">PRIORIDAD ALTA</span>
                </div>
                <p id="pilar-desc" class="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                    Asegurar que una inteligencia millones de veces más lista que nosotros comparta valores humanos y mantenga objetivos seguros para la civilización.
                </p>
                <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div id="pilar-barra" class="bg-roseclay h-full rounded-full transition-all duration-500" style="width: 95%"></div>
                </div>
            </div>
        </div>
    </section>

    <!-- 03. Postura de Elon Musk -->
    <section id="musk-j" class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-fjord text-white rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 space-y-4">
                <span class="font-mono text-xs text-cyan-200 uppercase tracking-widest">03 / Contexto Actual</span>
                <h2 class="font-display text-3xl sm:text-4xl font-bold">Elon Musk: “Este avance ha llegado”</h2>
                <p class="text-cyan-50/90 text-sm sm:text-base leading-relaxed">
                    Empresarios tecnológicos como <strong>Elon Musk</strong> sostienen que el avance hacia la Singularidad ya está aquí. El crecimiento acelerado de la capacidad de cómputo y el desarrollo de modelos cada vez más autónomos confirman que vivimos el inicio de una nueva era tecnológica.
                </p>
            </div>
            <div class="lg:col-span-4 bg-white/10 border border-white/20 rounded-xl p-6 space-y-2.5 text-sm">
                <p><i class="fa-solid fa-check text-cyan-300 mr-2"></i>Cómputo en expansión rápida</p>
                <p><i class="fa-solid fa-check text-cyan-300 mr-2"></i>Sistemas con mayor autonomía</p>
                <p><i class="fa-solid fa-check text-cyan-300 mr-2"></i>Debate ético imprescindible</p>
            </div>
        </div>
    </section>

    <!-- 04. Guion para Avatar con Voz Clonada (Máx. 2 Minutos) -->
    <section id="guion-j" class="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 no-print">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
                <span class="font-mono text-xs text-roseclay font-bold uppercase tracking-widest">04 / Video con Avatar</span>
                <h2 class="font-display text-2xl sm:text-3xl font-bold text-charcoal mt-1">Guion para Voz Clonada (Máx. 2 Min)</h2>
                <p class="text-xs sm:text-sm text-charcoal/70 mt-1">
                    Duración estimada: ~1 minuto 40 segundos. Listo para grabar con tu avatar e imágenes de apoyo.
                </p>
            </div>
            <button onclick="copiarGuionJ()" class="bg-roseclay hover:bg-rose-800 text-white font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition flex items-center gap-2 self-start sm:self-auto cursor-pointer">
                <i class="fa-regular fa-copy"></i>
                <span>Copiar Guion</span>
            </button>
        </div>

        <div id="texto-guion-j" class="nordic-box rounded-2xl p-6 sm:p-8 space-y-4 text-sm sm:text-base text-charcoal/85 leading-relaxed">
            <p><strong class="font-mono text-glacier">[0:00 - 0:25]</strong> Imagina el momento exacto en el futuro cercano llamado la Singularidad: cuando la Inteligencia Artificial deja de ser una simple herramienta y comienza a mejorarse a sí misma sin ayuda humana.</p>
            <p><strong class="font-mono text-glacier">[0:25 - 0:55]</strong> Con cada mejora automática, su capacidad se multiplica sin freno. Así nace una Superinteligencia millones de veces más lista que todas las mentes de la Tierra juntas.</p>
            <p><strong class="font-mono text-glacier">[0:55 - 1:25]</strong> Según empresarios tecnológicos como Elon Musk, este avance ya ha llegado. Esto abre grandes oportunidades científicas, pero también exige garantizar que siempre beneficie a la humanidad.</p>
            <p><strong class="font-mono text-glacier">[1:25 - 1:40]</strong> Entender la Singularidad hoy nos prepara para el futuro que ya comenzó.</p>
        </div>
    </section>

    <!-- 05. Fuentes de Información -->
    <section id="fuentes-j" class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-charcoal/15">
        <div class="mb-6">
            <span class="font-mono text-xs text-glacier font-bold uppercase tracking-widest">05 / Referencias</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-charcoal mt-1">Fuentes de Información</h2>
            <p class="text-xs sm:text-sm text-charcoal/70 mt-1">Incluidas automáticamente al exportar o guardar como .PDF.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-charcoal/85">
            <div class="nordic-box p-4 rounded-xl">
                <strong>1.</strong> Bostrom, N. (2014). <em>Superintelligence: Paths, Dangers, Strategies</em>. Oxford University Press.
            </div>
            <div class="nordic-box p-4 rounded-xl">
                <strong>2.</strong> Vinge, V. (1993). <em>The Coming Technological Singularity</em>. NASA / Vision-21 Symposium.
            </div>
            <div class="nordic-box p-4 rounded-xl">
                <strong>3.</strong> Kurzweil, R. (2005 / 2024). <em>The Singularity Is Near</em> y <em>The Singularity Is Nearer</em>. Viking.
            </div>
            <div class="nordic-box p-4 rounded-xl">
                <strong>4.</strong> Good, I. J. (1965). <em>Speculations Concerning the First Ultraintelligent Machine</em>. Advances in Computers.
            </div>
            <div class="nordic-box p-4 rounded-xl md:col-span-2">
                <strong>5.</strong> Musk, E. y reportes recientes sobre cómputo, IA avanzada y transición hacia la Superinteligencia (2024–2026).
            </div>
        </div>
    </section>

    <footer class="py-8 text-center text-xs font-mono text-charcoal/60 no-print">
        CUARZO.AI • La Superinteligencia en la Era de la Singularidad (Edición J)
    </footer>

    <script>
        function avisarJ(msg) {
            const box = document.getElementById('toast-j');
            const txt = document.getElementById('toast-j-msg');
            txt.textContent = msg;
            box.classList.remove('opacity-0', 'translate-y-6');
            setTimeout(() => {
                box.classList.add('opacity-0', 'translate-y-6');
            }, 3000);
        }

        function exportarPDF_J() {
            avisarJ('Preparando documento para guardar en .PDF...');
            setTimeout(() => {
                window.print();
            }, 350);
        }

        function copiarGuionJ() {
            const texto = document.getElementById('texto-guion-j').innerText;
            const area = document.createElement('textarea');
            area.value = texto;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy');
                avisarJ('Guion copiado para tu avatar.');
            } catch (e) {
                avisarJ('No se pudo copiar el guion.');
            }
            document.body.removeChild(area);
        }

        const pilares = {
            seguridad: {
                titulo: "Seguridad y Alineamiento",
                tag: "PRIORIDAD ALTA",
                desc: "Asegurar que una inteligencia millones de veces más lista que nosotros comparta valores humanos y mantenga objetivos seguros para la civilización.",
                ancho: "95%",
                color: "bg-roseclay"
            },
            ciencia: {
                titulo: "Avance Científico Acelerado",
                tag: "IMPACTO GLOBAL",
                desc: "Impulsar descubrimientos en medicina, energía y nuevos materiales resolviendo problemas que tomarían siglos a la investigación tradicional.",
                ancho: "88%",
                color: "bg-glacier"
            },
            sociedad: {
                titulo: "Adaptación Económica y Social",
                tag: "RETO CONTINUO",
                desc: "Preparar la educación, el trabajo y las normas públicas para convivir con sistemas mucho más capaces que la inteligencia humana promedio.",
                ancho: "82%",
                color: "bg-charcoal"
            }
        };

        function cambiarPilar(clave) {
            const p = pilares[clave];
            document.getElementById('pilar-titulo').textContent = p.titulo;
            document.getElementById('pilar-tag').textContent = p.tag;
            document.getElementById('pilar-desc').textContent = p.desc;
            const barra = document.getElementById('pilar-barra');
            barra.style.width = p.ancho;
            barra.className = `${p.color} h-full rounded-full transition-all duration-500`;

            ['seguridad', 'ciencia', 'sociedad'].forEach((k) => {
                const btn = document.getElementById(`pilar-${k}`);
                if (k === clave) {
                    btn.className = "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-charcoal text-white cursor-pointer transition";
                } else {
                    btn.className = "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-mist text-charcoal hover:bg-slate-200 cursor-pointer transition";
                }
            });
        }
    </script>
</body>
</html>