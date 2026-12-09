/* ============================================================
   CONFIGURAÇÃO DA API E FUNÇÕES COMPARTILHADAS
   Carregado em TODAS as páginas, antes dos outros scripts.
   Altere apenas aqui quando publicar no Render ou mudar a porta.
   ============================================================ */
const API_URL = "http://127.0.0.1:8000";

// Estado compartilhado
let modoDemo = false;
let regioesCache = [];

const DEMO_REGIOES = [
  { id: 1, nome: "Lago Sul" },
  { id: 2, nome: "Núcleo Bandeirante" },
  { id: 3, nome: "Paranoá" },
  { id: 4, nome: "Recanto das Emas" },
  { id: 5, nome: "Riacho Fundo I" },
  { id: 6, nome: "Riacho Fundo II" },
  { id: 7, nome: "Samambaia" },
  { id: 8, nome: "Santa Maria" },
  { id: 9, nome: "São Sebastião" },
  { id: 10, nome: "Sobradinho" }
];

/* ---------------- Feedback visual ---------------- */
function mostrarToast(mensagem, tipo = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = mensagem;
  toast.className = `toast ${tipo} show`;
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function atualizarStatusAPI(online) {
  const dot = document.getElementById('apiStatusDot');
  const text = document.getElementById('apiStatusText');
  if (!dot || !text) return;
  if (online) {
    dot.classList.add('online');
    text.textContent = `Conectado à API FastAPI (${API_URL})`;
  } else {
    dot.classList.remove('online');
    text.textContent = "Modo Local (16 pontos reais carregados — API FastAPI offline)";
  }
}

/* ---------------- Regiões (GET /regioes) ---------------- */
async function carregarRegioes() {
  try {
    const res = await fetch(`${API_URL}/regioes`);
    if (!res.ok) throw new Error("Erro ao buscar regiões");
    regioesCache = await res.json();
    modoDemo = false;
    atualizarStatusAPI(true);
  } catch (err) {
    modoDemo = true;
    regioesCache = [...DEMO_REGIOES];
    atualizarStatusAPI(false);
  }

  // Preenche os selects que existirem na página atual
  const selectFiltro = document.getElementById('filtroRegiao');
  const selectForm = document.getElementById('regiao_id');

  if (selectFiltro) {
    selectFiltro.innerHTML = '<option value="">Todas as regiões</option>';
    regioesCache.forEach(reg => {
      selectFiltro.innerHTML += `<option value="${reg.id}">${reg.nome}</option>`;
    });
  }

  if (selectForm) {
    selectForm.innerHTML = '<option value="">Selecione a região</option>';
    regioesCache.forEach(reg => {
      selectForm.innerHTML += `<option value="${reg.id}">${reg.nome}</option>`;
    });
  }
}

function obterNomeRegiao(regiaoId) {
  const reg = regioesCache.find(r => String(r.id) === String(regiaoId));
  return reg ? reg.nome : `Região #${regiaoId}`;
}