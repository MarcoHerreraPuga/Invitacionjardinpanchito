(function() {
    // ---------- ESTRELLAS BRILLANTES EN MOVIMIENTO POR TODA LA PANTALLA ----------
    function createRoamingStars(container, count, sizeRange, durationRange) {
        if (!container) return;

        const glyphs = ['★', '✦', '✧', '★'];
        const palette = [
            { color: '#ffb703', glow: 'rgba(255, 183, 3, 0.85)' },
            { color: '#ffd166', glow: 'rgba(255, 209, 102, 0.85)' },
            { color: '#ff758f', glow: 'rgba(255, 117, 143, 0.75)' },
            { color: '#4ea8de', glow: 'rgba(78, 168, 222, 0.75)' },
            { color: '#a78bfa', glow: 'rgba(167, 139, 250, 0.75)' },
            { color: '#43aa8b', glow: 'rgba(67, 170, 139, 0.7)' }
        ];

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < count; i++) {
            const star = document.createElement('span');
            star.className = 'roaming-star';

            const inner = document.createElement('span');
            inner.className = 'roaming-star-inner';
            inner.textContent = glyphs[i % glyphs.length];

            const tone = palette[i % palette.length];
            const size = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);
            const moveDur = durationRange[0] + Math.random() * (durationRange[1] - durationRange[0]);
            const shineDur = 1.2 + Math.random() * 1.6;

            const x1 = `${(Math.random() * 96).toFixed(1)}vw`;
            const y1 = `${(Math.random() * 96).toFixed(1)}vh`;
            const x2 = `${(Math.random() * 96).toFixed(1)}vw`;
            const y2 = `${(Math.random() * 96).toFixed(1)}vh`;
            const x3 = `${(Math.random() * 96).toFixed(1)}vw`;
            const y3 = `${(Math.random() * 96).toFixed(1)}vh`;

            star.style.setProperty('--x1', x1);
            star.style.setProperty('--y1', y1);
            star.style.setProperty('--x2', x2);
            star.style.setProperty('--y2', y2);
            star.style.setProperty('--x3', x3);
            star.style.setProperty('--y3', y3);
            star.style.setProperty('--move-dur', `${moveDur.toFixed(1)}s`);
            star.style.setProperty('--move-delay', `-${(Math.random() * moveDur).toFixed(1)}s`);

            inner.style.setProperty('--star-size', `${size.toFixed(0)}px`);
            inner.style.setProperty('--star-color', tone.color);
            inner.style.setProperty('--star-glow', tone.glow);
            inner.style.setProperty('--shine-dur', `${shineDur.toFixed(2)}s`);
            inner.style.setProperty('--shine-delay', `-${(Math.random() * shineDur).toFixed(2)}s`);

            star.appendChild(inner);
            fragment.appendChild(star);
        }

        container.appendChild(fragment);
    }

    createRoamingStars(document.getElementById('screenStarsBg'), 22, [16, 30], [14, 26]);
    createRoamingStars(document.getElementById('screenStarsFg'), 14, [11, 20], [12, 22]);

    // ---------- ANIMACIONES AL ENTRAR EN PANTALLA ----------
    const dynamicSections = document.querySelectorAll(
        '.students-section, .promo-section, .itinerary-section, .closing-message'
    );

    function revealAllDynamicSections() {
        dynamicSections.forEach(section => section.classList.add('in-view'));
    }

    function initScrollReveal() {
        if (!('IntersectionObserver' in window)) {
            revealAllDynamicSections();
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.04, rootMargin: '0px 0px -15px 0px' }
        );

        dynamicSections.forEach(section => observer.observe(section));
    }

    // ---------- MÚSICA DE FONDO Y APERTURA DEL SOBRE ----------
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const envelopeOverlay = document.getElementById('envelopeOverlay');
    const envelopeBtn = document.getElementById('envelopeBtn');
    const envelopeHint = document.getElementById('envelopeHint');
    let isOpening = false;

    function updateMusicUI(isPlaying) {
        if (!musicToggle) return;
        musicToggle.classList.toggle('playing', isPlaying);
        musicToggle.classList.toggle('muted', !isPlaying);
        musicToggle.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
        musicToggle.setAttribute('aria-label', isPlaying ? 'Pausar música' : 'Reproducir música');
        musicToggle.innerHTML = isPlaying
            ? '<i class="fas fa-music" aria-hidden="true"></i> <span>Música</span>'
            : '<i class="fas fa-volume-mute" aria-hidden="true"></i> <span>Silencio</span>';
    }

    function startMusic() {
        if (!bgMusic) return;
        bgMusic.currentTime = 0;
        const playPromise = bgMusic.play();
        if (playPromise && typeof playPromise.then === 'function') {
            playPromise
                .then(() => updateMusicUI(true))
                .catch(() => updateMusicUI(false));
        } else {
            updateMusicUI(!bgMusic.paused);
        }
    }

    if (musicToggle && bgMusic) {
        musicToggle.addEventListener('click', function() {
            if (bgMusic.paused) {
                bgMusic.play()
                    .then(() => updateMusicUI(true))
                    .catch(() => updateMusicUI(false));
            } else {
                bgMusic.pause();
                updateMusicUI(false);
            }
        });
    }

    function revealInvitation() {
        document.body.classList.remove('envelope-active');
        document.body.classList.add('invitation-visible');
        if (envelopeOverlay) {
            envelopeOverlay.style.display = 'none';
        }
        window.scrollTo(0, 0);
        requestAnimationFrame(initScrollReveal);
    }

    if (envelopeBtn && envelopeOverlay) {
        envelopeBtn.addEventListener('click', function() {
            if (isOpening) return;
            isOpening = true;

            startMusic();

            envelopeBtn.classList.add('opening');
            if (envelopeHint) {
                envelopeHint.classList.add('hidden');
            }

            setTimeout(() => {
                envelopeOverlay.classList.add('closing');
            }, 950);

            setTimeout(revealInvitation, 1450);
        });
    } else {
        revealInvitation();
    }

    // ---------- CUENTA REGRESIVA ----------
    // Fecha objetivo: 17 de diciembre de 2026, 10:00 a.m. (hora local)
    const targetDate = new Date(2026, 11, 17, 10, 0, 0).getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    let countdownTimer = null;

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            // Si la fecha ya pasó, mostrar ceros y detener intervalo
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            if (countdownTimer) {
                clearInterval(countdownTimer);
            }
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = days.toString().padStart(2, '0');
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
    }

    // Actualizar cada segundo
    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);

    // ---------- ITINERARIO EN ÁRBOL (COLOCAR HORAS CON EL CURSOR) ----------
    const itinerarySection = document.getElementById('itinerarySection');
    const treeItinerary = document.getElementById('treeItinerary');
    const treeHint = document.getElementById('treeHint');
    let hoursPlaced = false;

    function placeItineraryHours() {
        if (hoursPlaced || !treeItinerary) return;
        hoursPlaced = true;
        treeItinerary.classList.add('hours-placed');
        if (treeHint) {
            treeHint.classList.add('hidden');
        }
    }

    if (itinerarySection && treeItinerary) {
        itinerarySection.addEventListener('mouseenter', placeItineraryHours);
        itinerarySection.addEventListener('mousemove', placeItineraryHours);
        itinerarySection.addEventListener('click', placeItineraryHours);
        itinerarySection.addEventListener('touchstart', placeItineraryHours, { passive: true });
    }
})();
