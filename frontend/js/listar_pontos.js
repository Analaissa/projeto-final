/* ============================================================
   LISTAR PONTOS (index.html)
   Depende de config.js (API_URL, modoDemo, regioesCache,
   mostrarToast, carregarRegioes, obterNomeRegiao...)
   ============================================================ */

let pontosCache = [];
let idParaExcluir = null;
let mapaLeaflet = null;
let camadaMarcadores = null;
let marcadorUsuario = null;
let marcadoresPorId = {};

// Coordenadas de referência por Região Administrativa (fallback)
const COORDS_REGIOES = {
  1: [-15.8395, -47.8785], // Lago Sul
  2: [-15.8712, -47.9675], // Núcleo Bandeirante
  3: [-15.7745, -47.7795], // Paranoá
  4: [-15.9045, -48.0615], // Recanto das Emas
  5: [-15.8825, -48.0175], // Riacho Fundo I
  6: [-15.9185, -48.0515], // Riacho Fundo II
  7: [-15.8753, -48.0847], // Samambaia
  8: [-16.0175, -48.0125], // Santa Maria
  9: [-15.9035, -47.7665], // São Sebastião
  10: [-15.6525, -47.7885] // Sobradinho
};

/* ============================================================
   DADOS DE FALLBACK (MODO LOCAL, quando a API está offline)
   ============================================================ */
