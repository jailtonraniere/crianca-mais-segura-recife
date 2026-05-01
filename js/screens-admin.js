// ---- SCREENS PART 4: Management Panel, Event Admin, Totem Mode, Not Found ----

function screenGestao() {
    if (!AppState.teamAuth) { navigate('equipe/login'); return ''; }
    const totalCadastros = AppState.registrations.length + 1284;
    return `${Header({ title: 'Painel Gerencial', restricted: true })}
    <main class="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-6 py-8 pb-safe bg-mesh">
        <div class="flex items-center justify-between mb-6">
            <div><h2 class="text-headline-md text-primary">Painel Gerencial</h2><p class="text-sm text-on-surface-variant">Visão geral dos indicadores do programa</p></div>
            <button onclick="showToast('Relatório exportado com sucesso!','success')" class="btn btn-outline btn-sm hidden md:flex"><span class="material-symbols-outlined text-sm">download</span>Exportar Relatório</button>
        </div>
        
        <!-- KPIs -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            ${[
                { icon: 'child_care', label: 'Crianças Cadastradas', value: totalCadastros, color: 'bg-primary-fixed text-primary' },
                { icon: 'badge', label: 'Carteirinhas Emitidas', value: totalCadastros - 87, color: 'bg-secondary-container text-secondary' },
                { icon: 'label', label: 'Etiquetas Impressas', value: '842', color: 'bg-tertiary-fixed text-tertiary' },
                { icon: 'print', label: 'Impressões Totem', value: '456', color: 'bg-surface-variant text-on-surface-variant' },
                { icon: 'warning', label: 'Ocorrências', value: AppState.occurrences.filter(o=>o.status==='aberta').length + 3, color: 'bg-error-container text-error' },
            ].map(k => `<div class="card card-elevated p-4">
                <div class="flex items-center gap-2 mb-2"><div class="w-8 h-8 rounded-lg ${k.color} flex items-center justify-center"><span class="material-symbols-outlined text-sm">${k.icon}</span></div><span class="text-xs font-bold text-outline uppercase">${k.label}</span></div>
                <p class="text-2xl font-black text-on-surface">${k.value}</p>
            </div>`).join('')}
        </div>
        
        <!-- Charts Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <!-- By Channel -->
            <div class="card card-elevated p-6">
                <h3 class="font-bold text-on-surface mb-4">Cadastros por Canal</h3>
                <div class="space-y-3">
                    ${[
                        { label: 'Conecta Recife (App)', value: 68, color: 'bg-primary' },
                        { label: 'Totem', value: 22, color: 'bg-secondary' },
                        { label: 'Atendimento Presencial', value: 10, color: 'bg-tertiary-fixed-dim' },
                    ].map(c => `<div>
                        <div class="flex justify-between text-sm mb-1"><span class="text-on-surface-variant">${c.label}</span><strong>${c.value}%</strong></div>
                        <div class="w-full bg-surface-container-high h-3 rounded-full overflow-hidden"><div class="${c.color} h-full rounded-full" style="width:${c.value}%"></div></div>
                    </div>`).join('')}
                </div>
            </div>
            <!-- By Status -->
            <div class="card card-elevated p-6">
                <h3 class="font-bold text-on-surface mb-4">Ocorrências por Status</h3>
                <div class="space-y-3">
                    ${[
                        { label: 'Abertas', value: 3, total: 15, color: 'bg-error' },
                        { label: 'Em Atendimento', value: 2, total: 15, color: 'bg-tertiary-fixed-dim' },
                        { label: 'Resolvidas', value: 10, total: 15, color: 'bg-secondary' },
                    ].map(c => `<div class="flex items-center gap-3">
                        <div class="w-3 h-3 rounded-full ${c.color}"></div>
                        <span class="text-sm text-on-surface-variant flex-1">${c.label}</span>
                        <strong class="text-sm">${c.value}</strong>
                    </div>`).join('')}
                </div>
                <div class="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <span class="material-symbols-outlined text-sm text-secondary">timer</span>
                    <span class="text-sm text-on-surface-variant">Tempo médio de reencontro: <strong class="text-secondary">8 minutos</strong></span>
                </div>
            </div>
        </div>
        
        <!-- Hourly Chart (simulated) -->
        <div class="card card-elevated p-6 mb-6">
            <h3 class="font-bold text-on-surface mb-4">Cadastros por Horário</h3>
            <div class="flex items-end gap-1 h-32">
                ${[10,25,40,55,80,95,100,90,75,60,45,30,20,15,35,50,70,85,65,40,25,15,8,5].map((v,i) => `<div class="flex-1 rounded-t ${i >= 14 && i <= 18 ? 'bg-primary' : 'bg-primary-fixed'} transition-all hover:bg-primary cursor-pointer" style="height:${v}%" title="${i}h: ${Math.round(v*14)} cadastros"></div>`).join('')}
            </div>
            <div class="flex justify-between text-[10px] text-outline mt-1"><span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>23h</span></div>
        </div>
        
        <!-- Events Ranking -->
        <div class="card card-elevated p-6 mb-6">
            <h3 class="font-bold text-on-surface mb-4">Eventos com Maior Demanda</h3>
            <div class="space-y-3">
                ${EVENTS.map((ev, i) => `<div class="flex items-center gap-4 p-3 rounded-lg ${i === 0 ? 'bg-primary-fixed/30' : 'bg-surface-container-low'}">
                    <span class="text-lg font-black text-primary w-6">${i+1}º</span>
                    <span class="material-symbols-outlined text-primary">${ev.icon}</span>
                    <div class="flex-1"><p class="font-semibold text-sm">${ev.nome}</p><p class="text-xs text-on-surface-variant">${ev.local}</p></div>
                    <span class="font-bold text-primary">${[1284, 456, 312, 89][i]}</span>
                </div>`).join('')}
            </div>
        </div>
        
        <!-- Admin Links -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div onclick="navigate('gestao/eventos')" class="card card-elevated card-interactive flex items-center gap-4 p-5">
                <div class="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-primary">event_note</span></div>
                <div><h4 class="font-bold">Gerenciar Eventos</h4><p class="text-sm text-on-surface-variant">Criar e editar eventos</p></div>
            </div>
            <div onclick="navigate('equipe/painel')" class="card card-elevated card-interactive flex items-center gap-4 p-5">
                <div class="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-secondary">dashboard</span></div>
                <div><h4 class="font-bold">Painel Operacional</h4><p class="text-sm text-on-surface-variant">Acompanhar ocorrências</p></div>
            </div>
        </div>
    </main>${Footer()}`;
}

