const CONFIG = {
    serverName:  'Dein Server',
    serverSub:   'FiveM Community',
    heroEyebrow: 'Willkommen auf',
    heroDesc:    'Konfigurierbarer FiveM-Loadingscreen mit News, Regeln, Teamliste, Changelog, Musikplayer und Medienhintergrund.',

    teamApiUrl:  '',
    teamRefreshMs: 120000,

    screenshots: [
        { src: 'assets/s1.png', caption: 'Community Screenshot' },
    ],

    chips: [
        { icon: '◆', text: 'Konfigurierbar' },
        { icon: '◈', text: 'Responsive UI' },
        { icon: '◉', text: 'Live-Team optional' },
        { icon: '◢', text: 'Media Support' },
    ],

    socials: [
        { label: 'Discord',  link: '#', icon: 'discord' },
        { label: 'Website',  link: '#', icon: 'globe' },
        { label: 'Shop',     link: '#', icon: 'shop' },
    ],

    news: [
        { tag: 'info', date: '01.01.2026', title: 'Willkommen', text: 'Passe diesen Bereich in der Konfiguration an.' },
        { tag: 'new', date: '01.01.2026', title: 'Neuigkeiten', text: 'Nutze diesen Bereich für aktuelle Hinweise.' },
        { tag: 'event', date: '01.01.2026', title: 'Events', text: 'Trage hier kommende Events oder Ankündigungen ein.' },
    ],

    changelog: [
        {
            version: 'v1.0.0',
            items: [
                'Loadingscreen eingerichtet',
                'Design und Medien eingebunden',
                'Basis-Konfiguration vorbereitet',
            ],
        },
    ],

    rules: [
        { title: 'Respektvoller Umgang', text: 'Behandle andere Spieler fair und respektvoll.' },
        { title: 'Kein Metagaming', text: 'Externe Informationen gehören nicht in aktive Spielsituationen.' },
        { title: 'Kein Powergaming', text: 'Aktionen müssen nachvollziehbar und spielerisch fair bleiben.' },
        { title: 'Roleplay schützen', text: 'Situationen sollen sauber ausgespielt und nicht grundlos gestört werden.' },
        { title: 'Kein RDM oder VDM', text: 'Gewalt benötigt einen klaren und nachvollziehbaren Kontext.' },
        { title: 'Kein Combat-Logging', text: 'Disconnects in aktiven Situationen vermeiden.' },
        { title: 'Bug-Abusing verboten', text: 'Fehler melden und nicht ausnutzen.' },
        { title: 'Regelwerk beachten', text: 'Das vollständige Regelwerk sollte extern verlinkt werden.' },
    ],

    team: [
        { badge: 'OWN', initial: 'O', name: 'Owner', role: 'owner', color: '#f0b429' },
        { badge: 'ADM', initial: 'A', name: 'Admin', role: 'admin', color: '#4d9de0' },
        { badge: 'DEV', initial: 'D', name: 'Developer', role: 'dev', color: '#2a6cc4' },
        { badge: 'MOD', initial: 'M', name: 'Moderator', role: 'mod', color: '#22d3ee' },
    ],

    playlist: [
        { title: 'Soundtrack 1', artist: 'B2D2 | GhostForge', src: 'music/music1.mp3' },
        { title: 'Soundtrack 2', artist: 'B2D2 | GhostForge', src: 'music/music2.mp3' },
    ],

    volume:   0.35,
    autoplay: true,
    shuffle:  true,

    loadingTexts: [
        { label: 'Initialisiere', detail: 'Engine wird gestartet...' },
        { label: 'Lade Ressourcen', detail: 'Ressourcen werden geladen...' },
        { label: 'Verbinde', detail: 'Session wird geprüft...' },
        { label: 'Lade Kartendaten', detail: 'Karte wird vorbereitet...' },
        { label: 'Synchronisiere', detail: 'Spielerdaten werden geladen...' },
        { label: 'Fast fertig', detail: 'Server wird vorbereitet...' },
        { label: 'Bereit', detail: 'Willkommen!' },
    ],
};

