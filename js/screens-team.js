// ---- SCREENS PART 3: Team Login, Restricted Lookup, Occurrence, Team Panel ----

function screenEquipeLogin() {
    return `${Header({ back: 'home', title: 'Acesso da Equipe' })}
    <main class="flex-grow flex items-center justify-center px-6 py-12">
        <div class="max-w-md w-full animate-fade-in">
            <div class="text-center mb-8">
                <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude — Prefeitura do Recife" class="h-16 w-auto mx-auto mb-4">
                <h2 class="text-headline-md text-primary mb-2">Área Restrita</h2>
                <p class="text-on-surface-variant">Acesso exclusivo para equipes autorizadas da Prefeitura do Recife.</p>
            </div>
            <form class="card card-elevated p-6 md:p-8 space-y-5" onsubmit="submitTeamLogin(event)">
                <div><label class="form-label">Usuário</label><input type="text" id="team-user" class="form-field" placeholder="Nome de usuário" required></div>
                <div><label class="form-label">Senha</label><input type="password" id="team-pass" class="form-field" placeholder="••••••••" required></div>
                <button type="submit" class="btn btn-primary btn-full"><span class="material-symbols-outlined">login</span>Entrar</button>
            </form>
            <div class="bg-tertiary-fixed/20 border border-tertiary-fixed rounded-xl p-4 flex items-start gap-3 mt-6 text-sm">
                <span class="material-symbols-outlined text-tertiary mt-0.5">info</span>
                <div><p class="text-on-surface">Para demonstração, use: <strong>agente</strong> / <strong>1234</strong></p><p class="text-on-surface-variant mt-1">Credencial para: gestao / 1234</p></div>
            </div>
        </div>
    </main>${Footer()}`;
}

function submitTeamLogin(e) {
    e.preventDefault();
    const user = document.getElementById('team-user')?.value;
    const pass = document.getElementById('team-pass')?.value;
    if ((user === 'agente' || user === 'gestao') && pass === '1234') {
        AppState.teamAuth = true;
        AppState.teamRole = user;
        showToast('Acesso autorizado!', 'success');
        navigate(user === 'gestao' ? 'gestao' : 'equipe/painel');
    } else {
        showToast('Credenciais inválidas', 'error');
    }
}

function screenConsultaRestrita() {
    if (!AppState.teamAuth) { navigate('equipe/login'); return ''; }
    const code = AppState.currentRoute.split('/')[2];
    const reg = AppState.registrations.find(r => r.code === code);
    
    if (!reg) {
        // Use mock data for demo
        const mockReg = {
            code: code || 'CMSR-2025-DEMO',
            child: { nome: 'Ana Clara Silva', dataNascimento: '2019-03-15', foto: null, saude: 'Alergia a amendoim', acessibilidade: '', caracteristicas: 'Camisa amarela, bermuda jeans', observacoes: '' },
            guardian: { nome: 'Maria da Silva', telPrincipal: '(81) 99999-0000', telAlternativo: '(81) 98888-0000', vinculo: 'Mãe' },
            event: { nome: 'Carnaval do Recife 2025' },
            status: 'active'
        };
        return renderConsultaRestrita(mockReg);
    }
    return renderConsultaRestrita(reg);
}