function screenGestaoEventos() {
    if (!AppState.teamAuth) { navigate('equipe/login'); return ''; }
    return `${Header({ back: 'gestao', title: 'Gerenciar Eventos', restricted: true })}
    <main class="flex-grow max-w-5xl mx-auto w-full px-6 py-8 pb-safe">
        <div class="flex items-center justify-between mb-6">
            <h2 class="text-headline-md text-primary">Eventos Cadastrados</h2>
            <button onclick="showToast('Formulário de novo evento em desenvolvimento','success')" class="btn btn-primary btn-sm"><span class="material-symbols-outlined text-sm">add</span>Novo Evento</button>
        </div>
        <div class="space-y-4">
            ${EVENTS.map(ev => `<div class="card card-elevated p-5 flex flex-col md:flex-row gap-4 md:items-center">
                <div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0"><img src="${ev.img}" class="w-full h-full object-cover"></div>
                <div class="flex-1">
                    <h3 class="font-bold text-on-surface">${ev.nome}</h3>
                    <p class="text-sm text-on-surface-variant">${ev.periodo} • ${ev.local}</p>
                </div>
                <span class="badge ${STATUS_BADGE[ev.status]}">${STATUS_LABELS[ev.status]}</span>
                <div class="flex gap-2">
                    <button class="btn btn-outline btn-sm" onclick="showToast('Edição do evento em desenvolvimento','success')"><span class="material-symbols-outlined text-sm">edit</span>Editar</button>
                </div>
            </div>`).join('')}
        </div>
        <div class="card card-elevated mt-8 p-6">
            <h3 class="font-bold text-on-surface mb-4 flex items-center gap-2"><span class="material-symbols-outlined text-primary">add_circle</span>Cadastrar Novo Evento</h3>
            <form class="space-y-4" onsubmit="event.preventDefault();showToast('Evento cadastrado com sucesso!','success')">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><label class="form-label">Nome do evento <span class="required">*</span></label><input type="text" class="form-field" placeholder="Nome do evento" required></div>
                    <div><label class="form-label">Local/Polo principal <span class="required">*</span></label><input type="text" class="form-field" placeholder="Local do evento"></div>
                </div>
                <div><label class="form-label">Descrição</label><textarea class="form-field form-textarea" placeholder="Descrição do evento"></textarea></div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div><label class="form-label">Data início</label><input type="date" class="form-field"></div>
                    <div><label class="form-label">Data término</label><input type="date" class="form-field"></div>
                    <div><label class="form-label">Status</label><select class="form-field"><option>Pré-cadastro aberto</option><option>Em breve</option><option>Ativo</option><option>Encerrado</option></select></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label class="custom-checkbox"><input type="checkbox" checked><span class="text-sm">Permitir carteirinha digital</span></label>
                    <label class="custom-checkbox"><input type="checkbox" checked><span class="text-sm">Permitir pulseira</span></label>
                    <div><label class="form-label">Validade do QR</label><select class="form-field"><option>Período do evento</option><option>24 horas</option><option>48 horas</option></select></div>
                </div>
                <button type="submit" class="btn btn-primary"><span class="material-symbols-outlined">save</span>Salvar Evento</button>
            </form>
        </div>
    </main>${Footer()}`;
}