let DEMO_PONTOS = [
  {
    id: 1,
    nome: "Estação Terminal Samambaia - Metrô-DF (PEV Reciclotech)",
    endereco: "QR 202, Área Especial, 1ª Avenida Sul, Centro Urbano - Samambaia Sul",
    regiao_id: 7,
    lat: -15.8753,
    lng: -48.0847,
    tipos_aceitos: "pilhas, baterias, celulares, cabos, carregadores, pequenos eletrônicos",
    horario: "Seg a Sáb, 5h30 às 23h30; Dom, 7h às 19h",
    contato: "(61) 3353-7373",
    fonte: "Secti-DF / Programando o Futuro (programandoofuturo.org.br)"
  },
  {
    id: 2,
    nome: "Instituto Federal de Brasília (IFB) - Campus Samambaia",
    endereco: "Rodovia DF-480, Lote 01, Setor de Múltiplas Atividades - Samambaia Sul",
    regiao_id: 7,
    lat: -15.8916,
    lng: -48.1072,
    tipos_aceitos: "computadores, placas eletrônicas, teclados, mouses, cabos, pilhas",
    horario: "Seg a Sex, 8h às 21h",
    contato: "(61) 2103-2300",
    fonte: "Secti-DF / Programando o Futuro (programandoofuturo.org.br)"
  },
  {
    id: 3,
    nome: "Santa Maria Shopping (PEV Reciclotech)",
    endereco: "Avenida Alagados, CL 115 - Santa Maria",
    regiao_id: 8,
    lat: -16.0175,
    lng: -48.0125,
    tipos_aceitos: "pilhas, baterias, celulares, carregadores, periféricos",
    horario: "Seg a Sáb, 9h às 21h; Dom, 12h às 18h",
    contato: "(61) 3394-1100",
    fonte: "Secti-DF / Programando o Futuro (programandoofuturo.org.br)"
  },
  {
    id: 4,
    nome: "Sede Zero Impacto - Polo JK (Logística Reversa ABREE)",
    endereco: "Trecho 01, Conjunto 05, Lote 01, Polo JK - Santa Maria",
    regiao_id: 8,
    lat: -16.0385,
    lng: -47.9942,
    tipos_aceitos: "computadores, monitores, placas eletrônicas, eletroeletrônicos, eletrodomésticos",
    horario: "Seg a Sex, 8h às 17h",
    contato: "(61) 3301-3584",
    fonte: "Sema-DF / Zero Impacto (sema.df.gov.br)"
  },
  {
    id: 5,
    nome: "Administração Regional de Sobradinho / Biblioteca Van Gogh",
    endereco: "Quadra 08, Área Especial - Sobradinho I",
    regiao_id: 10,
    lat: -15.6525,
    lng: -47.7885,
    tipos_aceitos: "pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos",
    horario: "Seg a Sex, 8h às 18h",
    contato: "(61) 3487-1144",
    fonte: "Secti-DF / Reciclotech (secti.df.gov.br)"
  },
  {
    id: 6,
    nome: "Parque Ecológico de Sobradinho (PEV Reciclotech)",
    endereco: "Quadra 02, Conjunto 04, Lote 01, Bloco B - Sobradinho",
    regiao_id: 10,
    lat: -15.6568,
    lng: -47.7955,
    tipos_aceitos: "pilhas, baterias, celulares, carregadores, pequenos eletrônicos",
    horario: "Todos os dias, 6h às 18h",
    contato: "(61) 3387-1200",
    fonte: "Secti-DF / Programando o Futuro (programandoofuturo.org.br)"
  },
  {
    id: 7,
    nome: "Administração Regional do Riacho Fundo I",
    endereco: "AC 03, CLN 07, Bloco A/B, S/N - Riacho Fundo I",
    regiao_id: 5,
    lat: -15.8825,
    lng: -48.0175,
    tipos_aceitos: "pilhas, baterias, celulares, cabos, periféricos",
    horario: "Seg a Sex, 8h às 18h",
    contato: "(61) 3399-1100",
    fonte: "Secti-DF / Green Eletron (secti.df.gov.br)"
  },
  {
    id: 8,
    nome: "Instituto Federal de Brasília (IFB) - Campus Riacho Fundo",
    endereco: "Avenida Cedro, AE 15, QS 16 - Riacho Fundo I",
    regiao_id: 5,
    lat: -15.8895,
    lng: -48.0265,
    tipos_aceitos: "computadores, placas eletrônicas, cabos, pilhas, baterias",
    horario: "Seg a Sex, 8h às 21h",
    contato: "(61) 2103-2340",
    fonte: "Secti-DF / Reciclotech (secti.df.gov.br)"
  },
  {
    id: 9,
    nome: "UBS 01 - Riacho Fundo II (PEV Reciclotech)",
    endereco: "3ª Etapa, QS 09 - Riacho Fundo II",
    regiao_id: 6,
    lat: -15.9185,
    lng: -48.0515,
    tipos_aceitos: "pilhas, baterias, celulares, carregadores, pequenos eletrônicos",
    horario: "Seg a Sex, 7h às 19h",
    contato: "(61) 3434-7000",
    fonte: "Secti-DF / Reciclotech (secti.df.gov.br)"
  },
  {
    id: 10,
    nome: "Casas Bahia - Recanto das Emas (Coletor Green Eletron)",
    endereco: "Quadra 103, Conjunto 16, S/N - Recanto das Emas",
    regiao_id: 4,
    lat: -15.9045,
    lng: -48.0615,
    tipos_aceitos: "pilhas, baterias, celulares, carregadores, pequenos eletroeletrônicos",
    horario: "Seg a Sáb, 9h às 19h",
    contato: "(61) 3333-1500",
    fonte: "Green Eletron (greeneletron.org.br)"
  },
  {
    id: 11,
    nome: "Administração Regional do Núcleo Bandeirante",
    endereco: "3ª Avenida, Praça São Roque, Projeção II - Núcleo Bandeirante",
    regiao_id: 2,
    lat: -15.8712,
    lng: -47.9675,
    tipos_aceitos: "pilhas, baterias, celulares, cabos, periféricos",
    horario: "Seg a Sex, 8h às 18h",
    contato: "(61) 3386-1100",
    fonte: "Secti-DF / Reciclotech (secti.df.gov.br)"
  },
  {
    id: 12,
    nome: "Administração Regional do Paranoá",
    endereco: "Praça Central, S/N, Lote 01 - Paranoá",
    regiao_id: 3,
    lat: -15.7745,
    lng: -47.7795,
    tipos_aceitos: "pilhas, baterias, celulares, carregadores, pequenos eletrônicos",
    horario: "Seg a Sex, 8h às 18h",
    contato: "(61) 3369-1100",
    fonte: "Secti-DF / Programando o Futuro (programandoofuturo.org.br)"
  },
  {
    id: 13,
    nome: "Administração Regional de São Sebastião",
    endereco: "Quadra 101, Conjunto 01, Lote 01, Residencial Oeste - São Sebastião",
    regiao_id: 9,
    lat: -15.9035,
    lng: -47.7665,
    tipos_aceitos: "pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos",
    horario: "Seg a Sex, 8h às 18h",
    contato: "(61) 3335-1100",
    fonte: "Secti-DF / Programando o Futuro (programandoofuturo.org.br)"
  },
  {
    id: 14,
    nome: "Administração Regional do Lago Sul",
    endereco: "SHIS QI 11, Área Especial 01 - Lago Sul",
    regiao_id: 1,
    lat: -15.8395,
    lng: -47.8785,
    tipos_aceitos: "pilhas, baterias, celulares, carregadores, periféricos",
    horario: "Seg a Sex, 8h às 18h",
    contato: "(61) 3364-1100",
    fonte: "Secti-DF / Reciclotech (secti.df.gov.br)"
  },
  {
    id: 15,
    nome: "Shopping Gilberto Salomão (Coletor Green Eletron)",
    endereco: "SHIS QI 05, Conjunto 16, Lote 05 - Lago Sul",
    regiao_id: 1,
    lat: -15.8338,
    lng: -47.8935,
    tipos_aceitos: "pilhas, baterias, celulares, fones, pequenos eletrônicos",
    horario: "Seg a Sáb, 10h às 22h; Dom, 12h às 20h",
    contato: "(61) 3364-4000",
    fonte: "Green Eletron (greeneletron.org.br)"
  },
  {
    id: 16,
    nome: "Posto Cascol - QI 13/14 Lago Sul (PEV Zero Impacto)",
    endereco: "SHIS EPDB QI 13 / QL 14, Lote 01 - Lago Sul",
    regiao_id: 1,
    lat: -15.8445,
    lng: -47.8695,
    tipos_aceitos: "pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos",
    horario: "Todos os dias, 6h às 22h",
    contato: "(61) 3364-2000",
    fonte: "Sema-DF / Zero Impacto (sema.df.gov.br)"
  }
];

