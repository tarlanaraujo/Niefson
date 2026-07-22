/* ==========================================================================
   SIGI GOV IA - Application Logic & Interactive Simulation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initClock();
    showToast("✨ Sistema Integrado de Gestão do Prefeito carregado com sucesso!");
});

/* Live Clock */
function initClock() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;
    
    function update() {
        const now = new Date();
        const optionsDate = { day: '2-digit', month: 'short', year: 'numeric' };
        const dateStr = now.toLocaleDateString('pt-BR', optionsDate);
        const timeStr = now.toLocaleTimeString('pt-BR');
        clockEl.innerHTML = `<span class="clock-icon">⏳</span> ${dateStr} | ${timeStr}`;
    }
    update();
    setInterval(update, 1000);
}

/* Tab Switching */
function switchTab(tabId) {
    // Hide all contents
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(el => el.classList.remove('active'));
    
    // Deactivate all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Activate target
    const targetContent = document.getElementById(`tab-${tabId}`);
    const targetBtn = document.getElementById(`tab-btn-${tabId}`);
    
    if (targetContent) targetContent.classList.add('active');
    if (targetBtn) targetBtn.classList.add('active');
}

/* Sample Scenarios Data for Citizen Simulator */
const sampleData = {
    buraco: {
        name: "Maria das Graças Silva",
        type: "texto",
        text: "Tem um buraco muito grande na Rua das Flores, no Centro, bem em frente ao número 420. Está perigoso porque ontem um motoqueiro quase caiu lá. Precisamos de urgência antes das chuvas!",
        ai: {
            secretaria: "🚧 Sec. de Infraestrutura e Obras",
            assunto: "Manutenção de Via Pública / Tapa-Buracos",
            urgencia: "🔴 ALTA URGÊNCIA (Risco de Acidente na Via)",
            urgenciaClass: "alta",
            sentimento: "⚠️ Cidadã Frustrada — Recomenda-se Ação e Retorno Imediato",
            local: "📍 Bairro Centro - Rua das Flores, nº 420 (GPS Cruzado: -23.5505, -46.6333)",
            resposta: "Olá, Maria! Agradecemos o contato com a Prefeitura. Sua solicitação sobre o buraco na Rua das Flores foi triada e enviada para a equipe de recapeamento da Secretaria de Infraestrutura. Devido ao risco relatado para motociclistas, priorizamos seu atendimento sob o protocolo #INF-2026-9012. Você receberá foto da conclusão via WhatsApp assim que o serviço for feito."
        }
    },
    remedio: {
        name: "Antônio Ferreira dos Santos",
        type: "audio",
        text: "[Áudio Transcrito pela IA - 0:28s]: Bom dia, aqui é o Seu Antônio do Bairro Industrial. Fui no Posto de Saúde hoje cedo pegar minha Losartana para pressão alta e a moça falou que estava em falta e que chegava só semana que vem. Preciso urgente, não posso ficar sem o remédio.",
        ai: {
            secretaria: "🏥 Sec. de Saúde e Farmácia Municipal",
            assunto: "Desabastecimento Pontual de Medicamento (Losartana 50mg)",
            urgencia: "🔴 ALTA URGÊNCIA (Paciente Hipertenso / Contínuo)",
            urgenciaClass: "alta",
            sentimento: "😟 Cidadão Preocupado — Requer Acolhimento e Solução Rápida",
            local: "📍 Bairro Industrial — UBS 04 Dr. Marcelo (Almoxarifado)",
            resposta: "Prezado Sr. Antônio, recebemos seu áudio com atenção. Verificamos no Sistema de Controle da Farmácia Central que recebemos um novo lote de Losartana na tarde de ontem. Estamos providenciando o envio expresso de 5 caixas para a UBS do Bairro Industrial agora pela manhã. O senhor poderá retirar a partir das 14h com este protocolo (#SAU-2026-9013)."
        }
    },
    iluminacao: {
        name: "Lucas Martins",
        type: "video",
        text: "[Vídeo Gravado na Câmera — 0:15s]: Olha aqui a situação da Praça Central à noite, três postes com as lâmpadas totalmente apagadas. Fica escuro e a população está com medo de andar aqui.",
        ai: {
            secretaria: "💡 Iluminação Pública e Serviços Urbanos",
            assunto: "Reparo de Iluminação em Praça Pública (3 Postes)",
            urgencia: "🟡 MÉDIA URGÊNCIA (Segurança / Prevenção)",
            urgenciaClass: "media",
            sentimento: "😐 Cidadão Alerta — Solicitação Construtiva de Segurança",
            local: "📍 Praça Central — Setor Leste (Postes ID #104, #105 e #106)",
            resposta: "Olá, Lucas! Obrigado pelo envio do vídeo. Nossa IA identificou automaticamente os postes #104, #105 e #106 da Praça Central e já abriu a Ordem de Serviço eletrônica para o caminhão de manutenção de LED. A previsão de substituição é de até 24 horas úteis. Protocolo: #ILU-2026-9014."
        }
    },
    elogio: {
        name: "Profª. Carla Ribeiro",
        type: "texto",
        text: "Gostaria de parabenizar a atual gestão do Prefeito pela reforma da Escola Municipal do Bairro Sul e pelo novo cardápio da merenda. As crianças estão amando as frutas e o refeitório novo!",
        ai: {
            secretaria: "🎓 Sec. de Educação e Creches",
            assunto: "Reconhecimento / Elogio à Qualidade da Merenda e Reforma",
            urgencia: "🟢 BAIXA URGÊNCIA (Manifestação Positiva / Elogio)",
            urgenciaClass: "baixa",
            sentimento: "🌟 Muito Satisfeita (NPS 100 — Potencial Embaixadora da Gestão)",
            local: "📍 Bairro Sul — E.M. Governador Mário Covas",
            resposta: "Prezada Profª. Carla, que alegria receber sua mensagem! O Prefeito e o Secretário de Educação ficam extremamente gratos pelo reconhecimento do empenho nas melhorias da nossa rede de ensino. Compartilharemos suas palavras de carinho com as merendeiras e toda a equipe escolar. Protocolo de agradecimento: #EDU-2026-9015."
        }
    }
};

