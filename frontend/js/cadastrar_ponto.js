/* ============================================================
   CADASTRAR / EDITAR PONTO (cadastrar_ponto.html)
   Depende de config.js (API_URL, modoDemo, mostrarToast,
   carregarRegioes...)
   Para editar, a página recebe o id pela URL:
   cadastrar_ponto.html?id=5
   ============================================================ */

function obterIdDaURL() {
  return new URLSearchParams(window.location.search).get('id');
}

async function prepararFormulario() {
  await carregarRegioes();

  const id = obterIdDaURL();
  if (!id) return; // modo cadastro: formulário em branco

  // Modo edição
  document.getElementById('formTitulo').innerHTML = 'Editar <span>ponto de coleta</span>';

  if (modoDemo) {
    mostrarToast('API offline: não é possível editar pontos agora.', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/pontos/${id}`);
    if (!res.ok) throw new Error('Ponto não encontrado');
    const ponto = await res.json();

    document.getElementById('pontoId').value = ponto.id;
    document.getElementById('nome').value = ponto.nome || '';
    document.getElementById('regiao_id').value = ponto.regiao_id || '';
    document.getElementById('contato').value = ponto.contato || '';
    document.getElementById('endereco').value = ponto.endereco || '';
    document.getElementById('tipos_aceitos').value = ponto.tipos_aceitos || '';
    document.getElementById('horario').value = ponto.horario || '';
    document.getElementById('fonte').value = ponto.fonte || '';
  } catch (err) {
    mostrarToast('Não foi possível carregar os dados deste ponto.', 'error');
  }
}

/* ============================================================
   SALVAR (POST /pontos e PUT /pontos/{id})
   ============================================================ */
document.getElementById('pontoForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('pontoId').value;
  const payload = {
    nome: document.getElementById('nome').value.trim(),
    regiao_id: Number(document.getElementById('regiao_id').value),
    contato: document.getElementById('contato').value.trim(),
    endereco: document.getElementById('endereco').value.trim(),
    tipos_aceitos: document.getElementById('tipos_aceitos').value.trim(),
    horario: document.getElementById('horario').value.trim(),
    fonte: document.getElementById('fonte').value.trim()
  };

  if (!payload.nome || !payload.regiao_id || !payload.endereco || !payload.tipos_aceitos || !payload.horario || !payload.fonte) {
    mostrarToast('Preencha todos os campos obrigatórios marcados com *.', 'error');
    return;
  }

  if (modoDemo) {
    mostrarToast('API offline: ligue o servidor FastAPI para salvar.', 'error');
    return;
  }

  try {
    const url = id ? `${API_URL}/pontos/${id}` : `${API_URL}/pontos`;
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const erroData = await res.json().catch(() => ({}));
      throw new Error(erroData.detail || 'Erro ao salvar o ponto na API');
    }

    mostrarToast(id ? 'Ponto atualizado com sucesso!' : 'Novo ponto cadastrado com sucesso!');
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
  } catch (err) {
    mostrarToast(err.message || 'Erro ao conectar com a API.', 'error');
  }
});

window.addEventListener('DOMContentLoaded', prepararFormulario);