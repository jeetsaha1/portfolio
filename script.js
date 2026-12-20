/* =====================================================
   DATA
===================================================== */
const INITIAL_CERTIFICATIONS = [
    { title: "Full Stack Web Development Training", issuer: "ElevanceSkills", year: "2026", image:"elevanceskill.png"  },
    { title: "Web Development Internship", issuer: "1stop.ai · KSHITIJ, IIT Kharagpur", year: "2026", image:"kishtij.png" },
    { title: "International Study Abroad Programme — Cybersecurity & AI Data Analytics", issuer: "Asian Institute of Technology, Thailand", year: "2026", image:"ait.jpg" },
    { title: "Programming in Java", issuer: "NPTEL", year: "2026" , image:"nptel_java.jpg" },
    { title: "The Joy of Computing Using Python", issuer: "NPTEL", year: "2025", image: "nptel_python.jpg" },
    { title: "Introduction to Machine Learning", issuer: "NPTEL", year: "2025", image: "nptel_ml.png" },
    { title: "What is Data Science", issuer: "Coursera", year: "2026", image:"couresera_ds.jpg" },
    { title: "Data Structure and Algorithm using Java", issuer: "NPTEL", year: "2026", image:"nptel_dsa.png" },
    { title: "Programming in C++", issuer: "NPTEL", year: "2026", image:"nptel_cpp.png" },
    { title: "NPTEL Discipline Star", issuer: "NPTEL", year: "2026", image:"nptel_des_star.png" },
    { title: "7th Rank Holder (1st Year)", issuer: "UEM Kolkata", year: "2025", image:"rank.jpg" },
    { title: "1st Rank Holder (2nd Year)", issuer: "UEM Kolkata", year: "2026", image:"rank1.jpg" },
];

const CERTIFICATIONS = Array.isArray(window.certificationsData) ? window.certificationsData : INITIAL_CERTIFICATIONS;

const PROJECTS = [
    { title: "OmniCataract-X 3.O", desc: "A research-prototype web application for cataract screening from fundus images — binary detection plus a continuous severity proxy, trained on Google Colab and deployed as a FastAPI + Gradio app on Render.", status: "Completed" },
    { title: "MakeMyTour Travel Website", desc: "A full-stack travel website developed using Spring Boot and Java for seamless booking and exploration.", status: "Completed" },
    { title: "Trendora E-Commerce Shopping Cart", desc: "Trendora is a Flask-based e-commerce shopping cart application built around a lightweight SQLite data layer and server-rendered HTML templates.", status: "Completed" },
    { title: "Smart Retail Shelf Analytics", desc: "An in-progress computer vision project analysing retail shelves for stock and layout insights.", status: "ongoing" },
    { title: "SIRPS-Sustainable-Investment-Return-Prediction-System", desc: "SIRPS is an end-to-end, real-world quantitative equity research pipeline and full-stack web platform studying the Indian clean-energy and energy-transition sector.", status: "Ongoing" },

];

/* =====================================================
   NAVBAR: scroll state, active link, mobile toggle
===================================================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('.nav-link');
const scrollFill = document.getElementById('scrollFill');
const toTopBtn = document.getElementById('toTop');

navToggle.addEventListener('click', () => {
    navbar.classList.toggle('menu-open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navbar.classList.contains('menu-open'));
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('menu-open');
        navToggle.classList.remove('open');
    });
});

const sections = document.querySelectorAll('section[id]');

function onScroll() {
    const y = window.scrollY;

    navbar.classList.toggle('scrolled', y > 40);
    toTopBtn.classList.toggle('show', y > 700);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollFill.style.width = docHeight > 0 ? `${(y / docHeight) * 100}%` : '0%';

    let current = sections[0]?.id;
    sections.forEach(sec => {
        if (y >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}
window.addEventListener('scroll', onScroll, { passive: true });

toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =====================================================
   SCROLL REVEAL
===================================================== */
const revealTargets = document.querySelectorAll('.reveal, .reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
revealTargets.forEach(el => revealObserver.observe(el));

/* =====================================================
   COUNT-UP STATS
===================================================== */
const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const duration = 1400;
        const start = performance.now();
        function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        statObserver.unobserve(el);
    });
}, { threshold: 0.5 });
statNums.forEach(el => statObserver.observe(el));