(function buildUI() {
    document.getElementById('doc-title').textContent = CONFIG.serverName;
    document.getElementById('brand-name').textContent = CONFIG.serverName;
    document.getElementById('brand-sub').textContent  = CONFIG.serverSub;
    document.getElementById('hero-eyebrow').textContent = CONFIG.heroEyebrow;
    document.getElementById('hero-desc').textContent    = CONFIG.heroDesc;

    const title = document.getElementById('hero-title');
    const [w1, ...rest] = CONFIG.serverName.split(' ');
    title.innerHTML = w1 + (rest.length ? `<em>${rest.join(' ')}</em>` : '');

    buildNav();
    buildCarousel();
    buildChips();
    buildSocials();
    loadLiveTeam();
})();

function buildNav() {
    const tabs = ['news', 'updates', 'regeln', 'team'];
    const labels = ['News', 'Updates', 'Regeln', 'Team'];
    const nav = document.getElementById('sidebar-nav');
    const panels = document.getElementById('sidebar-panels');

    tabs.forEach((id, i) => {
        const btn = document.createElement('button');
        btn.textContent = labels[i];
        btn.dataset.tab = id;
        if (i === 0) btn.classList.add('active');
        btn.addEventListener('click', () => switchTab(id));
        nav.appendChild(btn);

        const panel = document.createElement('div');
        panel.className = 's-panel' + (i === 0 ? ' active' : '');
        panel.id = 'panel-' + id;
        panel.innerHTML = buildPanel(id);
        panels.appendChild(panel);
    });
}

function switchTab(id) {
    document.querySelectorAll('.sidebar-nav button').forEach(b =>
        b.classList.toggle('active', b.dataset.tab === id)
    );

    document.querySelectorAll('.s-panel').forEach(p =>
        p.classList.toggle('active', p.id === 'panel-' + id)
    );
}

