// small helpers
const storyInput = document.getElementById('storyInput');
const storyView = document.getElementById('storyView');
const storyExcerpt = document.getElementById('storyExcerpt');
const lastEdit = document.getElementById('lastEdit');
const year = document.getElementById('year'); year.textContent = new Date().getFullYear();

function updatePreview() {
    const title = document.getElementById('storyTitle').value.trim();
    const genre = document.getElementById('genre').value;
    const body = storyInput.value.trim();
    const tpl = title ? `<h2 style="font-family:'Playfair Display',serif;margin-top:0">${escapeHtml(title)}</h2>` : '';
    storyExcerpt.innerHTML = tpl + `<div style="margin-top:8px;color:var(--muted);font-size:15px;">${nl2br(escapeHtml(truncate(body, 120)))}</div>`;
    lastEdit.textContent = new Date().toLocaleString();
}

function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
function nl2br(s) { return s.replace(/\n/g, '<br>') }
function truncate(s, n) { return s.length > n ? s.slice(0, n).trim() + '…' : s }

document.getElementById('saveBtn').addEventListener('click', () => {
    localStorage.setItem('magica_title', document.getElementById('storyTitle').value);
    localStorage.setItem('magica_genre', document.getElementById('genre').value);
    localStorage.setItem('magica_body', storyInput.value);
    updatePreview();
    alert('Historia guardada en tu navegador.');
});

document.getElementById('downloadBtn').addEventListener('click', () => {
    const t = document.getElementById('storyTitle').value || 'sin_titulo';
    const blob = new Blob([`# ${t}\n\n${storyInput.value}`], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = t.replace(/[^a-z0-9_\-]/gi, '_') + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
});

document.getElementById('downloadAll').addEventListener('click', () => {
    const html = '<!doctype html>\n' + document.documentElement.outerHTML;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'magica_historia.html';
    document.body.appendChild(a); a.click(); a.remove();
});

document.getElementById('clearBtn').addEventListener('click', () => { if (confirm('Limpiar el texto?')) { storyInput.value = ''; updatePreview(); } });
document.getElementById('newBtn').addEventListener('click', () => { if (confirm('Crear nueva historia y limpiar campos?')) { document.getElementById('storyTitle').value = ''; document.getElementById('genre').value = 'cuento'; storyInput.value = ''; updatePreview(); } });
document.getElementById('editBtn').addEventListener('click', () => { storyInput.focus(); });
document.getElementById('publishBtn').addEventListener('click', () => { alert('Publicación simulada: tu historia ha sido enviada al archivo invisible de las musas.'); });

// theme toggle (simple)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    if (document.body.classList.contains('light')) {
        document.body.style.background = 'linear-gradient(180deg,#f6f7fb,#eef2ff)';
        document.body.style.color = '#081129';
    } else {
        document.body.style.background = 'radial-gradient(1200px 600px at 10% 10%, rgba(99,102,241,0.08), transparent), linear-gradient(135deg,var(--bg1),var(--bg2))';
        document.body.style.color = '#fff';
    }
});

// load saved
(function () {
    const t = localStorage.getItem('magica_title');
    const g = localStorage.getItem('magica_genre');
    const b = localStorage.getItem('magica_body');
    if (t) document.getElementById('storyTitle').value = t;
    if (g) document.getElementById('genre').value = g;
    if (b) storyInput.value = b;
    updatePreview();
})();

// small typewriter for title (visual)
(function typeTitle() {
    const el = document.querySelector('h1');
    const text = 'Mágica Historia';
    let i = 0; el.textContent = '';
    const iv = setInterval(() => {
        el.textContent += text[i++] || '';
        if (i > text.length) clearInterval(iv);
    }, 28);
})();