/* =====================================================
   SKILL BARS
===================================================== */
const skillRows = document.querySelectorAll('.skill-row');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const fill = entry.target.querySelector('.fill');
        fill.style.width = `${entry.target.dataset.pct}%`;
        skillObserver.unobserve(entry.target);
    });
}, { threshold: 0.4 });
skillRows.forEach(el => skillObserver.observe(el));

/* =====================================================
   CERTIFICATIONS: render, modal preview, add form
===================================================== */
const certGrid = document.getElementById('certGrid');
const certModal = document.getElementById('certModal');
const certModalClose = document.getElementById('certModalClose');
const certModalImage = document.getElementById('certModalImage');
const certModalImageWrap = document.getElementById('certModalImageWrap');
const certModalTitle = document.getElementById('certModalTitle');
const certModalIssuer = document.getElementById('certModalIssuer');
const certModalYear = document.getElementById('certModalYear');

function seal(text) {
    return text.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function renderCertifications() {
    certGrid.innerHTML = '';

    CERTIFICATIONS.forEach(cert => {
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.innerHTML = `
            ${cert.image ? `<img src="${cert.image}" alt="${cert.title}">` : ''}
            <span class="cert-seal">${seal(cert.issuer)}</span>
            <div>
                <h4>${cert.title}</h4>
                <p class="cert-issuer">${cert.issuer}</p>
            </div>
            <span class="cert-year">${cert.year || '—'}</span>
        `;
        card.addEventListener('click', () => openCertModal(cert));
        certGrid.appendChild(card);
    });
}

function openCertModal(cert) {
    certModalTitle.textContent = cert.title;
    certModalIssuer.textContent = cert.issuer;
    certModalYear.textContent = cert.year || '';
    if (cert.image) {
        certModalImage.src = cert.image;
        certModalImageWrap.classList.remove('no-image');
    } else {
        certModalImage.src = '';
        certModalImageWrap.classList.add('no-image');
    }
    openModal(certModal);
}

function openModal(modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal(modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }

certModalClose.addEventListener('click', () => closeModal(certModal));
certModal.addEventListener('click', (e) => { if (e.target === certModal) closeModal(certModal); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal(certModal);
});

renderCertifications();

/* =====================================================
   PROJECTS: render, filter
===================================================== */
const projectGrid = document.getElementById('projectGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProjects() {
    projectGrid.innerHTML = '';
    PROJECTS.forEach(p => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.status = p.status;
        card.innerHTML = `
            <div class="project-card-top">
                <h3>${p.title}</h3>
                <span class="project-status ${p.status}">${p.status === 'ongoing' ? 'Ongoing' : 'Completed'}</span>
            </div>
            <p>${p.desc}</p>
        `;
        projectGrid.appendChild(card);
    });
}
renderProjects();

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            card.classList.toggle('hidden', filter !== 'all' && card.dataset.status !== filter);
        });
    });
});

/* =====================================================
   CONTACT FORM (mailto composer)
===================================================== */
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const [nameField, emailField, msgField] = contactForm.querySelectorAll('input, textarea');
    const subject = encodeURIComponent(`Portfolio enquiry from ${nameField.value}`);
    const body = encodeURIComponent(`${msgField.value}\n\n— ${nameField.value} (${emailField.value})`);
    window.location.href = `mailto:jeet2022saha@gmail.com?subject=${subject}&body=${body}`;
    formNote.textContent = 'Opening your mail client…';
});

/* =====================================================
   FOOTER YEAR
===================================================== */
document.getElementById('year').textContent = new Date().getFullYear();