function buildPanel(id) {
    if (id === 'news') {
        return CONFIG.news.map(n => `
            <div class="news-item">
                <div class="news-item-head">
                    <span class="news-tag ${n.tag}">${n.tag}</span>
                    <span class="news-date">${n.date}</span>
                </div>
                <div class="news-title">${n.title}</div>
                <div class="news-text">${n.text}</div>
            </div>
        `).join('');
    }

    if (id === 'updates') {
        return CONFIG.changelog.map(c => `
            <div class="cl-block">
                <span class="cl-version">${c.version}</span>
                <ul class="cl-list">
                    ${c.items.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }

    if (id === 'regeln') {
        return CONFIG.rules.map((r, i) => `
            <div class="rule-row">
                <span class="rule-num">${String(i + 1).padStart(2, '0')}</span>
                <div>
                    <h4>${r.title}</h4>
                    <p>${r.text}</p>
                </div>
            </div>
        `).join('');
    }

    if (id === 'team') {
        return `
            <div id="team-live" class="team-live">
                <div class="team-loading">Teamdaten werden geladen...</div>
                ${renderFallbackTeam()}
            </div>
        `;
    }

    return '';
}

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function normalizeRoleClass(value) {
    return String(value || 'team')
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, '-');
}

function getInitial(name) {
    const clean = String(name || '?').trim();
    return clean ? clean.charAt(0).toUpperCase() : '?';
}

function formatTeamName(value) {
    let name = String(value || 'Unbekannt').trim();

    name = name.replace(/^\[[^\]]+\]\s*\|\s*/i, '');

    if (name.length > 24) {
        return name.slice(0, 23) + '…';
    }

    return name || 'Unbekannt';
}

function renderFallbackTeam() {
    if (!CONFIG.team || !CONFIG.team.length) {
        return '<div class="team-empty">Keine Teammitglieder eingetragen.</div>';
    }

    return `
        <div class="team-grid">
            ${CONFIG.team.map(m => `
                <div class="team-card" style="--av-color:${escapeHtml(m.color || '#4d9de0')}">
                    <div class="team-avatar">
                        ${escapeHtml(m.badge || m.initial || getInitial(m.name))}
                    </div>
                    <div class="team-card-body">
                        <div class="team-name">${escapeHtml(m.name)}</div>
                        <span class="team-role ${normalizeRoleClass(m.role)}">${escapeHtml(m.role)}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderTeamSections(sections) {
    if (!Array.isArray(sections) || !sections.length) {
        return '<div class="team-empty">Keine Teammitglieder gefunden.</div>';
    }

    return sections.map(section => {
        const members = Array.isArray(section.members) ? section.members : [];
        if (!members.length) return '';

        const sectionName = escapeHtml(section.name || 'Team');
        const sectionType = section.type === 'extra' ? 'Zusatzrolle' : 'Teamrang';

        return `
            <div class="team-section">
                <div class="team-section-title">
                    <span>${sectionType}</span>
                    <strong>${sectionName}</strong>
                </div>

                <div class="team-grid">
                    ${members.map(member => {
                        const displayName = escapeHtml(formatTeamName(member.display_name || member.name || 'Unbekannt'));
                        const roleName = escapeHtml(member.role_name || section.name || 'Team');
                        const badgeText = escapeHtml(member.badge || member.initial || 'TEAM');
                        const color = escapeHtml(member.color || section.color || '#4d9de0');

                        const baseRoleClass = normalizeRoleClass(member.role_key || section.type || 'team');
                        const namedRoleClass = normalizeRoleClass(member.role_name || section.name || '');
                        const roleClass = `${baseRoleClass} ${namedRoleClass}`.trim();

                        return `
                            <div class="team-card" style="--av-color:${color}">
                                <div class="team-avatar">${badgeText}</div>
                                <div class="team-card-body">
                                    <div class="team-name">${displayName}</div>
                                    <span class="team-role ${roleClass}">${roleName}</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).join('');
}

async function loadLiveTeam() {
    const target = document.getElementById('team-live');
    if (!target || !CONFIG.teamApiUrl) return;

    try {
        const response = await fetch(CONFIG.teamApiUrl, {
            method: 'GET',
            cache: 'no-store',
        });

        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const data = await response.json();

        if (!data.ok) {
            throw new Error(data.error || 'API Fehler');
        }

        target.innerHTML = renderTeamSections(data.sections || []);
    } catch (error) {
        console.warn('[Loadingscreen] Live-Teamdaten konnten nicht geladen werden:', error);

        target.innerHTML = `
            <div class="team-warning">Live-Teamdaten nicht erreichbar. Fallback wird angezeigt.</div>
            ${renderFallbackTeam()}
        `;
    }
}

if (CONFIG.teamRefreshMs && CONFIG.teamRefreshMs > 0) {
    setInterval(loadLiveTeam, CONFIG.teamRefreshMs);
}

function buildCarousel() {
    const inner = document.getElementById('carousel-inner');
    const nav   = document.getElementById('carousel-nav');

    if (!CONFIG.screenshots.length) {
        document.querySelector('.hero-carousel').style.display = 'none';
        return;
    }

    let cur = 0;

    function goSlide(i) {
        document.querySelectorAll('.c-slide').forEach((s, j) =>
            s.classList.toggle('active', j === i)
        );

        document.querySelectorAll('.c-dot').forEach((d, j) =>
            d.classList.toggle('active', j === i)
        );

        cur = i;
    }

    CONFIG.screenshots.forEach((s, i) => {
        const slide = document.createElement('div');
        slide.className = 'c-slide' + (i === 0 ? ' active' : '');
        slide.innerHTML = `<img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption)}"><div class="c-caption">${escapeHtml(s.caption)}</div>`;
        inner.appendChild(slide);

        const dot = document.createElement('div');
        dot.className = 'c-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goSlide(i));
        nav.appendChild(dot);
    });

    if (CONFIG.screenshots.length > 1) {
        setInterval(() => goSlide((cur + 1) % CONFIG.screenshots.length), 5000);
    }
}

function buildChips() {
    const el = document.getElementById('hero-chips');

    CONFIG.chips.forEach(c => {
        const chip = document.createElement('div');
        chip.className = 'chip';
        chip.innerHTML = `<span class="chip-icon">${c.icon}</span>${c.text}`;
        el.appendChild(chip);
    });
}

function buildSocials() {
    const el = document.getElementById('sidebar-socials');

    const icons = {
        discord: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.04.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>`,
        globe: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
        shop: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    };

    CONFIG.socials.forEach(s => {
        const btn = document.createElement('button');
        btn.className = 'social-link';
        btn.dataset.link = s.link;
        btn.dataset.label = s.label;
        btn.innerHTML = `${icons[s.icon] || icons.globe}<span>${s.label}</span><span class="sl-arrow">›</span>`;
        btn.addEventListener('click', () => openModal(s.link, s.label));
        el.appendChild(btn);
    });
}

(function initCanvas() {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    const particles = [];

    function resize() {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 40; i++) {
        particles.push({
            x: Math.random() * innerWidth,
            y: Math.random() * innerHeight,
            vy: -(0.2 + Math.random() * 0.5),
            vx: (Math.random() - 0.5) * 0.3,
            size: 1 + Math.random() * 1.5,
            alpha: Math.random() * 0.4,
            maxAlpha: 0.2 + Math.random() * 0.35,
            phase: Math.random() * Math.PI * 2,
        });
    }

    function tick(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.y += p.vy;
            p.x += p.vx;
            p.alpha = p.maxAlpha * (.5 + .5 * Math.sin(t * 0.001 + p.phase));

            if (p.y < -4) {
                p.y = canvas.height + 4;
                p.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(77, 157, 224, ${p.alpha})`;
            ctx.fill();
        });

        requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
})();

(function initPlayer() {
    const playlist = CONFIG.shuffle
        ? [...CONFIG.playlist].sort(() => Math.random() - .5)
        : [...CONFIG.playlist];

    if (!playlist.length) return;

    const audio    = document.getElementById('audio');
    const playerEl = document.getElementById('player');
    const trackEl  = document.getElementById('player-track');
    const artistEl = document.getElementById('player-artist');
    const volEl    = document.getElementById('vol-slider');

    let idx = 0;

    function load(i) {
        const t = playlist[i];
        audio.src = t.src;
        trackEl.textContent  = t.title;
        artistEl.textContent = t.artist;
    }

    function play() {
        audio.play()
            .then(() => playerEl.classList.remove('paused'))
            .catch(() => playerEl.classList.add('paused'));
    }

    function pause() {
        audio.pause();
        playerEl.classList.add('paused');
    }

    audio.volume = CONFIG.volume;
    volEl.value  = CONFIG.volume * 100;
    load(0);

    document.getElementById('ctrl-play').addEventListener('click', () => {
        audio.paused ? play() : pause();
    });

    document.getElementById('ctrl-next').addEventListener('click', () => {
        idx = (idx + 1) % playlist.length;
        load(idx);
        play();
    });

    document.getElementById('ctrl-prev').addEventListener('click', () => {
        if (audio.currentTime > 3) {
            audio.currentTime = 0;
            return;
        }

        idx = (idx - 1 + playlist.length) % playlist.length;
        load(idx);
        play();
    });

    volEl.addEventListener('input', e => {
        audio.volume = e.target.value / 100;
    });

    audio.addEventListener('ended', () => {
        idx = (idx + 1) % playlist.length;
        load(idx);
        play();
    });

    audio.addEventListener('error', () => {
        if (playlist.length > 1) {
            idx = (idx + 1) % playlist.length;
            load(idx);
            play();
        }
    });

    if (CONFIG.autoplay) {
        play();

        if (audio.paused) {
            const resume = () => {
                play();
                document.removeEventListener('click', resume);
            };

            document.addEventListener('click', resume, { once: true });
        }
    } else {
        playerEl.classList.add('paused');
    }
})();

(function initLoader() {
    const labelEl  = document.getElementById('loader-label');
    const pctEl    = document.getElementById('loader-pct');
    const fillEl   = document.getElementById('loader-fill');
    const detailEl = document.getElementById('loader-detail');

    function setProgress(pct) {
        pct = Math.max(0, Math.min(100, pct));
        fillEl.style.width = pct + '%';
        pctEl.textContent  = Math.floor(pct);
    }

    function setLabel(text) {
        labelEl.textContent = text;
    }

    function setDetail(text) {
        detailEl.textContent = text;
    }

    let totalFiles = 0;
    let filesDone = 0;

    window.addEventListener('message', ({ data: e }) => {
        switch (e.eventName) {
            case 'loadProgress':
                setProgress(e.loadFraction * 100);
                setLabel('Lade Ressourcen');
                break;

            case 'startInitFunctionOrder':
                setLabel('Initialisiere Engine');
                setDetail(`Phase ${e.order} von ${e.count}`);
                break;

            case 'initFunctionInvoking':
                setDetail(e.name || 'Initialisiere...');
                break;

            case 'startDataFileEntries':
                totalFiles = e.count;
                setLabel('Lade Daten');
                break;

            case 'performMapLoadFunction':
                filesDone++;
                setLabel('Lade Kartendaten');
                setDetail(`${filesDone} / ${totalFiles}`);

                if (totalFiles > 0) {
                    setProgress(filesDone / totalFiles * 100);
                }
                break;

            case 'onLogLine':
                if (e.message) {
                    setDetail(String(e.message).slice(0, 80));
                }
                break;

            case 'endInitFunction':
                setProgress(100);
                setLabel('Bereit');
                setDetail('Willkommen!');
                break;
        }
    });

    if (!window.invokeNative) {
        const texts = CONFIG.loadingTexts;
        let pct = 0;
        let si = 0;

        setLabel(texts[0].label);
        setDetail(texts[0].detail);

        const tick = () => {
            pct = Math.min(100, pct + (Math.random() * 2.4));
            setProgress(pct);

            const ni = Math.min(
                Math.floor(pct / (100 / texts.length)),
                texts.length - 1
            );

            if (ni !== si) {
                si = ni;
                setLabel(texts[si].label);
                setDetail(texts[si].detail);
            }

            if (pct < 100) {
                setTimeout(tick, 200 + Math.random() * 350);
            }
        };

        setTimeout(tick, 600);
    }
})();

(function initSlideshow() {
    const slides = document.querySelectorAll('.bg-slide');

    if (slides.length <= 1) return;

    let i = 0;

    setInterval(() => {
        slides[i].classList.remove('active');
        i = (i + 1) % slides.length;
        slides[i].classList.add('active');
    }, 12000);
})();

function openModal(link, label) {
    const overlay = document.getElementById('modal-overlay');

    document.getElementById('modal-title').textContent = label;
    document.getElementById('modal-input').value = link;

    overlay.classList.add('open');
    document.getElementById('modal-input').select();
}

(function initModal() {
    const overlay = document.getElementById('modal-overlay');
    const copyBtn = document.getElementById('modal-copy');
    const input = document.getElementById('modal-input');

    document.getElementById('modal-close').addEventListener('click', () =>
        overlay.classList.remove('open')
    );

    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            overlay.classList.remove('open');
        }
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            overlay.classList.remove('open');
        }
    });

    copyBtn.addEventListener('click', () => {
        input.select();

        try {
            document.execCommand('copy');
            copyBtn.textContent = 'Kopiert ✓';
            copyBtn.classList.add('copied');

            setTimeout(() => {
                copyBtn.textContent = 'Kopieren';
                copyBtn.classList.remove('copied');
            }, 2000);
        } catch (_) {}
    });
})();

(function initVideo() {
    const video = document.getElementById('bg-video');

    if (!video) return;

    const SRC = 'assets/v1.mp4';

    function startVideo() {
        video.muted = true;
        video.play().catch(() => {});
    }

    fetch(SRC)
        .then(r => {
            if (!r.ok) throw new Error();
            return r.blob();
        })
        .then(blob => {
            video.src = URL.createObjectURL(blob);
            video.addEventListener('canplay', startVideo, { once: true });
            video.load();
        })
        .catch(() => {
            video.src = SRC;
            video.addEventListener('canplay', startVideo, { once: true });
            video.load();
        });

    ['click', 'keydown', 'mousemove'].forEach(ev =>
        document.addEventListener(ev, startVideo, { once: true })
    );
})();