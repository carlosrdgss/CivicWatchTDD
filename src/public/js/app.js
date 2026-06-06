const API_URL = window.location.origin;

const apiStatus = document.querySelector('#apiStatus');
const registerForm = document.querySelector('#registerForm');
const loginForm = document.querySelector('#loginForm');
const registerMessage = document.querySelector('#registerMessage');
const loginMessage = document.querySelector('#loginMessage');
const politiciansList = document.querySelector('#politiciansList');
const loadPoliticiansButton = document.querySelector('#loadPoliticians');
const stateFilter = document.querySelector('#stateFilter');
const categoryFilter = document.querySelector('#categoryFilter');

function showMessage(element, text, type = 'success') {
  element.textContent = text;
  element.className = `message ${type}`;
}

function getFormData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Erro ao comunicar com a API.');
  }

  return data;
}

async function checkApiStatus() {
  try {
    const data = await request('/');
    apiStatus.textContent = data.status === 'online' ? 'Online' : 'Indefinido';
  } catch {
    apiStatus.textContent = 'Offline';
  }
}

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const payload = getFormData(registerForm);
    const data = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    showMessage(registerMessage, data.message || 'Usuário cadastrado com sucesso.');
    registerForm.reset();
  } catch (error) {
    showMessage(registerMessage, error.message, 'error');
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const payload = getFormData(loginForm);
    const data = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    showMessage(loginMessage, `${data.message} Bem-vindo(a), ${data.user.name}.`);
    loginForm.reset();
  } catch (error) {
    showMessage(loginMessage, error.message, 'error');
  }
});

async function loadPoliticians() {
  politiciansList.innerHTML = '<p class="empty">Carregando...</p>';

  try {
    const params = new URLSearchParams();

    if (stateFilter.value.trim()) params.set('state', stateFilter.value.trim().toUpperCase());
    if (categoryFilter.value.trim()) params.set('categoryId', categoryFilter.value.trim());

    const query = params.toString() ? `?${params.toString()}` : '';
    const politicians = await request(`/api/politicians${query}`);

    if (!politicians.length) {
      politiciansList.innerHTML = '<p class="empty">Nenhum político encontrado.</p>';
      return;
    }

    politiciansList.innerHTML = politicians.map((politician) => `
      <article class="politician-card">
        <h4>${politician.name}</h4>
        <div class="badges">
          <span class="badge">${politician.party}</span>
          <span class="badge">${politician.office}</span>
          <span class="badge">${politician.state}</span>
        </div>
        <p>${politician.biography || 'Sem biografia cadastrada.'}</p>
      </article>
    `).join('');
  } catch (error) {
    politiciansList.innerHTML = `<p class="message error">${error.message}</p>`;
  }
}

loadPoliticiansButton.addEventListener('click', loadPoliticians);

checkApiStatus();