/* ============================================================
   CARREGAMENTO E RENDERIZAÇÃO (GET /pontos)
   ============================================================ */
async function carregarPontos() {
  const regiaoId = document.getElementById('filtroRegiao').value;
  const tipo = document.getElementById('filtroTipo').value.trim();

  if (!modoDemo) {
    try {
      const params = new URLSearchParams();
      if (regiaoId) params.append('regiao_id', regiaoId);
      if (tipo) params.append('tipo', tipo);

      const url = `${API_URL}/pontos${params.toString() ? '?' + params.toString() : ''}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erro ao carregar pontos");
      pontosCache = await res.json();
      renderizarPontos(pontosCache);
      return;
    } catch (err) {
      modoDemo = true;
      atualizarStatusAPI(false);
    }
  }

  // Filtro local quando estiver em Modo Local
  let filtrados = [...DEMO_PONTOS];
  if (regiaoId) {
    filtrados = filtrados.filter(p => String(p.regiao_id) === String(regiaoId));
  }
  if (tipo) {
    const termo = tipo.toLowerCase();
    filtrados = filtrados.filter(p =>
      (p.tipos_aceitos || '').toLowerCase().includes(termo) ||
      (p.nome || '').toLowerCase().includes(termo)
    );
  }
  pontosCache = filtrados;
  renderizarPontos(pontosCache);
}

function renderizarPontos(lista) {
  const grid = document.getElementById('pontosGrid');
  const countEl = document.getElementById('resultsCount');

  countEl.innerHTML = `Exibindo <strong>${lista.length}</strong> ${lista.length === 1 ? 'ponto encontrado' : 'pontos encontrados'}`;

  if (lista.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Nenhum ponto encontrado</h3>
        <p>Tente alterar o filtro de região ou buscar por outro tipo de material.</p>
      </div>
    `;
    atualizarMarcadoresMapa([]);
    return;
  }

  grid.innerHTML = lista.map(ponto => {
    const materiais = (ponto.tipos_aceitos || '')
      .split(',')
      .map(m => m.trim())
      .filter(Boolean);

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ponto.endereco + ', Distrito Federal')}`;

    return `
      <article class="ponto-card">
        <div class="card-top">
          <h3>${ponto.nome}</h3>
          <span class="regiao-badge">${obterNomeRegiao(ponto.regiao_id)}</span>
        </div>

        <div class="ponto-info">
          <div class="info-row"><span>📍</span> <span><strong>Endereço:</strong> ${ponto.endereco}</span></div>
          <div class="info-row"><span>🕒</span> <span><strong>Horário:</strong> ${ponto.horario || 'Não informado'}</span></div>
          <div class="info-row"><span>📞</span> <span><strong>Contato:</strong> ${ponto.contato || 'Não informado'}</span></div>
        </div>

        <div class="materiais-list">
          ${materiais.map(mat => `<span class="material-tag">${mat}</span>`).join('')}
        </div>

        <p class="fonte-text">Fonte: ${ponto.fonte || 'Pesquisa equipe EcoLumi'}</p>

        <div class="card-actions">
          <a class="btn btn-primary btn-sm btn-rota" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">
            Como chegar ↗
          </a>
          <a class="btn btn-ghost btn-sm" href="cadastrar_ponto.html?id=${ponto.id}">Editar</a>
          <button class="btn btn-danger-outline btn-sm" type="button" onclick="abrirModalExcluir(${ponto.id}, '${ponto.nome.replace(/'/g, "\\'")}')">Excluir</button>
        </div>
      </article>
    `;
  }).join('');

  atualizarMarcadoresMapa(lista);
}

/* ============================================================
   EXTRA 1: MAPA INTERATIVO (LEAFLET)
   ============================================================ */
function obterCoordenadasPonto(ponto) {
  if (ponto.lat && ponto.lng) return [ponto.lat, ponto.lng];
  const base = COORDS_REGIOES[ponto.regiao_id] || [-15.7942, -47.8822];
  // Pequeno deslocamento determinístico pelo ID para não sobrepor pinos
  const offset = ((ponto.id || 1) % 7) * 0.0022;
  return [base[0] + offset, base[1] - offset];
}

function inicializarMapa() {
  if (typeof L === 'undefined') return;
  // Centralizado em Brasília / Distrito Federal
  mapaLeaflet = L.map('mapaDF').setView([-15.835, -47.925], 10);

  // Esri World Street Map: gratuito e sem API Key
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18,
    attribution: '&copy; Esri, HERE, Garmin, OpenStreetMap | EcoLumi DF'
  }).addTo(mapaLeaflet);

  // Delimitação aproximada do Distrito Federal
  const limiteDF = [
    [-15.500, -48.287],
    [-15.500, -47.308],
    [-16.051, -47.308],
    [-16.051, -48.287]
  ];
  L.polygon(limiteDF, {
    color: '#4A7C59',
    weight: 2,
    dashArray: '6, 6',
    fillColor: '#4A7C59',
    fillOpacity: 0.04
  }).addTo(mapaLeaflet);

  camadaMarcadores = L.layerGroup().addTo(mapaLeaflet);
}

function atualizarMarcadoresMapa(lista) {
  if (!mapaLeaflet || !camadaMarcadores) return;
  camadaMarcadores.clearLayers();
  marcadoresPorId = {};

  const iconeEco = L.divIcon({
    className: 'ecolumi-pin',
    html: `<div style="width:22px;height:22px;border-radius:50%;background:#4A7C59;border:3px solid #C5E09B;box-shadow:0 2px 8px rgba(0,0,0,0.55);"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  });

  const bounds = [];

  lista.forEach(ponto => {
    const coords = obterCoordenadasPonto(ponto);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ponto.endereco + ', Distrito Federal')}`;

    const marcador = L.marker(coords, { icon: iconeEco })
      .bindPopup(`
        <div class="popup-title">${ponto.nome}</div>
        <div class="popup-text">
          <strong>Região:</strong> ${obterNomeRegiao(ponto.regiao_id)}<br>
          <strong>Endereço:</strong> ${ponto.endereco}<br>
          <strong>Aceita:</strong> ${ponto.tipos_aceitos}
        </div>
        <a class="popup-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Como chegar ↗</a>
      `)
      .addTo(camadaMarcadores);

    marcadoresPorId[ponto.id] = marcador;
    bounds.push(coords);
  });

  if (bounds.length > 0) {
    mapaLeaflet.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 });
  }
}

function focarPontoNoMapa(id) {
  const wrapper = document.getElementById('mapWrapper');
  if (wrapper.classList.contains('hidden')) {
    wrapper.classList.remove('hidden');
    document.getElementById('btnToggleMapa').textContent = '🗺️ Ocultar mapa';
    if (mapaLeaflet) mapaLeaflet.invalidateSize();
  }

  wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const marcador = marcadoresPorId[id];
  if (marcador && mapaLeaflet) {
    setTimeout(() => {
      mapaLeaflet.setView(marcador.getLatLng(), 15);
      marcador.openPopup();
    }, 300);
  }
}

/* ============================================================
   EXTRA 2: PONTO MAIS PRÓXIMO (GEOLOCALIZAÇÃO)
   ============================================================ */
function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function encontrarPontoMaisProximo() {
  if (pontosCache.length === 0) {
    mostrarToast('Nenhum ponto disponível nos filtros atuais para calcular distância.', 'error');
    return;
  }

  if (!navigator.geolocation) {
    mostrarToast('Seu navegador não suporta geolocalização.', 'error');
    return;
  }

  const btn = document.getElementById('btnPontoMaisProximo');
  const textoOriginal = btn.textContent;
  btn.textContent = '📍 Buscando localização...';
  btn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      btn.textContent = textoOriginal;
      btn.disabled = false;

      const userLat = pos.coords.latitude;
      const userLng = pos.coords.longitude;

      let maisProximo = null;
      let menorDistancia = Infinity;

      pontosCache.forEach(ponto => {
        const [pLat, pLng] = obterCoordenadasPonto(ponto);
        const dist = calcularDistanciaKm(userLat, userLng, pLat, pLng);
        if (dist < menorDistancia) {
          menorDistancia = dist;
          maisProximo = ponto;
        }
      });

      if (!maisProximo) return;

      if (mapaLeaflet) {
        if (marcadorUsuario) {
          mapaLeaflet.removeLayer(marcadorUsuario);
        }
        const iconeUsuario = L.divIcon({
          className: 'user-pin',
          html: `<div style="width:20px;height:20px;border-radius:50%;background:#FF94B2;border:3px solid #FFFFFF;box-shadow:0 0 12px #FF94B2;"></div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });
        marcadorUsuario = L.marker([userLat, userLng], { icon: iconeUsuario })
          .bindPopup('<div class="popup-title">Você está aqui</div>')
          .addTo(mapaLeaflet);
      }

      const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${encodeURIComponent(maisProximo.endereco + ', Distrito Federal')}`;
      const banner = document.getElementById('nearestBanner');
      document.getElementById('nearestInfo').innerHTML = `
        <span class="distance-pill">✦ Mais próximo • ~${menorDistancia.toFixed(1)} km</span>
        <h3>${maisProximo.nome}</h3>
        <p>${maisProximo.endereco} (${obterNomeRegiao(maisProximo.regiao_id)})</p>
      `;
      document.getElementById('nearestActions').innerHTML = `
        <button type="button" class="btn btn-ghost btn-sm" onclick="focarPontoNoMapa(${maisProximo.id})">Ver no mapa</button>
        <a class="btn btn-pink btn-sm" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Traçar rota ↗</a>
      `;
      banner.classList.add('show');
      mostrarToast(`Ponto mais próximo encontrado: ${maisProximo.nome}`);
    },
    () => {
      btn.textContent = textoOriginal;
      btn.disabled = false;
      mostrarToast('Não foi possível obter sua localização. Verifique as permissões do navegador.', 'error');
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

/* ============================================================
   EXTRA 3: GERADOR DE PDF (jsPDF)
   ============================================================ */
function gerarPDFPontos() {
  if (typeof window.jspdf === 'undefined') {
    mostrarToast('Biblioteca de PDF ainda carregando. Tente novamente em instantes.', 'error');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Cabeçalho EcoLumi
  doc.setFillColor(18, 25, 21);
  doc.rect(0, 0, 210, 32, 'F');

  doc.setTextColor(197, 224, 155);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('EcoLumi — Guia de Descarte Consciente no DF', 14, 15);

  doc.setTextColor(255, 148, 178);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const dataHoje = new Date().toLocaleDateString('pt-BR');
  doc.text(`Pontos de coleta de lixo eletrônico • Gerado em ${dataHoje} • Total: ${pontosCache.length} ponto(s)`, 14, 24);

  let y = 42;

  pontosCache.forEach((ponto, index) => {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }

    doc.setTextColor(20, 40, 28);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    const titulo = `${index + 1}. ${ponto.nome} (${obterNomeRegiao(ponto.regiao_id)})`;
    const linhasTitulo = doc.splitTextToSize(titulo, 182);
    doc.text(linhasTitulo, 14, y);
    y += linhasTitulo.length * 5.5;

    doc.setTextColor(70, 75, 72);
    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'normal');

    const detalhes = [
      `Endereço: ${ponto.endereco}`,
      `Aceita: ${ponto.tipos_aceitos}`,
      `Horário: ${ponto.horario || 'Não informado'} | Contato: ${ponto.contato || 'Não informado'}`,
      `Fonte: ${ponto.fonte || 'Equipe EcoLumi'}`
    ];

    detalhes.forEach(linha => {
      const quebrada = doc.splitTextToSize(linha, 180);
      doc.text(quebrada, 16, y);
      y += quebrada.length * 4.8;
    });

    doc.setDrawColor(210, 220, 214);
    doc.line(14, y + 1.5, 196, y + 1.5);
    y += 7;
  });

  // Rodapé na última página
  doc.setFontSize(8.5);
  doc.setTextColor(110, 120, 115);
  doc.text('Equipe EcoLumi (SENAI-DF): Ana Laura • Luisa Guimarães • Sarah Isabela • Ana Laissa', 14, 290);

  doc.save('ecolumi-pontos-descarte-df.pdf');
  mostrarToast('PDF gerado e baixado com sucesso!');
}

/* ============================================================
   EXCLUSÃO COM CONFIRMAÇÃO (DELETE /pontos/{id})
   ============================================================ */
function abrirModalExcluir(id, nome) {
  idParaExcluir = id;
  document.getElementById('modalMensagem').textContent =
    `Tem certeza que deseja excluir "${nome}"? Essa ação não pode ser desfeita.`;
  document.getElementById('modalExcluir').classList.add('open');
}

function fecharModalExcluir() {
  idParaExcluir = null;
  document.getElementById('modalExcluir').classList.remove('open');
}

document.getElementById('btnConfirmarExclusao').addEventListener('click', async () => {
  if (!idParaExcluir) return;

  if (!modoDemo) {
    try {
      const res = await fetch(`${API_URL}/pontos/${idParaExcluir}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erro ao excluir ponto');
      fecharModalExcluir();
      mostrarToast('Ponto excluído com sucesso!');
      await carregarPontos();
      return;
    } catch (err) {
      fecharModalExcluir();
      mostrarToast('Não foi possível excluir o ponto na API.', 'error');
      return;
    }
  }

  DEMO_PONTOS = DEMO_PONTOS.filter(p => String(p.id) !== String(idParaExcluir));
  fecharModalExcluir();
  mostrarToast('Ponto removido com sucesso! (Modo Local)');
  await carregarPontos();
});

