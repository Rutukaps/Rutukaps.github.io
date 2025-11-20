
    
    const sampleProjects = [
      {
        title: "Restaurant Landing Page",
        desc: "Responsive landing page with menu, gallery, and mobile-friendly layout.",
        demo: "#",
        tags: ["HTML","CSS","Responsive"]
      },
      {
        title: "To-Do App",
        desc: "Vanilla JS to-do list with add, mark complete, and delete features.",
        demo: "#",
        tags: ["JavaScript","LocalStorage"]
      },
      {
        title: "Portfolio Site",
        desc: "This portfolio demo (single-file) — clean and lightweight.",
        demo: "#",
        tags: ["HTML","CSS","JS"]
      }
    ];

    // Render project cards
    const cardsEl = document.getElementById('cards');
    function renderProjects(list){
      cardsEl.innerHTML = '';
      list.forEach(p => {
        const el = document.createElement('div');
        el.className = 'card';
        el.innerHTML = `
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.desc)}</p>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            ${p.tags.map(t => `<span style="font-size:12px;padding:6px 8px;border-radius:8px;border:1px solid #eef2ff;color:#0f6cff">${escapeHtml(t)}</span>`).join('')}
          </div>
        `;
        cardsEl.appendChild(el);
      });
    }

    // Escape to avoid accidental HTML injection
    function escapeHtml(s){
      return String(s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m] });
    }

    renderProjects(sampleProjects);

    // ---------- Contact form behaviour (front-end only) ----------
    const contactForm = document.getElementById('contactForm');
    const btnSend = document.getElementById('sendBtn');
    const btnClear = document.getElementById('clearBtn');
    const statusEl = document.getElementById('status');

    btnSend.addEventListener('click', () => {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Simple validation
      if (!name || !email || !message) {
        statusEl.textContent = 'Please fill all fields.';
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        statusEl.textContent = 'Please enter a valid email.';
        return;
      }

      // Simulate sending (no backend) — show preview + instructions to the user
      statusEl.style.color = '#0b6cff';
      statusEl.textContent = 'Message ready to send. (This demo has no backend.)';

      // Show content in console so user can copy & send manually
      console.log('--- Contact Form Submission ---');
      console.log('Name:', name);
      console.log('Email:', email);
      console.log('Message:', message);
      console.log('-------------------------------');

      // Clear input after a small delay (for UX)
      setTimeout(() => {
        contactForm.reset();
        statusEl.style.color = 'var(--muted)';
      }, 900);
    });

    btnClear.addEventListener('click', () => {
      contactForm.reset();
      statusEl.textContent = '';
    });

    // ---------- Put site URL in footer (helps when hosted) ----------
    (function setSiteUrl(){
      const user = location.hostname.split('.')[0] || '';
      const el = document.getElementById('siteUrl');
      if (user) el.textContent = `https://${user}.github.io`;
      else el.textContent = 'https://<yourusername>.github.io';
    })();

    // ---------- Small accessibility: focus outline on keyboard nav ----------
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') document.body.classList.add('show-focus');
    });
  