function renderConsultaRestrita(reg) {
    const age = calcAge(reg.child.dataNascimento);
    const photoEl = reg.child.foto ? `<img src="${reg.child.foto}" class="w-full h-full object-cover">` : `<div class="w-full h-full bg-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-5xl text-primary">person</span></div>`;
    
    return `${Header({ back: 'equipe/painel', title: 'Consulta Restrita', restricted: true })}
    <main class="flex-grow max-w-lg mx-auto w-full px-6 py-8 pb-safe">
        <div class="bg-secondary-container/30 border border-secondary/20 rounded-xl p-3 flex items-center justify-center gap-2 mb-6 animate-scale-in">
            <span class="material-symbols-outlined text-secondary material-filled">check_circle</span>
            <span class="font-bold text-on-secondary-container uppercase text-sm tracking-wide">Identificação Válida</span>
        </div>
        
        <div class="flex flex-col items-center mb-6 animate-fade-in">
            <div class="w-32 h-32 rounded-full border-4 border-white shadow-elevated overflow-hidden mb-4">${photoEl}</div>
            <h2 class="text-xl font-bold text-primary">${reg.child.nome}</h2>
            <p class="text-on-surface-variant">${age}</p>
            <div class="flex items-center gap-1 mt-2"><span class="material-symbols-outlined text-sm text-tertiary">event</span><span class="text-sm font-semibold">${reg.event.nome}</span></div>
        </div>
        
        <div class="card card-elevated p-5 mb-4">
            <h3 class="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">Contato de Emergência</h3>
            <div class="flex items-center gap-4 mb-4">
                <div class="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-primary">person</span></div>
                <div>
                    <p class="font-bold text-primary">${reg.guardian.nome}</p>
                    <p class="text-on-surface-variant text-sm">${reg.guardian.vinculo}</p>
                </div>
            </div>
            <div class="space-y-2 text-sm">
                <div class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-primary">call</span><strong>${reg.guardian.telPrincipal}</strong></div>
                ${reg.guardian.telAlternativo ? `<div class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-outline">call</span>${reg.guardian.telAlternativo}</div>` : ''}
            </div>
            <button onclick="showToast('Ligando para o responsável...','success')" class="btn btn-primary btn-full mt-4"><span class="material-symbols-outlined material-filled">call</span>Ligar para Responsável</button>
        </div>
        
        ${reg.child.saude ? `<div class="bg-tertiary-fixed/30 border-l-4 border-tertiary rounded-lg p-4 flex gap-3 mb-4">
            <span class="material-symbols-outlined text-tertiary">warning</span>
            <div><h4 class="text-xs font-bold text-tertiary uppercase mb-1">Informação de Saúde</h4><p class="font-semibold text-on-surface">${reg.child.saude}</p></div>
        </div>` : ''}
        
        ${reg.child.acessibilidade ? `<div class="bg-primary-fixed/30 border-l-4 border-primary rounded-lg p-4 flex gap-3 mb-4">
            <span class="material-symbols-outlined text-primary">accessible</span>
            <div><h4 class="text-xs font-bold text-primary uppercase mb-1">Acessibilidade</h4><p class="font-semibold text-on-surface">${reg.child.acessibilidade}</p></div>
        </div>` : ''}
        
        ${reg.child.caracteristicas ? `<div class="card p-4 mb-4"><h4 class="text-xs font-bold text-on-surface-variant uppercase mb-1">Características no Evento</h4><p class="text-sm">${reg.child.caracteristicas}</p></div>` : ''}
        
        <div class="grid grid-cols-2 gap-3 mt-6 mb-3">
            <button onclick="navigate('equipe/ocorrencia/${reg.code}')" class="btn btn-danger btn-sm btn-full"><span class="material-symbols-outlined text-sm">add_alert</span>Abrir Ocorrência</button>
            <button onclick="showToast('Criança registrada em ponto seguro','success')" class="btn btn-secondary btn-sm btn-full"><span class="material-symbols-outlined text-sm">shield</span>Ponto Seguro</button>
        </div>
        <button onclick="navigate('etiqueta/${reg.code}')" class="btn btn-outline-primary btn-sm btn-full"><span class="material-symbols-outlined text-sm">print</span>Reimprimir Etiqueta da Pulseira</button>
        
        <div class="text-center mt-8">
            <div class="flex items-center justify-center gap-2 text-outline mb-1"><span class="material-symbols-outlined text-sm material-filled">security</span><span class="text-xs font-bold uppercase">Acesso Restrito</span></div>
            <p class="text-xs text-on-surface-variant">Acesso autorizado apenas para fins de proteção. Todos os acessos são registrados.</p>
            <p class="text-xs text-outline mt-1">Código: ${reg.code}</p>
        </div>
    </main>${TeamBottomNav('equipe/scanner')}`;
}

function screenOcorrencia() {
    if (!AppState.teamAuth) { navigate('equipe/login'); return ''; }
    const code = AppState.currentRoute.split('/')[2] || '';
    return `${Header({ back: 'equipe/painel', title: 'Nova Ocorrência', restricted: true })}
    <main class="flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
        <div class="text-center mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Registrar Ocorrência</h2>
            <p class="text-on-surface-variant">Preencha os dados da ocorrência para registro e acompanhamento.</p>
        </div>
        <form class="space-y-5 animate-fade-in-up" onsubmit="submitOcorrencia(event)">
            <div class="card card-elevated border-t-4 border-error p-6 md:p-8 space-y-5">
                <div><label class="form-label">Tipo de ocorrência <span class="required">*</span></label>
                    <select class="form-field" id="oc-tipo" required>
                        <option value="">Selecione</option>
                        <option value="crianca_encontrada">Criança encontrada desacompanhada</option>
                        <option value="responsavel_procura">Responsável procura criança</option>
                    </select>
                </div>
                <div><label class="form-label">Código da identificação</label><input type="text" class="form-field" id="oc-codigo" value="${code}" placeholder="Ex: CMSR-2025-XXXX"></div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div><label class="form-label">Local da ocorrência <span class="required">*</span></label><input type="text" class="form-field" id="oc-local" placeholder="Ex: Próximo ao palco principal" required></div>
                    <div><label class="form-label">Ponto de apoio</label>
                        <select class="form-field" id="oc-ponto">
                            <option value="">Selecione</option>
                            <option>Ponto de Apoio Marco Zero</option>
                            <option>Base Sítio Trindade</option>
                            <option>Ponto de Apoio Boa Viagem</option>
                            <option>Central do Cidadão</option>
                        </select>
                    </div>
                </div>
                <div><label class="form-label">Observação</label><textarea class="form-field form-textarea" id="oc-obs" placeholder="Descreva brevemente a situação"></textarea></div>
            </div>
            <div class="flex flex-col sm:flex-row gap-4">
                <button type="submit" class="btn btn-danger btn-full flex-1"><span class="material-symbols-outlined">save</span>Salvar Ocorrência</button>
                <button type="button" onclick="navigate('equipe/painel')" class="btn btn-outline flex-1">Cancelar</button>
            </div>
        </form>
    </main>${TeamBottomNav('equipe/ocorrencias')}`;
}

function submitOcorrencia(e) {
    e.preventDefault();
    const oc = {
        id: Date.now(),
        tipo: document.getElementById('oc-tipo')?.value,
        codigo: document.getElementById('oc-codigo')?.value,
        local: document.getElementById('oc-local')?.value,
        ponto: document.getElementById('oc-ponto')?.value,
        observacao: document.getElementById('oc-obs')?.value,
        status: 'aberta',
        abertura: new Date().toISOString(),
        encerramento: null,
    };
    AppState.occurrences.push(oc);
    saveState();
    showToast('Ocorrência registrada com sucesso!', 'success');
    navigate('equipe/painel');
}

function screenEquipePainel() {
    if (!AppState.teamAuth) { navigate('equipe/login'); return ''; }
    const totalRegs = AppState.registrations.length + 1284;
    const ocAbertas = AppState.occurrences.filter(o => o.status === 'aberta').length + 3;
    const ocResolvidas = AppState.occurrences.filter(o => o.status === 'resolvida').length + 12;
    
    const mockOcorrencias = [
        { id: 1, tipo: 'crianca_encontrada', local: 'Palco principal — Marco Zero', status: 'aberta', abertura: '2025-02-28T14:30:00', prioridade: 'alta', desc: 'Menino, aprox. 5 anos, camisa azul' },
        { id: 2, tipo: 'responsavel_procura', local: 'Entrada Sul — Rua da Moeda', status: 'aberta', abertura: '2025-02-28T14:15:00', prioridade: 'alta', desc: 'Responsável procura menina de 7 anos' },
        { id: 3, tipo: 'crianca_encontrada', local: 'Área de alimentação', status: 'atendimento', abertura: '2025-02-28T13:50:00', prioridade: 'media', desc: 'Menina, aprox. 4 anos, vestido rosa' },
        ...AppState.occurrences.map(o => ({...o, prioridade: 'alta', desc: o.observacao || 'Registrada pelo agente' }))
    ];
    
    const prioridadeBadge = { alta: 'badge-alert', media: 'badge-open', baixa: 'badge-soon' };
    const statusLabel = { aberta: 'Aberta', atendimento: 'Em Atendimento', resolvida: 'Resolvida' };
    const statusColor = { aberta: 'bg-error', atendimento: 'bg-tertiary-fixed-dim', resolvida: 'bg-secondary' };
    
    return `${Header({ title: 'Painel Operacional', restricted: true })}
    <main class="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-6 py-8 pb-safe">
        <!-- Event Status -->
        <div class="card card-elevated border-t-4 border-primary p-6 mb-6 animate-fade-in">
            <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                <div>
                    <span class="badge badge-active mb-1">Operação Ativa</span>
                    <h2 class="text-xl font-bold text-primary">Carnaval do Recife 2025</h2>
                    <p class="text-sm text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-sm">location_on</span>Polo Marco Zero — Recife Antigo</p>
                </div>
                <div class="flex gap-3">
                    <div class="bg-surface-container text-center px-4 py-2 rounded-lg"><p class="text-[10px] font-bold text-outline uppercase">Cadastros</p><p class="text-2xl font-black text-primary">${totalRegs}</p></div>
                    <div class="bg-error-container text-center px-4 py-2 rounded-lg"><p class="text-[10px] font-bold text-on-error-container uppercase">Ocorrências</p><p class="text-2xl font-black text-error">${ocAbertas}</p></div>
                </div>
            </div>
            <div class="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4">
                <div class="flex items-center gap-2"><div class="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center"><span class="material-symbols-outlined text-sm text-on-secondary-container">child_care</span></div><div><p class="text-[10px] font-bold text-outline">Pulseiras</p><p class="text-sm font-bold">842</p></div></div>
                <div class="flex items-center gap-2"><div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-sm text-primary">groups</span></div><div><p class="text-[10px] font-bold text-outline">Agentes</p><p class="text-sm font-bold">42</p></div></div>
                <div class="flex items-center gap-2"><div class="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-sm text-tertiary">timer</span></div><div><p class="text-[10px] font-bold text-outline">Tempo Médio</p><p class="text-sm font-bold">8 min</p></div></div>
            </div>
        </div>
        
        <!-- Quick Actions -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <button onclick="navigate('equipe/scanner')" class="card card-elevated card-interactive flex flex-col items-center p-6 bg-primary text-white">
                <span class="material-symbols-outlined text-3xl mb-2">qr_code_scanner</span><span class="font-bold">Escanear QR Code</span><span class="text-xs opacity-70 mt-1">Identificar criança</span>
            </button>
            <button onclick="navigate('equipe/ocorrencia/')" class="card card-elevated card-interactive flex flex-col items-center p-6 border-2 border-error text-error">
                <span class="material-symbols-outlined text-3xl mb-2">add_alert</span><span class="font-bold">Nova Ocorrência</span><span class="text-xs text-on-surface-variant mt-1">Registrar incidente</span>
            </button>
            <button onclick="navigate('equipe/consulta/CMSR-2025-DEMO')" class="card card-elevated card-interactive flex flex-col items-center p-6 border-2 border-primary text-primary">
                <span class="material-symbols-outlined text-3xl mb-2">search</span><span class="font-bold">Consultar Cadastro</span><span class="text-xs text-on-surface-variant mt-1">Buscar por código</span>
            </button>
        </div>
        
        <!-- Occurrences -->
        <div class="card card-elevated overflow-hidden">
            <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 class="font-bold text-on-surface">Ocorrências Recentes</h3>
                <span class="text-xs font-bold text-outline">TEMPO REAL</span>
            </div>
            <div class="divide-y divide-slate-50">
                ${mockOcorrencias.slice(0, 6).map(oc => `<div class="p-4 hover:bg-slate-50 transition-fast flex items-start gap-4">
                    <div class="w-3 h-3 rounded-full ${statusColor[oc.status] || 'bg-error'} mt-1.5 flex-shrink-0 ${oc.status === 'aberta' ? 'animate-pulse-soft' : ''}"></div>
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between items-start mb-1">
                            <h4 class="font-bold text-sm text-on-surface">${oc.tipo === 'crianca_encontrada' ? 'Criança Desacompanhada' : 'Responsável Procura Criança'}</h4>
                            <span class="badge ${prioridadeBadge[oc.prioridade] || 'badge-alert'} text-[9px]">${oc.prioridade}</span>
                        </div>
                        <p class="text-xs text-on-surface-variant mb-1">${oc.desc}</p>
                        <p class="text-xs text-outline flex items-center gap-1"><span class="material-symbols-outlined text-xs">location_on</span>${oc.local}</p>
                    </div>
                    <span class="text-xs text-outline whitespace-nowrap">${oc.abertura ? new Date(oc.abertura).toLocaleTimeString('pt-BR', {hour:'2-digit',minute:'2-digit'}) : ''}</span>
                </div>`).join('')}
            </div>
        </div>
    </main>
    <button onclick="navigate('equipe/ocorrencia/')" class="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-elevated flex items-center justify-center active:scale-90 transition-fast z-40 md:hidden no-print"><span class="material-symbols-outlined text-2xl">add</span></button>
    ${TeamBottomNav('equipe/painel')}`;
}

function screenEquipeScanner() {
    if (!AppState.teamAuth) { navigate('equipe/login'); return ''; }
    return `${Header({ back: 'equipe/painel', title: 'Scanner QR Code', restricted: true })}
    <main class="flex-grow flex flex-col items-center justify-center px-6 py-12">
        <div class="max-w-md w-full text-center">
            <div class="w-64 h-64 bg-surface-container border-2 border-dashed border-outline rounded-2xl flex flex-col items-center justify-center mx-auto mb-8">
                <span class="material-symbols-outlined text-6xl text-outline mb-4">qr_code_scanner</span>
                <p class="text-on-surface-variant text-sm">Aponte a câmera para o QR Code da pulseira ou carteirinha</p>
            </div>
            <div class="card card-elevated p-5 mb-4">
                <label class="form-label text-center">Ou digite o código manualmente</label>
                <div class="flex gap-2 mt-2">
                    <input type="text" id="manual-code" class="form-field flex-1" placeholder="CMSR-2025-XXXX">
                    <button onclick="manualLookup()" class="btn btn-primary btn-sm"><span class="material-symbols-outlined">search</span></button>
                </div>
            </div>
            <button onclick="navigate('equipe/consulta/CMSR-2025-DEMO')" class="btn btn-outline-primary btn-full"><span class="material-symbols-outlined">visibility</span>Demonstração: Consultar Cadastro</button>
        </div>
    </main>${TeamBottomNav('equipe/scanner')}`;
}

function manualLookup() {
    const code = document.getElementById('manual-code')?.value?.trim();
    if (code) navigate('equipe/consulta/' + code);
    else showToast('Digite um código válido', 'error');
}