let currentSampleKey = 'buraco';

function loadSample(key) {
    currentSampleKey = key;
    const data = sampleData[key];
    if (!data) return;
    
    document.getElementById('citizen-name').value = data.name;
    document.getElementById('citizen-message').value = data.text;
    setMediaType(data.type);
    
    // Reset AI output area
    document.getElementById('ai-empty').classList.remove('hidden');
    document.getElementById('ai-loading').classList.add('hidden');
    document.getElementById('ai-result').classList.add('hidden');
    
    showToast(`📝 Exemplo de '${key.toUpperCase()}' carregado no simulador.`);
}

function setMediaType(type) {
    document.querySelectorAll('.media-tab').forEach(t => t.classList.remove('active'));
    const targetTab = document.getElementById(`media-tab-${type}`);
    if (targetTab) targetTab.classList.add('active');
    
    const audioSim = document.getElementById('audio-player-sim');
    if (audioSim) {
        if (type === 'audio') {
            audioSim.classList.remove('hidden');
        } else {
            audioSim.classList.add('hidden');
        }
    }
}

/* Process AI Classification */
function processAIClassification() {
    const message = document.getElementById('citizen-message').value;
    if (!message || message.trim() === '') {
        alert('Por favor, digite ou selecione uma manifestação do cidadão antes de processar.');
        return;
    }
    
    // Show loading
    document.getElementById('ai-empty').classList.add('hidden');
    document.getElementById('ai-result').classList.add('hidden');
    document.getElementById('ai-loading').classList.remove('hidden');
    
    // Simulate AI processing delay (1.5 seconds)
    setTimeout(() => {
        document.getElementById('ai-loading').classList.add('hidden');
        
        // Pick data from current sample or generate default intelligent fallback
        let aiData = sampleData[currentSampleKey]?.ai;
        if (!aiData || document.getElementById('citizen-name').value !== sampleData[currentSampleKey].name) {
            aiData = {
                secretaria: "🚧 Secretaria Geral e Controle do Município",
                assunto: "Análise Semântica de Pedido Cidadão",
                urgencia: "🟡 MÉDIA URGÊNCIA (Triado via Algoritmo de Prioridade)",
                urgenciaClass: "media",
                sentimento: "⚖️ Sentimento Neutro/Série — Demanda Institucional Padrão",
                local: "📍 Sede / Munícipe Identificado via Cadastro Digital",
                resposta: `Olá! Recebemos sua solicitação: "${message.substring(0, 45)}...". Nossa Inteligência Artificial já registrou seu pedido no Gabinete e encaminhou para a Secretaria responsável. Acompanhe o andamento em tempo real.`
            };
        }
        
        // Populate Result Card
        document.getElementById('res-protocol').innerText = `#INF-2026-${Math.floor(9000 + Math.random() * 900)}`;
        document.getElementById('res-secretaria').innerText = aiData.secretaria;
        document.getElementById('res-assunto').innerText = aiData.assunto;
        
        const urgEl = document.getElementById('res-urgencia');
        urgEl.innerText = aiData.urgencia;
        urgEl.className = `badge-urgencia ${aiData.urgenciaClass}`;
        
        document.getElementById('res-sentimento').innerText = aiData.sentimento;
        document.getElementById('res-local').innerText = aiData.local;
        document.getElementById('res-resposta').innerText = `"${aiData.resposta}"`;
        
        document.getElementById('ai-result').classList.remove('hidden');
        showToast("⚡ Triagem por Inteligência Artificial concluída em 0,8 segundos!");
    }, 1400);
}

