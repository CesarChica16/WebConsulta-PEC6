// Interacciones locales del prototipo. No hay servidor ni pagos reales.
const STORAGE_KEY = 'webconsulta-pec6-v1';
const HOUR = 60 * 60 * 1000;
const $ = selector => document.querySelector(selector);
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));
const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const seed = () => ({
  users: profesionales.map(p => ({...p, profession:p.categoria, email:p.id+'@example.com',
    age:30, tokens:10, earned:0, demo:true})),
  session:null, questions:[]
});
let state;
try {
  state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || seed();
} catch {
  state = seed();
}
const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
const current = () => state.users.find(user => user.id === state.session);
const findUser = id => state.users.find(user => user.id === id);
const params = new URLSearchParams(location.search);
const money = cents => (cents / 100).toLocaleString('es-ES', {style:'currency', currency:'EUR'});

function expireQuestions() {
  let changed = false;
  for (const q of state.questions) {
    if (q.status === 'pending' && Date.now() >= q.expires) {
      q.status = 'expired';
      const owner = findUser(q.from);
      if (owner) owner.tokens += 1;
      changed = true;
    }
  }
  if (changed) save();
  return changed;
}
expireQuestions();

// Menú desplegable compartido por todas las páginas.
const menuButton = $('.menu-toggle');
const menu = $('.main-nav');
function closeMenu() {
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});

const guides = [
  ['Encuentra un profesional', 'Explora las categorías y compara las habilidades y valoraciones de cada perfil.'],
  ['Envía tu pregunta', 'Selecciona un perfil y envía una pregunta por 1 token. Hay 10 horas para responder.'],
  ['Comparte tu experiencia', 'Crea tu perfil y responde consultas. Cada respuesta completada suma 0,05 € al saldo de demostración.']
];
let slide = 0;
function showGuide() {
  if (!$('#slide-title')) return;
  $('#slide-title').textContent = guides[slide][0];
  $('#guide-detail').textContent = guides[slide][1];
  $('#slide-count').textContent = '0'+(slide+1)+' / 03';
}
if ($('#next-slide')) {
  $('#next-slide').addEventListener('click', () => { slide = (slide+1)%guides.length; showGuide(); });
  $('#prev-slide').addEventListener('click', () => { slide = (slide+guides.length-1)%guides.length; showGuide(); });
  $('#toggle-guide').addEventListener('click', () => {
    const detail = $('#guide-detail');
    detail.hidden = !detail.hidden;
    $('#toggle-guide').setAttribute('aria-expanded', String(!detail.hidden));
    $('#toggle-guide').textContent = detail.hidden ? 'Desplegar guía ↓' : 'Cerrar guía ↑';
  });
}