document.getElementById('modalExcluir').addEventListener('click', (e) => {
  if (e.target.id === 'modalExcluir') fecharModalExcluir();
});

/* ============================================================
   EVENTOS DE FILTRO, BOTÕES EXTRAS E INICIALIZAÇÃO
   ============================================================ */
document.getElementById('filtroRegiao').addEventListener('change', carregarPontos);

document.getElementById('filtroTipo').addEventListener('input', () => {
  const valorAtual = document.getElementById('filtroTipo').value.trim().toLowerCase();
  document.querySelectorAll('.chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.material === valorAtual);
  });
  carregarPontos();
});

document.getElementById('btnLimparFiltros').addEventListener('click', () => {
  document.getElementById('filtroRegiao').value = '';
  document.getElementById('filtroTipo').value = '';
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  carregarPontos();
});

document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const inputTipo = document.getElementById('filtroTipo');
    const mat = chip.dataset.material;
    if (inputTipo.value.toLowerCase() === mat) {
      inputTipo.value = '';
      chip.classList.remove('active');
    } else {
      inputTipo.value = mat;
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    }
    carregarPontos();
  });
});

document.getElementById('btnPontoMaisProximo').addEventListener('click', encontrarPontoMaisProximo);

document.getElementById('btnToggleMapa').addEventListener('click', () => {
  const wrapper = document.getElementById('mapWrapper');
  const btn = document.getElementById('btnToggleMapa');
  const oculto = wrapper.classList.toggle('hidden');
  btn.textContent = oculto ? '🗺️ Mostrar mapa' : '🗺️ Ocultar mapa';
  if (!oculto && mapaLeaflet) {
    setTimeout(() => mapaLeaflet.invalidateSize(), 150);
  }
});

document.getElementById('btnGerarPDF').addEventListener('click', gerarPDFPontos);

window.addEventListener('DOMContentLoaded', async () => {
  inicializarMapa();
  await carregarRegioes();
  await carregarPontos();
});