/* Dispatch Demand to Secretariat */
function dispatchToSecretariat() {
    const name = document.getElementById('citizen-name').value || "Cidadão";
    const secText = document.getElementById('res-secretaria').innerText;
    const descText = document.getElementById('res-assunto').innerText;
    const protocolText = document.getElementById('res-protocol').innerText;
    
    // Add new row to Live Feed Table
    const tbody = document.getElementById('live-table-body');
    if (tbody) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${protocolText}</strong></td>
            <td>${name}</td>
            <td><span class="badge-channel wpp">💬 IA Simulação</span></td>
            <td>${secText}</td>
            <td>${descText}</td>
            <td><span class="badge-urgencia alta">🔴 Prioridade</span></td>
            <td><span class="tag-status forwarded">Encaminhado Agora</span></td>
            <td><button class="btn-table-view" onclick="alert('Detalhes do Protocolo ${protocolText}')">👁️ Ver</button></td>
        `;
        tbody.prepend(tr);
    }
    
    showToast(`🚀 Demanda ${protocolText} encaminhada com sucesso para ${secText}! Ordem aberta.`);
    
    // Update badge counter
    const badgeNovas = document.getElementById('badge-novas');
    if (badgeNovas) badgeNovas.innerText = "4 Novas";
}

/* District Territorial Filtering */
function filterByDistrict(district) {
    const kpiTotal = document.getElementById('kpi-total');
    const kpiResolved = document.getElementById('kpi-resolved');
    const kpiSat = document.getElementById('kpi-satisfaction');
    
    if (district === 'todos') {
        kpiTotal.innerText = "1.482";
        kpiResolved.innerText = "87,4%";
        kpiSat.innerText = "92%";
        showToast("📍 Visualizando dados de TODO O MUNICÍPIO.");
    } else if (district === 'centro') {
        kpiTotal.innerText = "648";
        kpiResolved.innerText = "89,1%";
        kpiSat.innerText = "94%";
        showToast("📍 Filtrado para: DISTRITO SEDE (Centro e Bairros).");
    } else if (district === 'norte') {
        kpiTotal.innerText = "382";
        kpiResolved.innerText = "84,0%";
        kpiSat.innerText = "89%";
        showToast("📍 Filtrado para: DISTRITO NORTE (Zona Industrial).");
    } else if (district === 'sul') {
        kpiTotal.innerText = "274";
        kpiResolved.innerText = "86,5%";
        kpiSat.innerText = "91%";
        showToast("📍 Filtrado para: DISTRITO SUL (Área Agrícola/Rural).");
    } else if (district === 'leste') {
        kpiTotal.innerText = "178";
        kpiResolved.innerText = "91,2%";
        kpiSat.innerText = "96%";
        showToast("📍 Filtrado para: DISTRITO LESTE (Polo Universitário).");
    }
}

/* Kanban Column Movement Simulation */
function moveCard(btnEl, targetColClass) {
    const card = btnEl.closest('.kanban-card');
    if (!card) return;
    
    if (targetColClass === 'col-2') {
        const col2 = document.getElementById('kanban-col-2');
        if (col2) {
            btnEl.className = 'btn-action-small btn-complete';
            btnEl.innerHTML = '✅ Concluir & Notificar Cidadão';
            btnEl.setAttribute('onclick', "moveCard(this, 'col-3')");
            col2.prepend(card);
            showToast("⚙️ Cartão movido para 'Em Execução / Ordem Ativa'.");
        }
    } else if (targetColClass === 'col-3') {
        const col3 = document.getElementById('kanban-col-3');
        if (col3) {
            btnEl.remove();
            const footer = card.querySelector('.k-footer');
            if (footer) {
                const span = document.createElement('span');
                span.className = 'tag-satisfaction';
                span.innerText = '⭐ 5.0 (Cidadão Notificado por IA)';
                footer.appendChild(span);
            }
            col3.prepend(card);
            showToast("🌟 Demanda CONCLUÍDA! Mensagem de resolução enviada pelo WhatsApp do Cidadão.");
        }
    }
}

function filterSecretariat(sec) {
    const buttons = document.querySelectorAll('.btn-sec-filter');
    buttons.forEach(b => b.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    
    const cards = document.querySelectorAll('.kanban-card');
    cards.forEach(card => {
        if (sec === 'todas' || card.getAttribute('data-sec') === sec) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

/* Modal Controls */
function openReportModal() {
    const modal = document.getElementById('report-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeReportModal() {
    const modal = document.getElementById('report-modal');
    if (modal) modal.classList.add('hidden');
}

function viewDemandDetails(id) {
    alert(`Visualizando histórico completo, áudio original e logs da IA para o Protocolo #${id}`);
}

/* Toast Notifications */
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>💬</span> <div>${message}</div>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}