function screenTotem() {
    return `
    <main class="totem-mode min-h-screen bg-gradient-to-b from-primary to-primary-container flex flex-col items-center justify-center p-8 text-white text-center">
        <div class="mb-8 animate-fade-in">
            <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude" class="h-20 md:h-24 w-auto mx-auto mb-6 brightness-0 invert">
            <h1 class="text-4xl md:text-5xl font-black mb-2">Criança Mais Segura</h1>
            <p class="text-xl opacity-80">Imprima sua carteirinha ou etiqueta da pulseira</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl w-full animate-fade-in-up">
            <button onclick="navigate('totem/ler-qrcode')" class="bg-white text-primary p-8 rounded-3xl shadow-elevated flex flex-col items-center gap-4 hover:scale-[1.02] active:scale-95 transition-fast">
                <span class="material-symbols-outlined text-5xl">qr_code_scanner</span>
                <span class="text-xl font-bold">Ler QR Code</span>
            </button>
            <button onclick="navigate('totem/digitar-codigo')" class="bg-white text-primary p-8 rounded-3xl shadow-elevated flex flex-col items-center gap-4 hover:scale-[1.02] active:scale-95 transition-fast">
                <span class="material-symbols-outlined text-5xl">pin</span>
                <span class="text-xl font-bold">Digitar Código</span>
            </button>
            <button onclick="navigate('eventos')" class="bg-white/15 text-white border-2 border-white/30 p-8 rounded-3xl flex flex-col items-center gap-4 hover:bg-white/25 active:scale-95 transition-fast">
                <span class="material-symbols-outlined text-5xl">person_add</span>
                <span class="text-xl font-bold">Cadastrar Criança</span>
            </button>
            <button onclick="showToast('Um agente será chamado para ajudá-lo','success')" class="bg-white/15 text-white border-2 border-white/30 p-8 rounded-3xl flex flex-col items-center gap-4 hover:bg-white/25 active:scale-95 transition-fast">
                <span class="material-symbols-outlined text-5xl">help</span>
                <span class="text-xl font-bold">Preciso de Ajuda</span>
            </button>
        </div>
        <button onclick="navigate('home')" class="mt-8 text-white/60 text-sm hover:text-white transition-fast flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">arrow_back</span>Sair do Modo Totem
        </button>
    </main>`;
}

