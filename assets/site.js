
    // ── Neural canvas animation ──
    const canvas = document.getElementById('neural-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const particles = [];
        for (let i = 0; i < 70; i++) {
            particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, size: Math.random() * 2 + 1 });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = '#38bdf8';
                ctx.fill();
            });
            ctx.strokeStyle = 'rgba(56,189,248,0.15)';
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x,
                        dy = particles[i].y - particles[j].y;
                    if (Math.sqrt(dx * dx + dy * dy) < 180) { ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke(); }
                }
            }
            requestAnimationFrame(animate);
        }
        animate();
        window.addEventListener('resize', () => { canvas.width = window.innerWidth;
            canvas.height = window.innerHeight; });
    }

    // ── Active nav highlighting (sub-pages mark their own menu item) ──
    const onSubpage = !document.getElementById('hero');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 150) current = s.id;
        });

        document.querySelectorAll('.nav-item > a.nav-link').forEach(a => {
            if (a.hasAttribute('aria-current')) return;
            a.classList.remove('active');
            if (a.getAttribute('href') === '#' + current) a.classList.add('active');
        });

        document.querySelectorAll('.nav-item').forEach(item => {
            if (onSubpage) return;
            const btns = item.querySelectorAll('.dropdown-menu a.nav-link');
            let parentActive = false;
            btns.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === '#' + current) { a.classList.add('active');
                    parentActive = true; }
            });
            if (parentActive) item.classList.add('active');
            else item.classList.remove('active');
        });
    });

    window.dispatchEvent(new Event('scroll'));

    // ── Outcome race: animate when visible ──
    const race = document.getElementById('race');
    if (race) {
        if ('IntersectionObserver' in window) {
            new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { race.classList.add('go'); o.disconnect(); } }), { threshold: .4 }).observe(race);
        } else race.classList.add('go');
    }
    // ── Outcomes by role ──
    document.querySelectorAll('.role-tab').forEach(t => t.addEventListener('click', () => {
        document.querySelectorAll('.role-tab').forEach(x => x.classList.toggle('on', x === t));
        document.querySelectorAll('.role-panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.role));
    }));

    // ── Hamburger menu ──
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-link').forEach(a => {
        a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    // ── Preview from a folder on disk: open index.html inside linked folders ──
    if (location.protocol === 'file:') {
        document.querySelectorAll('a[href]').forEach(a => {
            const h = a.getAttribute('href');
            if (!/^(#|[a-z]+:)/i.test(h)) a.setAttribute('href', h.replace(/(^|\/)(#.*)?$/, '$1index.html$2'));
        });
    }