function rating(user) {
  const reviews = state.questions.filter(q => q.to === user.id && q.rating);
  const baseVotes = user.votos || 0;
  const votes = baseVotes + reviews.length;
  const average = votes ? ((user.nota || 0)*baseVotes + reviews.reduce((sum,q) => sum+q.rating,0))/votes : 0;
  return {average, votes};
}
function avatar(user) {
  if (user.photo) return '<img class="avatar" alt="" src="'+escapeText(user.photo)+'">';
  const initials = user.nombre.split(' ').map(part => part[0]).slice(0,2).join('');
  return '<span class="avatar" aria-hidden="true">'+escapeText(initials)+'</span>';
}
function tags(user) {
  return '<div class="tags">'+(user.skills || []).map(s => '<span class="tag">'+escapeText(s)+'</span>').join('')+'</div>';
}
function ratingLabel(user) {
  const {average,votes} = rating(user);
  return votes ? '★ '+average.toFixed(1)+' · '+votes+' valoraciones' : 'Sin valoraciones';
}
function profileCard(user) {
  return '<article class="profile-card"><div class="profile-top">'+avatar(user)+
    '<div><h3>'+escapeText(user.nombre)+'</h3><p>'+escapeText(user.profession)+'</p></div></div>'+
    '<p class="rating">'+ratingLabel(user)+'</p><p>'+escapeText(user.bio || 'Profesional disponible para consultas.')+'</p>'+
    tags(user)+'<a class="text-link" href="profesional.html?id='+encodeURIComponent(user.id)+'">Ver perfil ↗</a></article>';
}
function categoryCard([name, icon, description]) {
  return '<a class="category-card" href="catalogo.html?categoria='+encodeURIComponent(name)+'">'+
    '<span class="category-icon" aria-hidden="true">'+icon+'</span><h3>'+escapeText(name)+'</h3>'+
    '<p>'+escapeText(description)+'</p><span class="meta">EXPLORAR ↗</span></a>';
}
if ($('#home-categories')) {
  $('#home-categories').innerHTML = categorias.slice(0,4).map(categoryCard).join('');
  $('#home-profiles').innerHTML = state.users.slice(0,3).map(profileCard).join('');
}
if ($('#category-filter')) {
  $('#catalog-categories').innerHTML = categorias.map(categoryCard).join('');
  const filter = $('#category-filter');
  categorias.forEach(([name]) => filter.add(new Option(name,name)));
  filter.value = params.get('categoria') || '';
  function renderCatalog() {
    const query = $('#search').value.trim().toLocaleLowerCase('es');
    const list = state.users.filter(user =>
      (!filter.value || user.profession === filter.value) &&
      [user.nombre,user.profession,...(user.skills || [])].join(' ').toLocaleLowerCase('es').includes(query)
    );
    list.sort((a,b) => $('#sort').value === 'name' ? a.nombre.localeCompare(b.nombre,'es') :
      rating(b).average-rating(a).average || rating(b).votes-rating(a).votes);
    $('#catalog-profiles').innerHTML = list.length ? list.map(profileCard).join('') : '<p>No hay perfiles que coincidan con la búsqueda.</p>';
    $('#result-count').textContent = list.length+' perfiles';
  }
  $('#search').addEventListener('input', renderCatalog);
  filter.addEventListener('change', renderCatalog);
  $('#sort').addEventListener('change', renderCatalog);
  renderCatalog();
}
if ($('#professional-detail')) {
  const user = findUser(params.get('id'));
  $('#professional-detail').innerHTML = user ? `
    <div class="detail-head">${avatar(user)}<div><p class="eyebrow">PERFIL PROFESIONAL</p>
    <h1>${escapeText(user.nombre)}</h1><p class="rating">${ratingLabel(user)}</p></div></div>
    <div class="detail-grid"><article class="panel"><h2>Sobre su trabajo</h2>
    <p>${escapeText(user.bio || 'Profesional disponible para consultas.')}</p>
    <h2>Experiencia</h2><p>${escapeText(user.experience || 'Experiencia aún no indicada.')}</p>
    <h2>Habilidades</h2>${tags(user)}</article>
    <aside class="panel"><h2>Contactar</h2><p>Una pregunta técnica cuesta 1 token.</p>
    <div class="form-stack"><a class="button button-dark" href="consulta.html?id=${encodeURIComponent(user.id)}">Hacer consulta</a>
    <a class="button" href="mailto:${encodeURIComponent(user.email)}">Enviar correo</a>
    <p>${escapeText(user.email)}</p></div></aside></div>` :
    '<div class="panel"><h1>Perfil no encontrado</h1><a href="catalogo.html">Volver al catálogo</a></div>';
}
if ($('#question-form')) {
  const target = findUser(params.get('id'));
  const message = $('#question-message');
  const form = $('#question-form');
  $('#consult-target').innerHTML = target ? '<p class="eyebrow">DESTINATARIO</p><div class="profile-top">'+avatar(target)+
    '<div><h2>'+escapeText(target.nombre)+'</h2><p>'+escapeText(target.profession)+'</p></div></div>' : '<p>Selecciona un profesional desde el catálogo.</p>';
  if (!target) form.hidden = true;
  if (!current()) message.innerHTML = 'Necesitas una cuenta. <a href="crear-cuenta.html">Crear cuenta</a> o <a href="sobre-mi.html">abrir una demo</a>.';
  form.addEventListener('submit', event => {
    event.preventDefault();
    expireQuestions();
    const user = current();
    if (!user || !target) { message.textContent = 'Crea una cuenta o abre una demo desde Sobre mí.'; return; }
    if (user.id === target.id) { message.textContent = 'No puedes enviarte una consulta a ti mismo.'; return; }
    if (user.tokens < 1) { message.innerHTML = 'No tienes tokens. <a href="tokens.html">Recargar</a>.'; return; }
    const data = new FormData(form);
    user.tokens -= 1;
    state.questions.push({id:makeId(), from:user.id, to:target.id, subject:data.get('subject').trim(),
      question:data.get('question').trim(), expires:Date.now()+10*HOUR, status:'pending'});
    save();
    form.reset();
    message.innerHTML = 'Consulta enviada. <a href="sobre-mi.html">Ver mis consultas</a>.';
  });
}

