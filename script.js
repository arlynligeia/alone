/* ======================================
   SCRIPT: NAVEGACIÓN MENÚS Y SUBMENÚS
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🔧 Navegación iniciada');

    // FUNCIÓN: OCULTAR TODAS LAS SECCIONES Y MOSTRAR SOLO HOME
    function showOnlyHomeOnLoad() {
        document.querySelectorAll('.main-section, .subsection').forEach(section => {
            section.style.display = 'none';
        });

        const homeSection = document.getElementById('home');
        if (homeSection) {
            homeSection.style.display = 'block';
        }
       
        document.querySelectorAll('[id^="home-"]').forEach(subsection => {
           subsection.style.display = 'block';
        });
    
        // Quitar la clase is-section al volver a Home
        document.body.classList.remove('is-section');
    }

    // FUNCIÓN: NAVEGAR A UNA SECCIÓN
    function showOnlyOneSection(sectionId) {
        console.log('Mostrando SOLO:', sectionId);
       
        document.querySelectorAll('.main-section, .subsection').forEach(section => {
            section.style.display = 'none';
        });
      
        const mainSection = document.getElementById(sectionId);
        if (mainSection) {
            mainSection.style.display = 'block';

            document.querySelectorAll(`[id^="${sectionId}-"]`).forEach(subsection => {
                subsection.style.display = 'block';
            });

            mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Si NO es home, activar is-section; si es home, quitarla
            if (sectionId === 'home') {
                document.body.classList.remove('is-section');
            } else {
                document.body.classList.add('is-section');
            }
        }
    }   
    // FUNCIÓN: NAVEGAR A UNA SUBSECCIÓN
    function goToSubsection(subsectionId) {
        console.log('Yendo a subsección:', subsectionId);

        const mainSectionId = subsectionId.split('-')[0];
        showOnlyOneSection(mainSectionId);

        setTimeout(() => {
            const subsection = document.getElementById(subsectionId);
            if (subsection) {
                subsection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    // EVENTOS PARA BOTONES DEL MENÚ PRINCIPAL
    document.querySelectorAll('.menu-nav a, .menu-mobile-nav a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            showOnlyOneSection(targetId);
            history.pushState(null, null, `#${targetId}`);
        });
    });

    // EVENTOS PARA BOTONES DE SUBMENÚ
    document.querySelectorAll('.menu-nav-submenu a, .menu-mobile-nav-submenu a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            goToSubsection(targetId);
            history.pushState(null, null, `#${targetId}`);
        });
    });

    // VERIFICAR HASH AL CARGAR LA PÁGINA
    function checkInitialHash() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-')) {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    // NAVEGACIÓN DEL NAVEGADOR (atrás/adelante)
    function handleBrowserNavigation() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-')) {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    window.addEventListener('popstate', handleBrowserNavigation);

    // INICIALIZACIÓN
    checkInitialHash();
    console.log('✅ Navegación configurada correctamente');
});







/* ======================================
   SCRIPT: NAVEGACIÓN MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    console.log('📱 Navegación mobile iniciada');

    // ======================================
    // ABRIR / CERRAR MENÚ HAMBURGUESA
    // ======================================
    const botonMobile = document.querySelector('.menu-mobile-toggle');
    const menuMobile = document.querySelector('.menu-mobile-nav');

    if (botonMobile && menuMobile) {
        botonMobile.addEventListener('click', function () {
            menuMobile.classList.toggle('active');
        });
    }

    // FUNCIÓN: CERRAR MENÚ MOBILE
    function cerrarMenuMobile() {
        if (menuMobile) {
            menuMobile.classList.remove('active');
        }
    }

    // FUNCIÓN: OCULTAR TODAS LAS SECCIONES Y MOSTRAR SOLO HOME
    function showOnlyHomeOnLoad() {
        document.querySelectorAll('.main-section-mobile, .subsection-mobile').forEach(section => {
            section.style.display = 'none';
        });

        const homeSection = document.getElementById('home-mobile');
        if (homeSection) {
            homeSection.style.display = 'block';
        }

        document.querySelectorAll('[id^="home-mobile-"]').forEach(subsection => {
            subsection.style.display = 'block';
        });
    }

    // FUNCIÓN: NAVEGAR A UNA SECCIÓN
    function showOnlyOneSection(sectionId) {
        console.log('Mostrando SOLO:', sectionId);

        document.querySelectorAll('.main-section-mobile, .subsection-mobile').forEach(section => {
            section.style.display = 'none';
        });

        const mainSection = document.getElementById(sectionId);
        if (mainSection) {
            mainSection.style.display = 'block';

            document.querySelectorAll(`[id^="${sectionId}-"]`).forEach(subsection => {
                subsection.style.display = 'block';
            });

            mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // FUNCIÓN: NAVEGAR A UNA SUBSECCIÓN
    function goToSubsection(subsectionId) {
        console.log('Yendo a subsección:', subsectionId);

        const mainSectionId = subsectionId.split('-')[0] + '-mobile';
        showOnlyOneSection(mainSectionId);

        setTimeout(() => {
            const subsection = document.getElementById(subsectionId);
            if (subsection) {
                subsection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    // EVENTOS PARA BOTONES DEL MENÚ MOBILE
    document.querySelectorAll('.menu-mobile-nav a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            showOnlyOneSection(targetId);
            history.pushState(null, null, `#${targetId}`);
            cerrarMenuMobile();
        });
    });

    // EVENTOS PARA BOTONES DE SUBMENÚ MOBILE
    document.querySelectorAll('.menu-mobile-nav-submenu a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            goToSubsection(targetId);
            history.pushState(null, null, `#${targetId}`);
            cerrarMenuMobile();
        });
    });

    // VERIFICAR HASH AL CARGAR LA PÁGINA
    function checkInitialHash() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-') && hash !== 'home-mobile') {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    // NAVEGACIÓN DEL NAVEGADOR (atrás/adelante)
    function handleBrowserNavigation() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-') && hash !== 'home-mobile') {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    window.addEventListener('popstate', handleBrowserNavigation);

    // INICIALIZACIÓN
    checkInitialHash();
    console.log('✅ Navegación mobile configurada correctamente');
});







/* ======================================
   SCRIPT: NOTIFICATION PROJECTDETAILS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('projectdetails-button-close');
    const notification    = document.getElementById('projectdetails-notification');
    const notificationBtn = document.getElementById('projectdetails-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION PROJECTDETAILS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('projectdetails-button-close-mobile');
    const notificationMobile    = document.getElementById('projectdetails-notification-mobile');
    const notificationBtnMobile = document.getElementById('projectdetails-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION DETAILS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('details-button-close');
    const notification    = document.getElementById('details-notification');
    const notificationBtn = document.getElementById('details-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION DETAILS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('details-button-close-mobile');
    const notificationMobile    = document.getElementById('details-notification-mobile');
    const notificationBtnMobile = document.getElementById('details-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION SYNOPSIS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('synopsis-button-close');
    const notification    = document.getElementById('synopsis-notification');
    const notificationBtn = document.getElementById('synopsis-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION SYNOPSIS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('synopsis-button-close-mobile');
    const notificationMobile    = document.getElementById('synopsis-notification-mobile');
    const notificationBtnMobile = document.getElementById('synopsis-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION DISTRIBUTION - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('distribution-button-close');
    const notification    = document.getElementById('distribution-notification');
    const notificationBtn = document.getElementById('distribution-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION DISTRIBUTION - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('distribution-button-close-mobile');
    const notificationMobile    = document.getElementById('distribution-notification-mobile');
    const notificationBtnMobile = document.getElementById('distribution-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION BUDGET - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('budget-button-close');
    const notification    = document.getElementById('budget-notification');
    const notificationBtn = document.getElementById('budget-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION BUDGET - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('budget-button-close-mobile');
    const notificationMobile    = document.getElementById('budget-notification-mobile');
    const notificationBtnMobile = document.getElementById('budget-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION FINANCING - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('financing-button-close');
    const notification    = document.getElementById('financing-notification');
    const notificationBtn = document.getElementById('financing-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION FINANCING - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('financing-button-close-mobile');
    const notificationMobile    = document.getElementById('financing-notification-mobile');
    const notificationBtnMobile = document.getElementById('financing-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION SPONSORSHIPPACKAGES - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('sponsorshippackages-button-close');
    const notification    = document.getElementById('sponsorshippackages-notification');
    const notificationBtn = document.getElementById('sponsorshippackages-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION SPONSORSHIPPACKAGES - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('sponsorshippackages-button-close-mobile');
    const notificationMobile    = document.getElementById('sponsorshippackages-notification-mobile');
    const notificationBtnMobile = document.getElementById('sponsorshippackages-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION CROWDFUNDING - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('crowdfunding-button-close');
    const notification    = document.getElementById('crowdfunding-notification');
    const notificationBtn = document.getElementById('crowdfunding-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION CROWDFUNDING - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('crowdfunding-button-close-mobile');
    const notificationMobile    = document.getElementById('crowdfunding-notification-mobile');
    const notificationBtnMobile = document.getElementById('crowdfunding-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});





/* ======================================
   SCRIPT: NOTIFICATION TERMS AND CONDITIONS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('termsandconditions-button-close');
    const notification    = document.getElementById('termsandconditions-notification');
    const notificationBtn = document.getElementById('termsandconditions-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION TERMS AND CONDITIONS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('termsandconditions-button-close-mobile');
    const notificationMobile    = document.getElementById('termsandconditions-notification-mobile');
    const notificationBtnMobile = document.getElementById('termsandconditions-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});




/* ======================================
   SCRIPT: NOTIFICATION PRIVACY POLICY - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('privacypolicy-button-close');
    const notification    = document.getElementById('privacypolicy-notification');
    const notificationBtn = document.getElementById('privacypolicy-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION PRIVACY POLICY - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('privacypolicy-button-close-mobile');
    const notificationMobile    = document.getElementById('privacypolicy-notification-mobile');
    const notificationBtnMobile = document.getElementById('privacypolicy-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICATION COOKIE POLICY - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('cookiepolicy-button-close');
    const notification    = document.getElementById('cookiepolicy-notification');
    const notificationBtn = document.getElementById('cookiepolicy-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICATION COOKIE POLICY - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('cookiepolicy-button-close-mobile');
    const notificationMobile    = document.getElementById('cookiepolicy-notification-mobile');
    const notificationBtnMobile = document.getElementById('cookiepolicy-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});
