function totemLerQrCode() {
    return `
    <main class="totem-mode min-h-screen bg-surface flex flex-col items-center justify-center p-8 text-center relative">
        <button onclick="navigate('totem')" class="absolute top-8 left-8 btn btn-outline"><span class="material-symbols-outlined">arrow_back</span>Voltar</button>
        
        <h2 class="text-headline-lg text-primary mb-2">Ler QR Code</h2>
        <p class="text-on-surface-variant text-lg mb-8 max-w-lg">Aponte o QR Code da carteirinha digital para o leitor ou câmera do totem.</p>
        
        <div class="relative w-72 h-72 border-4 border-dashed border-primary rounded-3xl flex flex-col items-center justify-center bg-primary-fixed/10 mb-8 animate-pulse-slow">
            <span class="material-symbols-outlined text-6xl text-primary mb-4">qr_code_scanner</span>
            <button onclick="totemSimulateQRRead()" class="btn btn-primary">Simular Leitura</button>
        </div>
        
        <button onclick="navigate('totem/digitar-codigo')" class="btn btn-ghost btn-lg"><span class="material-symbols-outlined">pin</span>Digitar código em vez disso</button>
    </main>`;
}

window.totemSimulateQRRead = function() {
    showToast('Lendo...', 'success');
    setTimeout(() => {
        const reg = AppState.registrations[AppState.registrations.length - 1] || AppState.currentRegistration;
        if (reg) navigate('totem/identificacao/' + reg.code);
        else showToast('Não foi possível ler este QR Code. Tente novamente.', 'error');
    }, 1500);
}

function totemDigitarCodigo() {
    return `
    <main class="totem-mode min-h-screen bg-surface flex flex-col items-center justify-center p-8 text-center relative">
        <button onclick="navigate('totem')" class="absolute top-8 left-8 btn btn-outline"><span class="material-symbols-outlined">arrow_back</span>Voltar</button>
        
        <h2 class="text-headline-lg text-primary mb-2">Digite o código de impressão</h2>
        <p class="text-on-surface-variant text-lg mb-8 max-w-lg">Informe o código exibido na sua carteirinha digital.</p>
        
        <div class="w-full max-w-md bg-white p-8 rounded-3xl shadow-elevated border border-slate-100 mb-8">
            <input type="text" id="totem-code-input" class="w-full text-center text-4xl font-black tracking-widest uppercase p-4 border-b-4 border-primary bg-slate-50 rounded-t-xl mb-4 focus:outline-none" placeholder="CMSR-8F42" autocomplete="off">
            <button onclick="totemBuscaCodigo()" class="btn btn-primary btn-full btn-lg mt-4"><span class="material-symbols-outlined">search</span>Buscar identificação</button>
        </div>
        
        <button onclick="navigate('totem/ler-qrcode')" class="btn btn-ghost btn-lg"><span class="material-symbols-outlined">qr_code_scanner</span>Ler QR Code em vez disso</button>
    </main>`;
}

window.totemBuscaCodigo = function() {
    const input = document.getElementById('totem-code-input').value.trim().toUpperCase();
    if (!input) return showToast('Digite um código válido', 'error');
    
    // Busca pelo codigoImpressao ou pelo code principal
    const reg = AppState.registrations.find(r => r.codigoImpressao === input || r.code === input || input.includes(r.codigoImpressao));
    
    if (reg) {
        navigate('totem/identificacao/' + reg.code);
    } else {
        showToast('Código não encontrado. Confira se digitou corretamente.', 'error');
    }
}