// La foto se reduce para que resulte manejable en el almacenamiento local.
function readPhoto(file) {
  return new Promise((resolve,reject) => {
    if (!file || !file.type.startsWith('image/')) { reject(new Error('Selecciona una imagen válida.')); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 240;
      const ctx = canvas.getContext('2d');
      const side = Math.min(img.naturalWidth,img.naturalHeight);
      ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,240,240);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg',.78));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo leer la imagen.')); };
    img.src = url;
  });
}
function fillCategories(select) {
  categorias.forEach(([name]) => select.add(new Option(name,name)));
}
if ($('#register-form')) {
  fillCategories($('#register-profession'));
  $('#register-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = $('#register-message');
    const email = data.get('email').trim().toLowerCase();
    if (state.users.some(u => u.email.toLowerCase() === email)) { message.textContent = 'Ese correo ya existe en esta demo.'; return; }
    try {
      const photo = await readPhoto(data.get('photo'));
      const user = {id:makeId(), nombre:data.get('name').trim(), email, age:Number(data.get('age')),
        profession:data.get('profession'), skills:data.get('skills').split(',').map(s=>s.trim()).filter(Boolean),
        photo, tokens:10, earned:0, bio:'', experience:''};
      state.users.push(user);
      state.session = user.id;
      save();
      location.href = 'sobre-mi.html';
    } catch (error) { message.textContent = error.message; }
  });
}
if ($('#purchase-form')) {
  function showWallet() {
    const user = current();
    $('#wallet-balance').textContent = user ? user.tokens+' tokens' : 'Sin cuenta abierta';
    $('#wallet-account').innerHTML = user ? 'Cuenta de '+escapeText(user.nombre) :
      '<a class="text-link" href="crear-cuenta.html">Crear cuenta</a> o <a class="text-link" href="sobre-mi.html">abrir una demo</a>.';
  }
  showWallet();
  $('#amount').addEventListener('change', () => {
    const amount = Number($('#amount').value);
    $('#purchase-total').textContent = amount+' € = '+amount*10+' tokens';
  });
  $('#purchase-form').addEventListener('submit', event => {
    event.preventDefault();
    const user = current();
    if (!user) { $('#purchase-message').textContent = 'Abre una cuenta antes de recargar.'; return; }
    const amount = Number($('#amount').value);
    user.tokens += amount*10;
    save();
    showWallet();
    $('#purchase-message').textContent = 'Recarga simulada completada.';
  });
}