/* =====================================================
   THREE.JS — HERO CONSTELLATION
   A layered network of nodes and soft lines that feels
   more interactive, refined, and suitable for a formal
   portfolio experience.
===================================================== */
(function initHeroScene() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const wrap = canvas.parentElement;
    let width = wrap.clientWidth, height = wrap.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.008);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.set(0, 0, 62);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const coreCount = isMobile ? 70 : 120;
    const haloCount = isMobile ? 30 : 55;
    const coreSpread = { x: 96, y: 58, z: 44 };
    const haloSpread = { x: 78, y: 46, z: 32 };
    const coreLinkDist = 16;
    const haloLinkDist = 12;

    const corePositions = [];
    const coreVelocities = [];
    for (let i = 0; i < coreCount; i++) {
        const pos = new THREE.Vector3(
            (Math.random() - 0.5) * coreSpread.x * 2,
            (Math.random() - 0.5) * coreSpread.y * 2,
            (Math.random() - 0.5) * coreSpread.z * 2
        );
        corePositions.push(pos);
        coreVelocities.push(new THREE.Vector3(
            (Math.random() - 0.5) * 0.028,
            (Math.random() - 0.5) * 0.026,
            (Math.random() - 0.5) * 0.018
        ));
    }

    const haloPositions = [];
    const haloVelocities = [];
    for (let i = 0; i < haloCount; i++) {
        const pos = new THREE.Vector3(
            (Math.random() - 0.5) * haloSpread.x * 2,
            (Math.random() - 0.5) * haloSpread.y * 2,
            (Math.random() - 0.5) * haloSpread.z * 2
        );
        haloPositions.push(pos);
        haloVelocities.push(new THREE.Vector3(
            (Math.random() - 0.5) * 0.016,
            (Math.random() - 0.5) * 0.014,
            (Math.random() - 0.5) * 0.01
        ));
    }

    const coreGeo = new THREE.BufferGeometry();
    const coreArr = new Float32Array(coreCount * 3);
    coreGeo.setAttribute('position', new THREE.BufferAttribute(coreArr, 3));
    const coreMat = new THREE.PointsMaterial({
        color: 0xC9A227,
        size: 1.65,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
    });
    const corePoints = new THREE.Points(coreGeo, coreMat);
    scene.add(corePoints);

    const haloGeo = new THREE.BufferGeometry();
    const haloArr = new Float32Array(haloCount * 3);
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloArr, 3));
    const haloMat = new THREE.PointsMaterial({
        color: 0x3FD0C9,
        size: 1.05,
        transparent: true,
        opacity: 0.45,
        sizeAttenuation: true,
    });
    const haloPoints = new THREE.Points(haloGeo, haloMat);
    scene.add(haloPoints);

    const coreMaxLines = coreCount * 5;
    const coreLineGeo = new THREE.BufferGeometry();
    const coreLineArr = new Float32Array(coreMaxLines * 2 * 3);
    coreLineGeo.setAttribute('position', new THREE.BufferAttribute(coreLineArr, 3));
    const coreLineMat = new THREE.LineBasicMaterial({
        color: 0x3FD0C9,
        transparent: true,
        opacity: 0.16,
    });
    const coreLines = new THREE.LineSegments(coreLineGeo, coreLineMat);
    scene.add(coreLines);

    const haloMaxLines = haloCount * 3;
    const haloLineGeo = new THREE.BufferGeometry();
    const haloLineArr = new Float32Array(haloMaxLines * 2 * 3);
    haloLineGeo.setAttribute('position', new THREE.BufferAttribute(haloLineArr, 3));
    const haloLineMat = new THREE.LineBasicMaterial({
        color: 0xC9A227,
        transparent: true,
        opacity: 0.1,
    });
    const haloLines = new THREE.LineSegments(haloLineGeo, haloLineMat);
    scene.add(haloLines);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    window.addEventListener('mousemove', (e) => {
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    window.addEventListener('touchmove', (e) => {
        if (!e.touches[0]) return;
        pointer.targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
        pointer.targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    let rafId;
    const clock = new THREE.Clock();

    function animate() {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const time = performance.now() * 0.0002;

        pointer.x += (pointer.targetX - pointer.x) * 0.06;
        pointer.y += (pointer.targetY - pointer.y) * 0.06;

        for (let i = 0; i < coreCount; i++) {
            const p = corePositions[i];
            const v = coreVelocities[i];
            p.addScaledVector(v, dt * 60);

            if (p.x > coreSpread.x) p.x = -coreSpread.x;
            if (p.x < -coreSpread.x) p.x = coreSpread.x;
            if (p.y > coreSpread.y) p.y = -coreSpread.y;
            if (p.y < -coreSpread.y) p.y = coreSpread.y;
            if (p.z > coreSpread.z) p.z = -coreSpread.z;
            if (p.z < -coreSpread.z) p.z = coreSpread.z;

            const drift = Math.sin(time * 1.1 + i * 0.35) * 0.15;
            p.x += drift * 0.002;
            p.y += Math.cos(time * 0.8 + i * 0.2) * 0.002;

            coreArr[i * 3] = p.x;
            coreArr[i * 3 + 1] = p.y;
            coreArr[i * 3 + 2] = p.z;
        }
        coreGeo.attributes.position.needsUpdate = true;

        for (let i = 0; i < haloCount; i++) {
            const p = haloPositions[i];
            const v = haloVelocities[i];
            p.addScaledVector(v, dt * 60);

            if (p.x > haloSpread.x) p.x = -haloSpread.x;
            if (p.x < -haloSpread.x) p.x = haloSpread.x;
            if (p.y > haloSpread.y) p.y = -haloSpread.y;
            if (p.y < -haloSpread.y) p.y = haloSpread.y;
            if (p.z > haloSpread.z) p.z = -haloSpread.z;
            if (p.z < -haloSpread.z) p.z = haloSpread.z;

            haloArr[i * 3] = p.x;
            haloArr[i * 3 + 1] = p.y;
            haloArr[i * 3 + 2] = p.z;
        }
        haloGeo.attributes.position.needsUpdate = true;

        let lineIndex = 0;
        for (let i = 0; i < coreCount && lineIndex < coreMaxLines; i++) {
            for (let j = i + 1; j < coreCount && lineIndex < coreMaxLines; j++) {
                const dist = corePositions[i].distanceTo(corePositions[j]);
                if (dist < coreLinkDist) {
                    const a = corePositions[i], b = corePositions[j];
                    const base = lineIndex * 6;
                    coreLineArr[base] = a.x; coreLineArr[base + 1] = a.y; coreLineArr[base + 2] = a.z;
                    coreLineArr[base + 3] = b.x; coreLineArr[base + 4] = b.y; coreLineArr[base + 5] = b.z;
                    lineIndex++;
                }
            }
        }
        coreLineGeo.setDrawRange(0, lineIndex * 2);
        coreLineGeo.attributes.position.needsUpdate = true;

        let haloLineIndex = 0;
        for (let i = 0; i < haloCount && haloLineIndex < haloMaxLines; i++) {
            for (let j = i + 1; j < haloCount && haloLineIndex < haloMaxLines; j++) {
                const dist = haloPositions[i].distanceTo(haloPositions[j]);
                if (dist < haloLinkDist) {
                    const a = haloPositions[i], b = haloPositions[j];
                    const base = haloLineIndex * 6;
                    haloLineArr[base] = a.x; haloLineArr[base + 1] = a.y; haloLineArr[base + 2] = a.z;
                    haloLineArr[base + 3] = b.x; haloLineArr[base + 4] = b.y; haloLineArr[base + 5] = b.z;
                    haloLineIndex++;
                }
            }
        }
        haloLineGeo.setDrawRange(0, haloLineIndex * 2);
        haloLineGeo.attributes.position.needsUpdate = true;

        camera.position.x += (pointer.x * 9 - camera.position.x) * 0.025;
        camera.position.y += (-pointer.y * 5 - camera.position.y) * 0.025;
        camera.position.z += (62 + Math.sin(time * 0.8) * 0.8 - camera.position.z) * 0.025;
        camera.lookAt(0, 0, 0);

        corePoints.rotation.y += 0.00055;
        haloPoints.rotation.y -= 0.0003;
        coreLines.rotation.y += 0.00055;
        haloLines.rotation.y -= 0.0003;

        renderer.render(scene, camera);
    }
    animate();

    function handleResize() {
        width = wrap.clientWidth;
        height = wrap.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }
    window.addEventListener('resize', handleResize);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) cancelAnimationFrame(rafId);
        else animate();
    });
})();
