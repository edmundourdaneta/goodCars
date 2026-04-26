document.addEventListener('DOMContentLoaded', function() {
    
    // constantes
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCerrar = document.querySelector('.lightbox-cerrar');
    const modalExito = document.getElementById('modal-exito');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal');
    const formContacto = document.getElementById('form-contacto');
    const botonesLang = document.querySelectorAll('.btn-lang');
    const elementosAnimar = document.querySelectorAll('.animar-scroll');
    const statsValores = document.querySelectorAll('.stat-valor');
    const galeriaImgs = document.querySelectorAll('.galeria-img');

    // estado/booleanos
    let isMenuAbierto = false;
    let isLightboxOpen = false;
    let isModalOpen = false;
    let hasScrolled = false;

    // traducciones i18n
    const traducciones = {
        es: {
            nav_inicio: 'Inicio',
            nav_servicios: 'Servicios',
            nav_galeria: 'Galería',
            nav_contacto: 'Contacto',
            hero_titulo: 'Transforma tu vehículo.<br>Define tu estilo.',
            hero_subtitulo: 'Protección y personalización premium con vinilos de la más alta calidad para coches exclusivos.',
            btn_presupuesto: 'Solicitar Presupuesto',
            btn_servicios: 'Ver Servicios',
            titulo_servicios: '¿Qué hacemos por tu coche?',
            serv_a_titulo: 'Full Wrap Premium',
            serv_a_desc: 'Cambio completo de color con acabados brillo, mate, satinado o texturizado.',
            serv_b_titulo: 'Protección PPF',
            serv_b_desc: 'Film transparente ultra resistente auto-curativo contra arañazos y chinatos.',
            serv_c_titulo: 'Chrome Delete',
            serv_c_desc: 'Eliminación de cromados y personalización de techos, espejos o interiores.',
            titulo_galeria: 'Nuestros Trabajos Recientes',
            titulo_proceso: 'Cómo trabajamos',
            paso_a_titulo: 'Consulta gratuita',
            paso_a_desc: 'Analizamos tu coche y te asesoramos sobre las mejores opciones para tu estilo y presupuesto.',
            paso_b_titulo: 'Diseño personalizado',
            paso_b_desc: 'Creamos una simulación digital para que veas el resultado antes de empezar.',
            paso_c_titulo: 'Instalación experta',
            paso_c_desc: 'Nuestro equipo certificado aplica el vinilo en instalaciones de última generación.',
            paso_d_titulo: 'Entrega y garantía',
            paso_d_desc: 'Revisamos cada detalle contigo y te entregamos documentación de garantía.',
            titulo_contacto: 'Contacta con',
            stat_coches: 'Coches Wrapeados',
            stat_anos: 'Años de Experiencia',
            stat_garantia: '% Satisfacción',
            stat_marcas: 'Marcas Premium',
            info_ubicacion: 'Ubicación',
            info_contacto: 'Teléfono y Email',
            info_horario: 'Horario',
            info_redes: 'Síguenos',
            btn_enviar: 'Enviar Solicitud',
            modal_exito_titulo: '¡Mensaje Enviado!',
            modal_exito_texto: 'Gracias por contactar con Good Cars. Hemos recibido tu solicitud y te responderemos lo antes posible.',
            btn_aceptar: 'Aceptar',
            titulo_video: 'Así trabajamos en el taller',
            video_caption: 'Más de 8 años transformando vehículos exclusivos con los mejores materiales del mercado.',
        },
        en: {
            nav_inicio: 'Home',
            nav_servicios: 'Services',
            nav_galeria: 'Gallery',
            nav_contacto: 'Contact',
            hero_titulo: 'Transform your car.<br>Define your style.',
            hero_subtitulo: 'Premium protection and customization with the highest quality vinyl wraps for exclusive cars.',
            btn_presupuesto: 'Get a Quote',
            btn_servicios: 'View Services',
            titulo_servicios: 'What do we do for your car?',
            serv_a_titulo: 'Premium Full Wrap',
            serv_a_desc: 'Full color change with gloss, matte, satin or textured finishes.',
            serv_b_titulo: 'PPF Protection',
            serv_b_desc: 'Ultra-resistant self-healing transparent film against scratches and stone chips.',
            serv_c_titulo: 'Chrome Delete',
            serv_c_desc: 'Removal of chrome elements and customization of roofs, mirrors or interiors.',
            titulo_galeria: 'Our Recent Work',
            titulo_proceso: 'How we work',
            paso_a_titulo: 'Free consultation',
            paso_a_desc: 'We analyse your car and advise you on the best options for your style and budget.',
            paso_b_titulo: 'Custom design',
            paso_b_desc: 'We create a digital simulation so you can see the result before we start.',
            paso_c_titulo: 'Expert installation',
            paso_c_desc: 'Our certified team applies the vinyl in state-of-the-art facilities.',
            paso_d_titulo: 'Delivery & warranty',
            paso_d_desc: 'We review every detail with you and hand over warranty documentation.',
            titulo_contacto: 'Contact',
            stat_coches: 'Cars Wrapped',
            stat_anos: 'Years Experience',
            stat_garantia: '% Satisfaction',
            stat_marcas: 'Premium Brands',
            info_ubicacion: 'Location',
            info_contacto: 'Phone & Email',
            info_horario: 'Opening hours',
            info_redes: 'Follow us',
            btn_enviar: 'Send Request',
            modal_exito_titulo: 'Message Sent!',
            modal_exito_texto: 'Thank you for contacting Good Cars. We have received your request and will get back to you as soon as possible.',
            btn_aceptar: 'Accept',
            titulo_video: 'How we work in the workshop',
            video_caption: 'Over 8 years transforming exclusive vehicles with the best materials on the market.',
        },
        it: {
            nav_inicio: 'Home',
            nav_servicios: 'Servizi',
            nav_galeria: 'Galleria',
            nav_contacto: 'Contatto',
            hero_titulo: 'Trasforma il tuo veicolo.<br>Definisci il tuo stile.',
            hero_subtitulo: 'Protezione e personalizzazione premium con pellicole della massima qualità per auto esclusive.',
            btn_presupuesto: 'Richiedi Preventivo',
            btn_servicios: 'Vedi Servizi',
            titulo_servicios: 'Cosa facciamo per la tua auto?',
            serv_a_titulo: 'Full Wrap Premium',
            serv_a_desc: 'Cambio di colore completo con finiture lucide, opache, satinate o testurate.',
            serv_b_titulo: 'Protezione PPF',
            serv_b_desc: 'Film trasparente ultra-resistente auto-curante contro graffi e sassolini.',
            serv_c_titulo: 'Chrome Delete',
            serv_c_desc: 'Eliminazione dei cromati e personalizzazione di tetti, specchi o interni.',
            titulo_galeria: 'I Nostri Lavori Recenti',
            titulo_proceso: 'Come lavoriamo',
            paso_a_titulo: 'Consulenza gratuita',
            paso_a_desc: 'Analizziamo la tua auto e ti consigliamo le opzioni migliori per stile e budget.',
            paso_b_titulo: 'Design personalizzato',
            paso_b_desc: 'Creiamo una simulazione digitale per vedere il risultato prima di iniziare.',
            paso_c_titulo: 'Installazione esperta',
            paso_c_desc: 'Il nostro team certificato applica il vinile in strutture all\'avanguardia.',
            paso_d_titulo: 'Consegna e garanzia',
            paso_d_desc: 'Rivediamo ogni dettaglio con te e consegniamo la documentazione di garanzia.',
            titulo_contacto: 'Contatta',
            stat_coches: 'Auto Wrappate',
            stat_anos: 'Anni di Esperienza',
            stat_garantia: '% Soddisfazione',
            stat_marcas: 'Marchi Premium',
            info_ubicacion: 'Posizione',
            info_contacto: 'Telefono ed Email',
            info_horario: 'Orari',
            info_redes: 'Seguici',
            btn_enviar: 'Invia Richiesta',
            modal_exito_titulo: 'Messaggio Inviato!',
            modal_exito_texto: 'Grazie per aver contattato Good Cars. Abbiamo ricevuto la tua richiesta e ti risponderemo il prima possibile.',
            btn_aceptar: 'Accetta',
            titulo_video: 'Come lavoriamo in officina',
            video_caption: 'Oltre 8 anni a trasformare veicoli esclusivi con i migliori materiali sul mercato.',
        },
    };

    // funciones

    // menu hamburguesa
    function abrirMenuHandler() {
        isMenuAbierto = !isMenuAbierto;
        if (nav) nav.classList.toggle('nav--abierto', isMenuAbierto);
        if (menuToggle) menuToggle.classList.toggle('menu-toggle--abierto', isMenuAbierto);
        if (menuToggle) menuToggle.setAttribute('aria-expanded', isMenuAbierto);
        document.body.style.overflow = isMenuAbierto ? 'hidden' : '';
    }

    function cerrarMenuHandler() {
        if (!isMenuAbierto) return;
        isMenuAbierto = false;
        if (nav) nav.classList.remove('nav--abierto');
        if (menuToggle) menuToggle.classList.remove('menu-toggle--abierto');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
    }

    // header scroll
    function scrollHeaderHandler() {
        hasScrolled = window.scrollY > 60;
        if (header) header.classList.toggle('header--scrolled', hasScrolled);
    }

    // lightbox
    function abrirLightboxHandler(evento) {
    const img = evento.currentTarget;
    if (!img || !img.src) return;
    if (lightboxImg) lightboxImg.src = img.src;
    if (lightboxImg) lightboxImg.alt = img.alt || 'Imagen ampliada';
    isLightboxOpen = true;
    if (lightbox) {
        lightbox.classList.add('lightbox--visible');
        lightbox.setAttribute('aria-hidden', false);
        lightbox.removeAttribute('inert');
    }
    if (lightboxCerrar) lightboxCerrar.setAttribute('tabindex', '0');
    document.body.style.overflow = 'hidden';
}

    function cerrarLightboxHandler() {
    if (!isLightboxOpen) return;
    isLightboxOpen = false;
    if (lightbox) {
        lightbox.classList.remove('lightbox--visible');
        lightbox.setAttribute('aria-hidden', true);
        lightbox.setAttribute('inert', '');
    }
    if (lightboxCerrar) lightboxCerrar.setAttribute('tabindex', '-1');
    document.body.style.overflow = '';
}

    // modal
    function mostrarModalHandler() {
        isModalOpen = true;
        if (modalExito) modalExito.classList.add('modal-exito--visible');
        if (modalExito) modalExito.setAttribute('aria-hidden', false);
        if (btnCerrarModal) btnCerrarModal.setAttribute('tabindex', '0');
        document.body.style.overflow = 'hidden';
    }

    function cerrarModalHandler() {
        if (!isModalOpen) return;
        isModalOpen = false;
        if (modalExito) modalExito.classList.remove('modal-exito--visible');
        if (modalExito) modalExito.setAttribute('aria-hidden', true);
        if (btnCerrarModal) btnCerrarModal.setAttribute('tabindex', '-1');
        document.body.style.overflow = '';
    }

    function teclaEscapeHandler(evento) {
        if (evento.key !== 'Escape') return;
        if (isLightboxOpen) cerrarLightboxHandler();
        if (isModalOpen) cerrarModalHandler();
        if (isMenuAbierto) cerrarMenuHandler();
    }

    // formulario
    async function envioFormHandler(evento) {
        evento.preventDefault();
        const btnEnviar = document.getElementById('btn-enviar-form');
        if (btnEnviar) btnEnviar.disabled = true;
        if (btnEnviar) btnEnviar.textContent = 'Enviando...';

        try {
            const datos = new FormData(formContacto);
            const respuesta = await fetch(formContacto.action, {
                method: 'POST',
                body: datos,
            });
            const resultado = await respuesta.json();

            if (resultado.success) {
                formContacto.reset();
                mostrarModalHandler();
            } else {
                alert('Ha ocurrido un error. Por favor, inténtalo de nuevo.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error de conexión. Por favor, comprueba tu conexión a internet.');
        } finally {
            if (btnEnviar) btnEnviar.disabled = false;
            if (btnEnviar) btnEnviar.textContent = 'Enviar Solicitud';
        }
    }

    // idioma
    function cambiarIdiomaHandler(evento) {
        const lang = evento.currentTarget.dataset.lang;
        botonesLang.forEach(btn => {
            const isActive = btn.dataset.lang === lang;
            btn.classList.toggle('activo', isActive);
            btn.setAttribute('aria-pressed', isActive);
        });
        aplicarTraducciones(lang);
    }

    function setContenido(elemento, texto) {
        if (texto.includes('<')) {
            elemento.innerHTML = texto;
        } else {
            elemento.textContent = texto;
        }
    }

    function aplicarTraducciones(lang) {
        const textos = traducciones[lang] || traducciones.es;
        const elementosTrad = document.querySelectorAll('[data-i18n]');
        elementosTrad.forEach(el => {
            const clave = el.dataset.i18n;
            const texto = textos[clave];
            if (!texto) return;
            setContenido(el, texto);
        });
    }

    // contadores
    function animarContador(elemento) {
        const target = parseInt(elemento.dataset.target, 10);
        const duracion = 1800;
        let inicio = null;

        function pasoAnimacion(timestamp) {
            inicio = inicio || timestamp;
            const progreso = Math.min((timestamp - inicio) / duracion, 1);
            const valorActual = Math.round(progreso * target);
            elemento.textContent = valorActual;
            if (progreso < 1) requestAnimationFrame(pasoAnimacion);
        }

        requestAnimationFrame(pasoAnimacion);
    }

    function iniciarObserverScroll() {
        const observer = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (!entrada.isIntersecting) return;
                entrada.target.classList.add('animar-scroll--visible');
                observer.unobserve(entrada.target);
            });
        }, { threshold: 0.15 });

        elementosAnimar.forEach(el => observer.observe(el));
    }

    function iniciarObserverStats() {
        const observer = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (!entrada.isIntersecting) return;
                animarContador(entrada.target);
                observer.unobserve(entrada.target);
            });
        }, { threshold: 0.5 });

        statsValores.forEach(el => observer.observe(el));
    }

    // event listeners/disparadores de eventos

    if (menuToggle) menuToggle.addEventListener('click', abrirMenuHandler);
    if (nav) {
        nav.querySelectorAll('a').forEach(enlace =>
            enlace.addEventListener('click', cerrarMenuHandler)
        );
    }

    window.addEventListener('scroll', scrollHeaderHandler, { passive: true });

    if (galeriaImgs.length > 0) {
        galeriaImgs.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', abrirLightboxHandler);
        });
    }

    if (lightboxCerrar) lightboxCerrar.addEventListener('click', cerrarLightboxHandler);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) cerrarLightboxHandler();
        });
    }

    if (btnCerrarModal) btnCerrarModal.addEventListener('click', cerrarModalHandler);
    if (modalExito) {
        modalExito.addEventListener('click', (e) => {
            if (e.target === modalExito) cerrarModalHandler();
        });
    }

    document.addEventListener('keydown', teclaEscapeHandler);

    if (formContacto) formContacto.addEventListener('submit', envioFormHandler);

    if (botonesLang.length > 0) {
        botonesLang.forEach(btn =>
            btn.addEventListener('click', cambiarIdiomaHandler)
        );
    }

    // observadores
    iniciarObserverScroll();
    iniciarObserverStats();

    scrollHeaderHandler();
});