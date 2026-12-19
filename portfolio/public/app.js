const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => /^https?:\/\//.test(u || '') ? u : null;

async function loadProjects() {
  const box = document.getElementById('projects');
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error();
    const list = await res.json();
    if (!list.length) { box.innerHTML = '<p class="muted">No projects yet. Add one through the API.</p>'; return; }
    box.innerHTML = list.map(p => {
      const live = safeUrl(p.liveUrl), repo = safeUrl(p.repoUrl);
      return `<article class="card">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tags">${(p.tech || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="links">${live ? `<a href="${live}" target="_blank" rel="noopener">Live site</a>` : ''}${repo ? `<a href="${repo}" target="_blank" rel="noopener">Source code</a>` : ''}</div>
      </article>`;
    }).join('');
  } catch {
    box.innerHTML = '<p class="muted">Projects could not be loaded. Refresh the page to try again.</p>';
  }
}

document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, msg = document.getElementById('formMsg');
  msg.className = ''; msg.textContent = 'Sending…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    form.reset(); msg.textContent = 'Message sent. Thank you.';
  } catch (err) {
    msg.className = 'err'; msg.textContent = err.message || 'Message not sent. Try again.';
  }
});

document.getElementById('yr').textContent = new Date().getFullYear();
loadProjects();