function timeLeft(expires) {
  const minutes = Math.max(0, Math.ceil((expires-Date.now())/60000));
  return Math.floor(minutes/60)+' h '+(minutes%60)+' min';
}
function renderAccount() {
  if (!$('#account-area')) return;
  expireQuestions();
  const user = current();
  const area = $('#account-area');
  if (!user) {
    area.innerHTML = '<div class="panel form-stack"><h2>Abrir una cuenta de demo</h2>'+
      '<p>Elige un perfil ficticio para probar cómo se reciben y responden consultas.</p>'+
      '<label>Perfil<select id="demo-user"><option value="">Selecciona un perfil</option>'+
      state.users.map(u => '<option value="'+escapeText(u.id)+'">'+escapeText(u.nombre)+' · '+escapeText(u.profession)+'</option>').join('')+
      '</select></label><button class="button button-dark" id="open-demo" type="button">Abrir perfil</button>'+
      '<a class="text-link" href="crear-cuenta.html">Crear un perfil propio ↗</a></div>';
    $('#open-demo').addEventListener('click', () => {
      if (!$('#demo-user').value) return;
      state.session = $('#demo-user').value; save(); renderAccount();
    });
    $('#inbox').innerHTML = $('#sent').innerHTML = '<p>Abre una cuenta para ver las consultas.</p>';
    return;
  }
  area.innerHTML = `<form class="panel form-stack" id="edit-profile">
    <div class="profile-top">${avatar(user)}<div><h2>${escapeText(user.nombre)}</h2>
    <p>${user.tokens} tokens · ${money(user.earned)} ganados</p></div></div>
    <label>Nombre<input name="name" required maxlength="70" value="${escapeText(user.nombre)}"></label>
    <label>Correo<input name="email" type="email" required maxlength="120" value="${escapeText(user.email)}"></label>
    <label>Edad<input name="age" type="number" min="19" max="120" required value="${user.age}"></label>
    <label>Profesión<select name="profession" id="edit-profession" required></select></label>
    <label>Habilidades<input name="skills" required maxlength="180" value="${escapeText(user.skills.join(', '))}"></label>
    <label>Descripción<textarea name="bio" rows="3" maxlength="700">${escapeText(user.bio)}</textarea></label>
    <label>Experiencia<textarea name="experience" rows="3" maxlength="700">${escapeText(user.experience)}</textarea></label>
    <label>Cambiar foto (opcional)<input name="photo" type="file" accept="image/*"></label>
    <button class="button button-dark" type="submit">Guardar perfil</button><p role="status" id="edit-message"></p>
    <a class="text-link" href="profesional.html?id=${encodeURIComponent(user.id)}">Ver perfil público ↗</a>
    <button class="button" id="logout" type="button">Cerrar sesión de demo</button></form>`;
  fillCategories($('#edit-profession'));
  $('#edit-profession').value = user.profession;
  $('#logout').addEventListener('click', () => { state.session = null; save(); renderAccount(); });
  $('#edit-profile').addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get('email').trim().toLowerCase();
    if (state.users.some(u => u.id !== user.id && u.email.toLowerCase() === email)) {
      $('#edit-message').textContent = 'Ese correo ya existe en esta demo.'; return;
    }
    try {
      const photo = data.get('photo').size ? await readPhoto(data.get('photo')) : user.photo;
      Object.assign(user, {nombre:data.get('name').trim(), email, age:Number(data.get('age')),
        profession:data.get('profession'), skills:data.get('skills').split(',').map(s=>s.trim()).filter(Boolean),
        bio:data.get('bio').trim(), experience:data.get('experience').trim(), photo});
      save(); renderAccount(); $('#edit-message').textContent = 'Perfil guardado.';
    } catch (error) { $('#edit-message').textContent = error.message; }
  });
  renderRequests(user);
}
function renderRequests(user) {
  const incoming = state.questions.filter(q => q.to === user.id);
  const outgoing = state.questions.filter(q => q.from === user.id);
  function card(q, received) {
    const other = findUser(received ? q.from : q.to);
    const status = q.status === 'pending' ? 'Pendiente · <span class="countdown" data-expires="'+q.expires+'">'+timeLeft(q.expires)+'</span>' :
      q.status === 'answered' ? 'Respondida' : 'Caducada · token devuelto';
    return '<article class="request"><h3>'+escapeText(q.subject)+'</h3><p>'+escapeText(other?.nombre || '')+' · '+status+'</p>'+
      '<p>'+escapeText(q.question)+'</p>'+
      (q.answer ? '<p><strong>Respuesta</strong> '+escapeText(q.answer)+'</p>' : '')+
      (received && q.status === 'pending' ? '<form class="form-stack answer-form" data-id="'+q.id+'"><label>Respuesta<textarea name="answer" required minlength="10" maxlength="3000" rows="4"></textarea></label><button class="button button-dark">Responder</button></form>' : '')+
      (!received && q.status === 'answered' && !q.rating ? '<form class="form-stack rating-form" data-id="'+q.id+'"><label>Valora la respuesta<select name="rating" required><option value="">Elige estrellas</option>'+[1,2,3,4,5].map(n=>'<option value="'+n+'">'+n+' estrellas</option>').join('')+'</select></label><button class="button">Guardar valoración</button></form>' : '')+
      (q.rating ? '<p class="rating">★ '+q.rating+'/5</p>' : '')+'</article>';
  }
  $('#inbox').innerHTML = incoming.length ? incoming.map(q=>card(q,true)).join('') : '<p>No tienes consultas recibidas.</p>';
  $('#sent').innerHTML = outgoing.length ? outgoing.map(q=>card(q,false)).join('') : '<p>No has enviado consultas.</p>';
  document.querySelectorAll('.answer-form').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault(); expireQuestions();
    const q = state.questions.find(item=>item.id === form.dataset.id);
    if (q && q.status === 'pending' && q.to === user.id) {
      q.answer = new FormData(form).get('answer').trim(); q.status = 'answered'; user.earned += 5; save();
    }
    renderAccount();
  }));
  document.querySelectorAll('.rating-form').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const q = state.questions.find(item=>item.id === form.dataset.id);
    if (q && q.from === user.id && !q.rating) { q.rating = Number(new FormData(form).get('rating')); save(); }
    renderAccount();
  }));
}
renderAccount();
setInterval(() => {
  if (expireQuestions()) renderAccount();
  document.querySelectorAll('.countdown').forEach(el => { el.textContent = timeLeft(Number(el.dataset.expires)); });
}, 60000);