function totemIdentificacaoEncontrada() {
    const code = AppState.currentRoute.split('/')[2];
    const reg = AppState.registrations.find(r => r.code === code);
    if (!reg) return screenNotFound();

    // PRIVACIDADE: Mostrar apenas o primeiro nome
    const primeiroNome = reg.child.nome.split(' ')[0];

    const isExpired = reg.status === 'expirada';
    const isCanceled = reg.status === 'cancelada';
    const canPrint = !isExpired && !isCanceled;

    let alertHtml = '';
    if (isExpired) alertHtml = `<div class="bg-error-container text-error p-4 rounded-xl mb-6 font-bold flex gap-2"><span class="material-symbols-outlined">warning</span>Esta identificação está expirada e não pode ser impressa. Procure uma equipe da Prefeitura.</div>`;
    else if (isCanceled) alertHtml = `<div class="bg-error-container text-error p-4 rounded-xl mb-6 font-bold flex gap-2"><span class="material-symbols-outlined">cancel</span>Identificação cancelada. Procure uma equipe.</div>`;
    else alertHtml = `<div class="bg-primary-fixed/20 text-primary p-4 rounded-xl mb-6 font-bold flex gap-2 items-center"><span class="material-symbols-outlined">info</span>Confira se esta é a identificação correta antes de imprimir.</div>`;

    return `
    <main class="totem-mode min-h-screen bg-surface flex flex-col items-center justify-center p-8 text-center relative">
        <button onclick="navigate('totem')" class="absolute top-8 left-8 btn btn-outline"><span class="material-symbols-outlined">arrow_back</span>Cancelar</button>
        
        <h2 class="text-headline-lg text-primary mb-2">Identificação Encontrada</h2>
        
        <div class="w-full max-w-lg bg-white p-8 rounded-3xl shadow-elevated border border-slate-100 mb-8 mt-6">
            ${alertHtml}
            
            <div class="space-y-4 text-left">
                <div class="flex justify-between items-end border-b border-slate-100 pb-3">
                    <span class="text-on-surface-variant font-bold uppercase text-sm">Criança</span>
                    <span class="text-2xl font-black text-on-surface">${primeiroNome}***</span>
                </div>
                <div class="flex justify-between items-end border-b border-slate-100 pb-3">
                    <span class="text-on-surface-variant font-bold uppercase text-sm">Evento</span>
                    <span class="text-lg font-bold text-on-surface">${reg.event.nome}</span>
                </div>
                <div class="flex justify-between items-end border-b border-slate-100 pb-3">
                    <span class="text-on-surface-variant font-bold uppercase text-sm">Status</span>
                    <span class="badge ${canPrint ? 'badge-active' : 'bg-error text-white'}">${reg.status.toUpperCase()}</span>
                </div>
                <div class="flex justify-between items-end">
                    <span class="text-on-surface-variant font-bold uppercase text-sm">Código</span>
                    <span class="text-lg font-bold text-on-surface tracking-widest">${reg.codigoImpressao || reg.code}</span>
                </div>
            </div>
        </div>
        
        ${canPrint ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg w-full">
            <button onclick="navigate('totem/imprimir-carteirinha/${code}')" class="btn btn-primary btn-lg btn-full flex-col h-auto py-4"><span class="material-symbols-outlined text-3xl mb-1">badge</span>Imprimir<br>Carteirinha</button>
            <button onclick="navigate('totem/imprimir-etiqueta/${code}')" class="btn btn-secondary btn-lg btn-full flex-col h-auto py-4"><span class="material-symbols-outlined text-3xl mb-1">label</span>Imprimir<br>Etiqueta da Pulseira</button>
        </div>
        ` : ''}
    </main>`;
}

function totemImprimirCarteirinha() {
    const code = AppState.currentRoute.split('/')[2];
    const reg = AppState.registrations.find(r => r.code === code);
    if (!reg) return screenNotFound();
    
    // Configura a visualização exata da carteirinha
    AppState.currentRegistration = reg;
    
    // Reaproveitar o componente screenCarteirinha mas escondendo header/footer e mostrando botão do totem
    // Para simplificar, vou gerar a carteirinha limpa aqui
    const qrUrl = window.location.origin + window.location.pathname + '#qr-publico/' + reg.code;
    const qrImg = generateQR(qrUrl, 5);
    const age = calcAge(reg.child.dataNascimento);
    const photoEl = reg.child.foto ? `<img src="${reg.child.foto}" class="w-full h-full object-cover">` : `<div class="w-full h-full bg-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-6xl text-primary">person</span></div>`;

    return `
    <div class="print-wrapper bg-surface min-h-screen flex flex-col relative">
        <div class="no-print absolute top-8 left-8">
            <button onclick="navigate('totem/identificacao/${code}')" class="btn btn-outline bg-white"><span class="material-symbols-outlined">arrow_back</span>Voltar para Opções</button>
        </div>
        
        <main class="flex-grow flex flex-col items-center justify-center px-6 py-12">
            <div class="no-print text-center mb-8">
                <h2 class="text-headline-lg text-primary mb-2">Imprimir Carteirinha</h2>
                <p class="text-on-surface-variant text-lg">Confirme a impressão abaixo.</p>
            </div>
            
            <div class="id-card animate-fade-in scale-110 mb-12">
                <div class="id-card-accent"></div>
                <div class="p-6">
                    <div class="flex justify-between items-center mb-4">
                        <img src="${LOGO_URL}" class="h-10 w-auto">
                        <div class="text-right"><span class="text-[10px] font-bold text-primary uppercase tracking-widest">Criança Mais Segura</span><br><span class="text-[10px] text-outline">RECIFE</span></div>
                    </div>
                    <div class="flex flex-col items-center text-center">
                        <div class="w-28 h-28 rounded-full border-4 border-secondary-container overflow-hidden shadow-sm mb-4">${photoEl}</div>
                        <h3 class="text-xl font-bold text-primary mb-1">${reg.child.nome}</h3>
                        <p class="text-sm text-on-surface-variant mb-4">${age}</p>
                        <div class="bg-white p-3 rounded-2xl border border-surface-variant mb-2">
                            <img src="${qrImg}" class="w-36 h-36">
                        </div>
                        <p class="text-xs text-outline uppercase tracking-widest mb-4">Código: <strong>${reg.code}</strong></p>
                    </div>
                </div>
            </div>
            
            <div class="no-print w-full max-w-sm text-center">
                <button onclick="totemExecutarImpressao()" class="btn btn-primary btn-full btn-lg mb-4 shadow-elevated hover:scale-105"><span class="material-symbols-outlined">print</span>Confirmar Impressão da Carteirinha</button>
                <p class="text-sm text-on-surface-variant">A carteirinha será impressa no totem. Aguarde a finalização.</p>
            </div>
        </main>
    </div>`;
}

function totemImprimirEtiqueta() {
    const code = AppState.currentRoute.split('/')[2];
    const reg = AppState.registrations.find(r => r.code === code);
    if (!reg) return screenNotFound();
    
    // Assume modelo 3 (Alta Legibilidade) para o Totem por padrão
    return `
    <div class="print-wrapper bg-surface min-h-screen flex flex-col relative">
        <div class="no-print absolute top-8 left-8">
            <button onclick="navigate('totem/identificacao/${code}')" class="btn btn-outline bg-white"><span class="material-symbols-outlined">arrow_back</span>Voltar para Opções</button>
        </div>
        
        <main class="flex-grow flex flex-col items-center justify-center px-6 py-12">
            <div class="no-print text-center mb-12">
                <h2 class="text-headline-lg text-primary mb-2">Imprimir Etiqueta da Pulseira</h2>
                <p class="text-on-surface-variant text-lg">Confirme a impressão abaixo.</p>
            </div>
            
            <div class="bg-surface-container rounded-3xl p-12 flex flex-col items-center justify-center mb-12 shadow-inner scale-125">
                ${EtiquetaPulseiraPreview({ modelo: 3, reg: reg, modoFolha: false })}
            </div>
            
            <!-- Hidden area for print to only print the sticker -->
            <div class="hidden print-only">
                ${EtiquetaPulseiraPreview({ modelo: 3, reg: reg, modoFolha: false })}
            </div>
            
            <div class="no-print w-full max-w-sm text-center">
                <button onclick="totemExecutarImpressao()" class="btn btn-secondary btn-full btn-lg mb-4 shadow-elevated hover:scale-105"><span class="material-symbols-outlined">print</span>Confirmar Impressão da Etiqueta</button>
                <p class="text-sm text-on-surface-variant">Após imprimir, cole a etiqueta na pulseira física entregue pela equipe.</p>
            </div>
        </main>
    </div>`;
}

window.totemExecutarImpressao = function() {
    window.print();
    setTimeout(() => {
        navigate('totem/sucesso');
    }, 1000);
};

function totemSucessoImpressao() {
    return `
    <main class="totem-mode min-h-screen bg-primary flex flex-col items-center justify-center p-8 text-center text-white">
        <div class="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 animate-scale-in">
            <span class="material-symbols-outlined text-7xl text-primary material-filled">print_check</span>
        </div>
        
        <h2 class="text-headline-lg font-black mb-4">Impressão enviada com sucesso!</h2>
        <p class="text-xl opacity-90 mb-12 max-w-lg">Retire o material impresso no compartimento do totem e siga as orientações da equipe da Prefeitura.</p>
        
        <div class="flex flex-col gap-4 w-full max-w-sm">
            <button onclick="window.history.back()" class="bg-white/20 text-white border-2 border-white/40 p-4 rounded-xl font-bold hover:bg-white/30 transition-fast"><span class="material-symbols-outlined align-middle mr-2">print</span>Imprimir outro item desta criança</button>
            <button onclick="navigate('totem')" class="bg-white text-primary p-4 rounded-xl font-bold text-lg hover:scale-105 transition-fast shadow-elevated"><span class="material-symbols-outlined align-middle mr-2">check_circle</span>Finalizar Atendimento</button>
        </div>
    </main>`;
}

function screenNotFound() {
    return `${Header({ back: 'home' })}
    <main class="flex-grow flex flex-col items-center justify-center px-6 py-16 text-center">
        <span class="material-symbols-outlined text-6xl text-outline mb-4">search_off</span>
        <h2 class="text-headline-md text-on-surface mb-2">Página não encontrada</h2>
        <p class="text-on-surface-variant mb-6">O conteúdo que você procura não está disponível.</p>
        <button onclick="navigate('home')" class="btn btn-primary"><span class="material-symbols-outlined">home</span>Ir para o Início</button>
    </main>${Footer()}`;
}

// ---- ROUTER & INIT ----
function render() {
    const route = AppState.currentRoute;
    let html = '';
    
    if (route === 'home' || route === '') html = screenHome();
    else if (route === 'eventos') html = screenEventos();
    else if (route === 'cadastro/responsavel') html = screenCadastroResponsavel();
    else if (route === 'cadastro/crianca') html = screenCadastroCrianca();
    else if (route === 'consentimento') html = screenConsentimento();
    else if (route === 'revisao') html = screenRevisao();
    else if (route.startsWith('carteirinha/')) html = screenCarteirinha();
    else if (route.startsWith('etiqueta/')) html = screenEtiqueta();
    else if (route.startsWith('qr-publico/')) html = screenQrPublico();
    else if (route === 'pulseira-info') html = screenPulseiraInfo();
    else if (route === 'meus-cadastros') html = screenMeusCadastros();
    else if (route === 'equipe/login') html = screenEquipeLogin();
    else if (route.startsWith('equipe/consulta/')) html = screenConsultaRestrita();
    else if (route.startsWith('equipe/ocorrencia')) html = screenOcorrencia();
    else if (route === 'equipe/painel') html = screenEquipePainel();
    else if (route === 'equipe/scanner') html = screenEquipeScanner();
    else if (route === 'gestao') html = screenGestao();
    else if (route === 'gestao/eventos') html = screenGestaoEventos();
    else if (route === 'totem') html = screenTotem();
    else if (route === 'totem/ler-qrcode') html = totemLerQrCode();
    else if (route === 'totem/digitar-codigo') html = totemDigitarCodigo();
    else if (route.startsWith('totem/identificacao/')) html = totemIdentificacaoEncontrada();
    else if (route.startsWith('totem/imprimir-carteirinha/')) html = totemImprimirCarteirinha();
    else if (route.startsWith('totem/imprimir-etiqueta/')) html = totemImprimirEtiqueta();
    else if (route === 'totem/sucesso') html = totemSucessoImpressao();
    else if (route === 'perfil') html = screenMeusCadastros();
    else html = screenNotFound();
    
    document.getElementById('app').innerHTML = html;
}

// Initialize
function initApp() {
    AppState.currentRoute = window.location.hash.slice(1) || 'home';
    render();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
