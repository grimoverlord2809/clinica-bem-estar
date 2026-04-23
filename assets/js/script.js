/* --- Hamburger Menu --- */
  function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('open');
  }

  /* --- Navbar scroll shadow --- */
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const backTop = document.getElementById('back-top');
    if (window.scrollY > 80) {
      navbar.style.boxShadow = '0 4px 30px rgba(66,165,245,.22)';
      backTop.classList.add('visible');
    } else {
      navbar.style.boxShadow = '0 2px 18px rgba(66,165,245,.13)';
      backTop.classList.remove('visible');
    }
    /* Active nav link */
    const sections = ['sobre','servicos','medicos','horarios','depoimentos','contato'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 90) current = id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
    parallaxHero();
  });

  /* --- Hero Parallax --- */
  function parallaxHero() {
    const bg = document.getElementById('heroBg');
    if (!bg) return;
    const speed = 0.35;
    const offset = window.scrollY * speed;
    bg.style.transform = `scale(1.12) translateY(${offset}px)`;
  }

  /* --- Counter Animation --- */
  function animateCounters() {
    document.querySelectorAll('.stat-number[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      const suffix = el.querySelector('span') ? el.querySelector('span').textContent : '';
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.innerHTML = Math.floor(current).toLocaleString('pt-BR') + '<span>' + suffix + '</span>';
      }, 16);
    });
  }

  /* Intersection Observer for counters */
  const statsBar = document.querySelector('.stats-bar');
  let counted = false;
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      animateCounters();
    }
  }, { threshold: 0.4 });
  if (statsBar) observer.observe(statsBar);

  /* --- Scroll-reveal for cards --- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.service-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .55s ease, transform .55s ease';
    revealObserver.observe(el);
  });

  /* --- Search (big) --- */
  const searchData = [
    { name: 'Cardiologia', icon: 'fa-heartbeat', desc: 'Dra. Ana Beatriz Lima — Seg a Sex, 08h–17h', section: 'servicos' },
    { name: 'Neurologia', icon: 'fa-brain', desc: 'Dr. Carlos Eduardo Mota — Seg a Sex, 09h–18h', section: 'servicos' },
    { name: 'Pediatria', icon: 'fa-baby', desc: 'Dra. Fernanda Rocha — Seg a Sáb, 08h–18h', section: 'servicos' },
    { name: 'Ortopedia', icon: 'fa-bone', desc: 'Dr. Rafael Almeida — Seg a Sex, 08h–17h', section: 'servicos' },
    { name: 'Oftalmologia', icon: 'fa-eye', desc: 'Dra. Juliana Pires — Seg a Sex, 09h–17h', section: 'servicos' },
    { name: 'Clínica Geral', icon: 'fa-stethoscope', desc: 'Dr. Marcos Vinícius Costa — Diariamente, 07h–19h', section: 'servicos' },
    { name: 'Laboratório', icon: 'fa-flask', desc: 'Coleta Seg–Sex: 06h30–16h, Sáb: 07h–11h', section: 'servicos' },
    { name: 'Diagnóstico por Imagem', icon: 'fa-x-ray', desc: 'RX, US, TC, RM — Seg–Sex: 08h–18h', section: 'servicos' },
    { name: 'Telemedicina', icon: 'fa-video', desc: 'Consultas online disponíveis em múltiplas especialidades', section: 'contato' },
    { name: 'Exame de sangue', icon: 'fa-droplet', desc: 'Laboratório clínico — coleta rápida e resultado online', section: 'servicos' },
    { name: 'ECG / Eletrocardiograma', icon: 'fa-wave-square', desc: 'Setor de Cardiologia — sem agendamento prévio', section: 'servicos' },
    { name: 'Vacinação', icon: 'fa-syringe', desc: 'Pediatria e Clínica Geral — Seg a Sex, 08h–17h', section: 'servicos' },
  ];

  function performSearch() {
    const q = document.getElementById('mainSearch').value.trim().toLowerCase();
    const container = document.getElementById('search-results');
    container.innerHTML = '';
    if (!q) return;
    const results = searchData.filter(d =>
      d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)
    );
    if (!results.length) {
      container.innerHTML = '<div class="result-item"><i class="fa fa-circle-xmark" style="color:#ef9a9a"></i><span>Nenhum resultado encontrado para "<strong>' + q + '</strong>"</span></div>';
      return;
    }
    results.forEach(r => {
      const el = document.createElement('div');
      el.className = 'result-item';
      el.innerHTML = `<i class="fa ${r.icon}"></i><div><strong>${r.name}</strong><br><span>${r.desc}</span></div>`;
      el.style.cursor = 'pointer';
      el.onclick = () => { document.getElementById(r.section).scrollIntoView({ behavior: 'smooth' }); };
      container.appendChild(el);
    });
  }

  function quickSearch(term) {
    document.getElementById('mainSearch').value = term;
    performSearch();
    document.getElementById('buscar').scrollIntoView({ behavior: 'smooth' });
  }

  function triggerSearch() {
    const q = document.getElementById('navSearchInput').value.trim();
    if (q) {
      document.getElementById('mainSearch').value = q;
      performSearch();
      document.getElementById('buscar').scrollIntoView({ behavior: 'smooth' });
    }
  }

  /* --- Form Submit --- */
  function submitForm(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const name = document.getElementById('fname').value.split(' ')[0];
    form.reset();
    showToast('✔ Mensagem enviada, ' + name + '! Em breve entraremos em contato.');
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerHTML = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 4000);
  }

  /* --- CSS smooth parallax for .parallax-bg (background-attachment:fixed works on desktop) --- */
  /* Fallback for mobile: disable fixed attachment */
  if (/Mobi|Android/i.test(navigator.userAgent)) {
    document.querySelectorAll('.parallax-bg').forEach(el => {
      el.style.backgroundAttachment = 'scroll';
    });
  }
