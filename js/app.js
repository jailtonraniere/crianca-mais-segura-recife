/* ============================================
   CRIANÇA MAIS SEGURA RECIFE
   Main Application
   ============================================ */

const LOGO_URL = 'assets/images/logo-secretaria-dhj.png';

// ---- STATE ----
const AppState = {
    currentRoute: 'home',
    selectedEvent: null,
    guardian: { nome: '', cpf: '', telPrincipal: '', telAlternativo: '', email: '', vinculo: '' },
    child: { nome: '', dataNascimento: '', genero: '', foto: null, caracteristicas: '', saude: '', acessibilidade: '', observacoes: '' },
    consentAccepted: false,
    registrations: JSON.parse(localStorage.getItem('cmsr_registrations') || '[]'),
    occurrences: JSON.parse(localStorage.getItem('cmsr_occurrences') || '[]'),
    teamAuth: false,
    totemMode: false,
};

const EVENTS = [
    { id: 1, nome: 'Carnaval do Recife 2025', periodo: '27 de Fev a 04 de Mar', local: 'Marco Zero e polos oficiais', status: 'open', icon: 'festival', img: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=400&q=80' },
    { id: 2, nome: 'São João do Recife 2025', periodo: '12 a 30 de Junho', local: 'Sítio Trindade e polos', status: 'soon', icon: 'celebration', img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&q=80' },
    { id: 3, nome: 'Réveillon Recife 2025', periodo: '29 Dez a 01 Jan', local: 'Orla de Boa Viagem', status: 'soon', icon: 'waves', img: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=400&q=80' },
    { id: 4, nome: 'Festa do Morro 2025', periodo: 'Datas a definir', local: 'Morro da Conceição', status: 'soon', icon: 'music_note', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80' },
];

const STATUS_LABELS = { open: 'Pré-cadastro aberto', soon: 'Em breve', closed: 'Encerrado', active: 'Ativo' };
const STATUS_BADGE = { open: 'badge-active', soon: 'badge-soon', closed: 'badge-closed', active: 'badge-active' };

function saveState() {
    localStorage.setItem('cmsr_registrations', JSON.stringify(AppState.registrations));
    localStorage.setItem('cmsr_occurrences', JSON.stringify(AppState.occurrences));
}

function generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'CMSR-2025-';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function generatePrintCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'CMSR-';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function generateQR(text, size) {
    try {
        const qr = qrcode(0, 'M');
        qr.addData(text);
        qr.make();
        return qr.createDataURL(size || 4, 0);
    } catch { return ''; }
}

function formatCPF(v) {
    v = v.replace(/\D/g, '').slice(0, 11);
    if (v.length > 9) return v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
    if (v.length > 6) return v.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    if (v.length > 3) return v.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    return v;
}

function formatPhone(v) {
    v = v.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) return v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    if (v.length > 2) return v.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    return v;
}

function showToast(msg, type) {
    let t = document.getElementById('app-toast');
    if (!t) { t = document.createElement('div'); t.id = 'app-toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.className = 'toast ' + (type || '');
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => t.classList.remove('show'), 3000);
}

function calcAge(dob) {
    if (!dob) return '';
    const d = new Date(dob), now = new Date();
    let age = now.getFullYear() - d.getFullYear();
    if (now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())) age--;
    return age + (age === 1 ? ' ano' : ' anos');
}

// ---- ROUTER ----
function navigate(route) {
    AppState.currentRoute = route;
    window.location.hash = route;
    render();
    window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => {
    const hash = window.location.hash.slice(1) || 'home';
    AppState.currentRoute = hash;
    render();
});

// ---- COMPONENTS ----
function Header(opts = {}) {
    const back = opts.back ? `<button onclick="navigate('${opts.back}')" class="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 transition-fast"><span class="material-symbols-outlined text-primary">arrow_back</span></button>` : '';
    const title = opts.title || 'Criança Mais Segura';
    const badge = opts.restricted ? '<div class="flex items-center gap-1 bg-secondary-container px-3 py-1 rounded-full text-xs font-bold text-on-secondary-container"><span class="material-symbols-outlined text-sm material-filled">verified_user</span>Área Restrita</div>' : '';
    return `<header class="bg-white border-b border-slate-200 shadow-soft sticky top-0 z-50">
        <div class="flex justify-between items-center w-full px-4 md:px-6 py-3 max-w-7xl mx-auto">
            <div class="flex items-center gap-3">${back}
                <a onclick="navigate('home')" class="flex items-center gap-3 cursor-pointer">
                    <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude — Prefeitura do Recife" class="h-10 md:h-12 w-auto">
                    <div class="hidden sm:block border-l border-slate-200 pl-3">
                        <h1 class="text-sm font-bold tracking-tight text-primary leading-tight">${title}</h1>
                        <p class="text-[10px] text-on-surface-variant leading-tight">Sistema de Identificação</p>
                    </div>
                </a>
            </div>
            <div class="flex items-center gap-2">${badge}
                <button class="p-2 rounded-full hover:bg-slate-100 transition-fast" title="Acessibilidade"><span class="material-symbols-outlined text-slate-600">accessibility_new</span></button>
            </div>
        </div>
    </header>`;
}

function Footer() {
    return `<footer class="bg-white border-t border-slate-200 w-full mt-auto py-10 no-print">
        <div class="flex flex-col items-center px-6 max-w-7xl mx-auto gap-6">
            <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude — Prefeitura do Recife" class="h-16 w-auto opacity-80">
            <div class="text-center">
                <p class="font-bold text-primary text-sm">Criança Mais Segura Recife</p>
                <p class="text-xs text-on-surface-variant">Secretaria de Direitos Humanos e Juventude • Prefeitura do Recife</p>
            </div>
            <div class="flex flex-wrap justify-center gap-4">
                <a href="#" class="text-slate-500 text-sm hover:underline">Privacidade</a>
                <a href="#" class="text-slate-500 text-sm hover:underline">Acessibilidade</a>
                <a href="#" class="text-slate-500 text-sm hover:underline">Ouvidoria</a>
                <a href="#" class="text-slate-500 text-sm hover:underline">Termos de Uso</a>
            </div>
            <p class="text-xs text-outline">© 2025 Prefeitura do Recife — Conecta Recife. Todos os direitos reservados.</p>
        </div>
    </footer>`;
}

function BottomNav(active) {
    const items = [
        { id: 'home', icon: 'home', label: 'Início' },
        { id: 'meus-cadastros', icon: 'family_restroom', label: 'Cadastros' },
        { id: 'eventos', icon: 'event', label: 'Eventos' },
        { id: 'perfil', icon: 'person', label: 'Perfil' },
    ];
    return `<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-nav rounded-t-2xl md:hidden no-print">
        ${items.map(i => `<a onclick="navigate('${i.id}')" class="flex flex-col items-center justify-center ${active === i.id ? 'bg-blue-50 text-primary rounded-xl' : 'text-slate-400 hover:text-primary'} px-4 py-1.5 cursor-pointer transition-fast active:scale-90">
            <span class="material-symbols-outlined ${active === i.id ? 'material-filled' : ''}">${i.icon}</span>
            <span class="text-[11px] font-semibold mt-0.5">${i.label}</span>
        </a>`).join('')}
    </nav>`;
}

function TeamBottomNav(active) {
    const items = [
        { id: 'equipe/painel', icon: 'dashboard', label: 'Painel' },
        { id: 'equipe/scanner', icon: 'qr_code_scanner', label: 'Scanner' },
        { id: 'equipe/ocorrencias', icon: 'assignment_late', label: 'Ocorrências' },
        { id: 'equipe/perfil', icon: 'account_circle', label: 'Perfil' },
    ];
    return `<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-nav rounded-t-2xl md:hidden no-print">
        ${items.map(i => `<a onclick="navigate('${i.id}')" class="flex flex-col items-center justify-center ${active === i.id ? 'bg-blue-50 text-primary rounded-xl' : 'text-slate-400 hover:text-primary'} px-4 py-1.5 cursor-pointer transition-fast active:scale-90">
            <span class="material-symbols-outlined ${active === i.id ? 'material-filled' : ''}">${i.icon}</span>
            <span class="text-[11px] font-semibold mt-0.5">${i.label}</span>
        </a>`).join('')}
    </nav>`;
}

function EtiquetaPulseiraPreview(opts = {}) {
    const { modelo = 1, reg = {}, modoFolha = false } = opts;
    const qrUrl = window.location.origin + window.location.pathname + '#qr-publico/' + reg.code;
    const qrImg = generateQR(qrUrl, 4) || '';
    
    const eventName = reg.event?.nome || 'Evento Oficial';
    const code = reg.code || 'XXXX-0000';
    
    let stickerHtml = '';
    
    if (modelo === 1) {
        // Modelo 1: Compacta
        stickerHtml = `
            <div class="sticker-compact flex items-center bg-white border-2 border-black rounded-lg overflow-hidden relative" style="width: 264px; height: 75px;">
                <div class="h-full bg-white p-1 border-r-2 border-black flex items-center justify-center" style="width: 75px;">
                    <img src="${qrImg}" class="w-full h-full object-contain">
                </div>
                <div class="flex-1 p-2 flex flex-col justify-center h-full">
                    <span class="text-[10px] font-black uppercase text-black leading-none mb-1">Criança Mais Segura Recife</span>
                    <span class="text-[9px] text-black font-semibold leading-tight mb-auto">Escaneie em caso<br>de necessidade</span>
                    <span class="text-[11px] font-bold text-black border-t border-black/30 pt-1 w-full">Cód.: ${code}</span>
                </div>
            </div>`;
    } else if (modelo === 2) {
        // Modelo 2: Institucional
        stickerHtml = `
            <div class="sticker-institutional bg-white border-2 border-black rounded-lg overflow-hidden flex flex-col" style="width: 264px; height: 75px;">
                <div class="bg-black text-white text-center py-0.5">
                    <span class="text-[8px] font-black uppercase tracking-widest">Identificação Oficial</span>
                </div>
                <div class="flex-1 p-1 flex items-center justify-between gap-2 h-full">
                    <div class="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                        <img src="${qrImg}" class="w-full h-full object-contain">
                    </div>
                    <div class="flex-1 text-right flex flex-col justify-between h-full py-1 pr-1">
                        <span class="text-[9px] font-bold text-black uppercase break-words leading-none">${eventName}</span>
                        <div class="mt-auto">
                            <span class="text-[10px] font-black text-black">ID: ${code}</span>
                            <br><span class="text-[7px] font-semibold text-black uppercase">Prefeitura do Recife</span>
                        </div>
                    </div>
                </div>
            </div>`;
    } else if (modelo === 3) {
        // Modelo 3: Alta Legibilidade
        stickerHtml = `
            <div class="sticker-high-viz bg-white border-[3px] border-black rounded-lg overflow-hidden flex items-center p-1 gap-2" style="width: 264px; height: 75px;">
                <div class="w-16 h-16 flex-shrink-0 flex items-center justify-center pl-1">
                    <img src="${qrImg}" class="w-full h-full object-contain">
                </div>
                <div class="flex-1 flex flex-col justify-center h-full pl-1">
                    <span class="text-[11px] font-black uppercase text-black leading-none mb-1">Encontrou<br>esta criança?</span>
                    <span class="text-[8px] font-bold bg-black text-white px-1 py-0.5 inline-block w-fit mb-1">Procure a equipe oficial</span>
                    <span class="text-[12px] font-black text-black tracking-widest">${code}</span>
                </div>
            </div>`;
    }

    if (modoFolha) {
        // Folha de impressão A4 com grade de etiquetas
        let folhaHtml = '<div class="print-sheet grid grid-cols-2 gap-4 w-full max-w-[210mm] mx-auto bg-white p-4">';
        for(let i=0; i<12; i++) folhaHtml += stickerHtml;
        folhaHtml += '</div>';
        return folhaHtml;
    }
    
    return `<div class="sticker-container flex justify-center w-full overflow-hidden">${stickerHtml}</div>`;
}


function StepIndicator(current, total) {
    let html = '<div class="step-indicator">';
    for (let i = 1; i <= total; i++) {
        const cls = i < current ? 'completed' : i === current ? 'active' : 'pending';
        const icon = i < current ? '<span class="material-symbols-outlined text-sm">check</span>' : i;
        html += `<div class="step-dot ${cls}">${icon}</div>`;
        if (i < total) html += `<div class="step-line ${cls}"></div>`;
    }
    return html + '</div>';
}

function EventCard(ev, selected, onClick) {
    const isSel = selected && selected.id === ev.id;
    const border = isSel ? 'border-2 border-primary' : 'border border-outline-variant';
    const check = isSel ? `<div class="absolute top-3 right-3 bg-primary text-white rounded-full p-1"><span class="material-symbols-outlined text-sm material-filled">check</span></div>` : '';
    const disabled = ev.status === 'closed' ? 'opacity-50 pointer-events-none' : '';
    return `<div class="${border} bg-white rounded-xl overflow-hidden card-interactive ${disabled} relative" onclick="${onClick}">
        ${check}
        <div class="h-36 overflow-hidden"><img src="${ev.img}" alt="${ev.nome}" class="w-full h-full object-cover"></div>
        <div class="p-4">
            <div class="flex items-center gap-2 mb-2"><span class="material-symbols-outlined text-primary">${ev.icon}</span><h3 class="font-bold text-on-surface">${ev.nome}</h3></div>
            <div class="space-y-1 text-sm text-on-surface-variant mb-3">
                <div class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">calendar_month</span>${ev.periodo}</div>
                <div class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">location_on</span>${ev.local}</div>
            </div>
            <span class="badge ${STATUS_BADGE[ev.status]}">${STATUS_LABELS[ev.status]}</span>
        </div>
    </div>`;
}

// ---- SCREENS ----

function screenHome() {
    return `${Header()}
    <main class="flex-grow">
        <!-- Hero -->
        <section class="bg-gradient-to-br from-primary to-primary-container text-white py-16 md:py-24 px-6">
            <div class="max-w-5xl mx-auto text-center animate-fade-in">
                <div class="inline-flex items-center gap-3 bg-white/15 backdrop-blur px-5 py-3 rounded-2xl mb-8">
                    <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude" class="h-12 md:h-14 w-auto brightness-0 invert">
                </div>
                <h2 class="text-3xl md:text-5xl font-black mb-4 leading-tight">Criança Mais Segura<br>Recife</h2>
                <p class="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-2">Sistema Digital de Pulseira e Carteirinha com QR Code</p>
                <p class="text-base opacity-80 max-w-xl mx-auto mb-10">Proteja quem você ama nos grandes eventos do Recife. Com a identificação digital, a equipe autorizada poderá localizar os responsáveis com mais rapidez.</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button onclick="navigate('eventos')" class="btn btn-lg bg-white text-primary font-bold hover:bg-blue-50 shadow-elevated"><span class="material-symbols-outlined">add_circle</span>Cadastrar Criança</button>
                    <button onclick="navigate('meus-cadastros')" class="btn btn-lg bg-white/15 text-white border-2 border-white/30 hover:bg-white/25"><span class="material-symbols-outlined">badge</span>Emitir Carteirinha</button>
                </div>
            </div>
        </section>

        <!-- Quick Actions -->
        <section class="max-w-5xl mx-auto px-6 -mt-8 relative z-10">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${[
                    { icon: 'person_add', label: 'Cadastrar Criança', route: 'eventos', color: 'bg-primary text-white' },
                    { icon: 'badge', label: 'Emitir Carteirinha', route: 'meus-cadastros', color: 'bg-secondary text-white' },
                    { icon: 'watch', label: 'Pulseira de Identificação', route: 'pulseira-info', color: 'bg-on-tertiary-fixed-variant text-white' },
                    { icon: 'help_outline', label: 'Criança Desacompanhada?', route: 'qr-publico/demo', color: 'bg-error text-white' },
                ].map((a, i) => `<div onclick="navigate('${a.route}')" class="card card-elevated card-interactive text-center p-5 animate-fade-in-up delay-${i+1}">
                    <div class="w-14 h-14 ${a.color} rounded-2xl flex items-center justify-center mx-auto mb-3"><span class="material-symbols-outlined text-2xl">${a.icon}</span></div>
                    <span class="text-sm font-semibold text-on-surface">${a.label}</span>
                </div>`).join('')}
            </div>
        </section>

        <!-- How It Works -->
        <section class="max-w-5xl mx-auto px-6 py-16">
            <h3 class="text-headline-md text-primary text-center mb-2">Como Funciona</h3>
            <p class="text-center text-on-surface-variant mb-10">Em poucos passos, a criança estará identificada para o evento</p>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                ${[
                    { n: '1', icon: 'event', title: 'Escolha o Evento', desc: 'Selecione o evento público em que a criança participará.' },
                    { n: '2', icon: 'edit_note', title: 'Faça o Cadastro', desc: 'Preencha os dados do responsável e da criança de forma rápida.' },
                    { n: '3', icon: 'qr_code_2', title: 'Gere a Identificação', desc: 'Uma carteirinha digital com QR Code será gerada automaticamente.' },
                    { n: '4', icon: 'shield', title: 'Criança Protegida', desc: 'Em caso de necessidade, a equipe autorizada poderá agir rapidamente.' },
                ].map(s => `<div class="text-center">
                    <div class="w-16 h-16 bg-primary-fixed rounded-2xl flex items-center justify-center mx-auto mb-4 relative">
                        <span class="material-symbols-outlined text-primary text-3xl">${s.icon}</span>
                        <span class="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white rounded-full text-xs font-bold flex items-center justify-center">${s.n}</span>
                    </div>
                    <h4 class="font-bold text-on-surface mb-1">${s.title}</h4>
                    <p class="text-sm text-on-surface-variant">${s.desc}</p>
                </div>`).join('')}
            </div>
        </section>

        <!-- Featured Events -->
        <section class="bg-surface-container-low py-16 px-6">
            <div class="max-w-5xl mx-auto">
                <h3 class="text-headline-md text-primary text-center mb-2">Eventos Disponíveis</h3>
                <p class="text-center text-on-surface-variant mb-10">Escolha o evento para iniciar o cadastro da criança</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    ${EVENTS.map(ev => EventCard(ev, null, `navigate('eventos')`)).join('')}
                </div>
            </div>
        </section>

        <!-- Data Security -->
        <section class="max-w-5xl mx-auto px-6 py-16">
            <div class="bg-primary-fixed/30 border border-primary-fixed rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
                <div class="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0"><span class="material-symbols-outlined text-white text-4xl">lock</span></div>
                <div>
                    <h3 class="text-headline-md text-primary mb-2">Seus Dados Protegidos</h3>
                    <p class="text-on-surface-variant">O QR Code não exibe publicamente dados pessoais da criança. As informações ficam protegidas no sistema e só podem ser acessadas por equipes autorizadas da Prefeitura, exclusivamente para apoiar a identificação e o contato com os responsáveis durante o evento.</p>
                </div>
            </div>
        </section>

        <!-- Totem & Team Links -->
        <section class="max-w-5xl mx-auto px-6 pb-16">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div onclick="navigate('totem')" class="card card-elevated card-interactive flex items-center gap-4 p-5">
                    <div class="w-12 h-12 bg-tertiary-fixed rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-on-tertiary-fixed-variant">touch_app</span></div>
                    <div><h4 class="font-bold text-on-surface">Modo Totem</h4><p class="text-sm text-on-surface-variant">Interface para uso em totens da Prefeitura</p></div>
                </div>
                <div onclick="navigate('equipe/login')" class="card card-elevated card-interactive flex items-center gap-4 p-5">
                    <div class="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center"><span class="material-symbols-outlined text-primary">admin_panel_settings</span></div>
                    <div><h4 class="font-bold text-on-surface">Acesso da Equipe</h4><p class="text-sm text-on-surface-variant">Área restrita para equipes autorizadas</p></div>
                </div>
            </div>
        </section>
    </main>
    ${Footer()}${BottomNav('home')}`;
}

function screenEventos() {
    const evCards = EVENTS.map(ev => EventCard(ev, AppState.selectedEvent, `selectEvent(${ev.id})`)).join('');
    return `${Header({ back: 'home', title: 'Selecionar Evento' })}
    <main class="flex-grow max-w-5xl mx-auto w-full px-6 py-8 pb-safe">
        ${StepIndicator(1, 6)}
        <div class="text-center mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Selecione o Evento</h2>
            <p class="text-on-surface-variant">Escolha o evento em que a criança participará. A identificação será válida apenas para o período informado.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">${evCards}</div>
        ${AppState.selectedEvent ? `<div class="bg-secondary-container/30 border border-secondary/20 rounded-xl p-4 flex items-center gap-3 mb-8 animate-fade-in">
            <span class="material-symbols-outlined text-secondary material-filled">check_circle</span>
            <span class="text-on-secondary-container font-semibold">Evento selecionado: ${AppState.selectedEvent.nome}</span>
        </div>` : ''}
        <div class="flex flex-col sm:flex-row gap-4">
            <button onclick="navigate('cadastro/responsavel')" class="btn btn-primary btn-full flex-1 ${!AppState.selectedEvent ? 'opacity-40 pointer-events-none' : ''}" ${!AppState.selectedEvent ? 'disabled' : ''}>Continuar<span class="material-symbols-outlined">arrow_forward</span></button>
            <button onclick="navigate('home')" class="btn btn-outline flex-1">Voltar</button>
        </div>
    </main>${Footer()}${BottomNav('eventos')}`;
}

function selectEvent(id) {
    AppState.selectedEvent = EVENTS.find(e => e.id === id);
    render();
}

function screenCadastroResponsavel() {
    const g = AppState.guardian;
    return `${Header({ back: 'eventos', title: 'Cadastro do Responsável' })}
    <main class="flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
        ${StepIndicator(2, 6)}
        <div class="text-center mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Dados do Responsável</h2>
            <p class="text-on-surface-variant">Informe os dados de quem será o contato em caso de necessidade durante o evento.</p>
        </div>
        <div class="bg-blue-50 border border-primary/10 rounded-xl p-4 flex items-start gap-3 mb-8 text-sm text-primary">
            <span class="material-symbols-outlined text-lg mt-0.5">info</span>
            <span>Esses dados serão usados exclusivamente para identificação e contato em caso de necessidade durante o evento.</span>
        </div>
        <form id="form-responsavel" class="space-y-5 animate-fade-in-up" onsubmit="submitResponsavel(event)">
            <div class="card card-elevated border-t-4 border-primary p-6 md:p-8 space-y-5">
                <div class="flex items-center gap-3 mb-2"><span class="material-symbols-outlined text-primary">family_history</span><h3 class="font-bold text-lg text-on-surface">Responsável Principal</h3></div>
                <div><label class="form-label">Nome completo <span class="required">*</span></label><input type="text" class="form-field" placeholder="Nome completo do responsável" value="${g.nome}" onchange="AppState.guardian.nome=this.value" required></div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div><label class="form-label">CPF <span class="required">*</span></label><input type="text" class="form-field" placeholder="000.000.000-00" value="${g.cpf}" oninput="this.value=formatCPF(this.value);AppState.guardian.cpf=this.value" required></div>
                    <div><label class="form-label">Grau de vínculo <span class="required">*</span></label><select class="form-field" onchange="AppState.guardian.vinculo=this.value" required><option value="">Selecione</option><option ${g.vinculo==='Pai'?'selected':''}>Pai</option><option ${g.vinculo==='Mãe'?'selected':''}>Mãe</option><option ${g.vinculo==='Avô/Avó'?'selected':''}>Avô/Avó</option><option ${g.vinculo==='Tio/Tia'?'selected':''}>Tio/Tia</option><option ${g.vinculo==='Tutor Legal'?'selected':''}>Tutor Legal</option><option ${g.vinculo==='Outro'?'selected':''}>Outro</option></select></div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div><label class="form-label">Telefone principal <span class="required">*</span></label><input type="tel" class="form-field" placeholder="(81) 99999-0000" value="${g.telPrincipal}" oninput="this.value=formatPhone(this.value);AppState.guardian.telPrincipal=this.value" required></div>
                    <div><label class="form-label">Telefone alternativo</label><input type="tel" class="form-field" placeholder="(81) 98888-0000" value="${g.telAlternativo}" oninput="this.value=formatPhone(this.value);AppState.guardian.telAlternativo=this.value"></div>
                </div>
                <div><label class="form-label">E-mail</label><input type="email" class="form-field" placeholder="email@exemplo.com" value="${g.email}" onchange="AppState.guardian.email=this.value"></div>
            </div>
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
                <button type="submit" class="btn btn-primary btn-full flex-1">Continuar<span class="material-symbols-outlined">arrow_forward</span></button>
                <button type="button" onclick="navigate('eventos')" class="btn btn-outline flex-1">Voltar</button>
            </div>
        </form>
    </main>${Footer()}${BottomNav('cadastros')}`;
}

function submitResponsavel(e) {
    e.preventDefault();
    const g = AppState.guardian;
    if (!g.nome || !g.cpf || !g.telPrincipal || !g.vinculo) { showToast('Preencha todos os campos obrigatórios', 'error'); return; }
    navigate('cadastro/crianca');
}

function screenCadastroCrianca() {
    const c = AppState.child;
    const photoPreview = c.foto ? `<img src="${c.foto}" class="w-full h-full object-cover">` : `<span class="material-symbols-outlined text-5xl text-outline">photo_camera</span>`;
    return `${Header({ back: 'cadastro/responsavel', title: 'Cadastro da Criança' })}
    <main class="flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
        ${StepIndicator(3, 6)}
        <div class="text-center mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Dados da Criança</h2>
            <p class="text-on-surface-variant">Informe os dados da criança que será identificada no evento.</p>
        </div>
        <form id="form-crianca" class="space-y-5 animate-fade-in-up" onsubmit="submitCrianca(event)">
            <div class="card card-elevated border-t-4 border-secondary p-6 md:p-8">
                <div class="flex items-center gap-3 mb-6"><span class="material-symbols-outlined text-secondary">child_care</span><h3 class="font-bold text-lg text-on-surface">Identificação</h3></div>
                <div class="flex flex-col md:flex-row gap-8">
                    <div class="flex flex-col items-center">
                        <div class="photo-upload" onclick="document.getElementById('photo-input').click()">
                            ${photoPreview}
                            <div class="photo-overlay"><span class="material-symbols-outlined text-white text-3xl">add_a_photo</span></div>
                        </div>
                        <input type="file" id="photo-input" accept="image/*" class="hidden" onchange="handlePhotoUpload(this)">
                        <button type="button" onclick="document.getElementById('photo-input').click()" class="mt-3 text-sm font-semibold text-primary flex items-center gap-1"><span class="material-symbols-outlined text-sm">add_a_photo</span>Adicionar foto</button>
                        <p class="text-xs text-outline mt-1">Recomendada, não obrigatória</p>
                    </div>
                    <div class="flex-1 space-y-5">
                        <div><label class="form-label">Nome da criança <span class="required">*</span></label><input type="text" class="form-field" placeholder="Nome completo" value="${c.nome}" onchange="AppState.child.nome=this.value" required></div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div><label class="form-label">Data de nascimento <span class="required">*</span></label><input type="date" class="form-field" value="${c.dataNascimento}" onchange="AppState.child.dataNascimento=this.value" required></div>
                            <div><label class="form-label">Gênero</label><select class="form-field" onchange="AppState.child.genero=this.value"><option value="">Selecione</option><option ${c.genero==='Masculino'?'selected':''}>Masculino</option><option ${c.genero==='Feminino'?'selected':''}>Feminino</option><option ${c.genero==='Não informar'?'selected':''}>Não informar</option></select></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card card-elevated p-6 md:p-8 space-y-5">
                <div class="flex items-center gap-3 mb-2"><span class="material-symbols-outlined text-tertiary">description</span><h3 class="font-bold text-lg text-on-surface">Informações Complementares</h3></div>
                <div><label class="form-label">Características no dia do evento</label><input type="text" class="form-field" placeholder="Ex: Camisa azul, bermuda branca, usando óculos" value="${c.caracteristicas}" onchange="AppState.child.caracteristicas=this.value"><p class="form-hint">Descreva como a criança estará vestida no evento.</p></div>
                <div><label class="form-label">Informação de saúde essencial</label><input type="text" class="form-field" placeholder="Ex: Alergia a amendoim, diabético" value="${c.saude}" onchange="AppState.child.saude=this.value"><p class="form-hint">Preencha somente se for relevante para atendimento.</p></div>
                <div><label class="form-label">Informação de acessibilidade</label><input type="text" class="form-field" placeholder="Ex: Cadeirante, autista, deficiente visual" value="${c.acessibilidade}" onchange="AppState.child.acessibilidade=this.value"><p class="form-hint">Preencha somente se for relevante para atendimento.</p></div>
                <div><label class="form-label">Observações importantes</label><textarea class="form-field form-textarea" placeholder="Alguma informação adicional que a equipe deva saber" onchange="AppState.child.observacoes=this.value">${c.observacoes}</textarea></div>
            </div>
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
                <button type="submit" class="btn btn-primary btn-full flex-1">Continuar<span class="material-symbols-outlined">arrow_forward</span></button>
                <button type="button" onclick="navigate('cadastro/responsavel')" class="btn btn-outline flex-1">Voltar</button>
            </div>
        </form>
    </main>${Footer()}${BottomNav('cadastros')}`;
}

function handlePhotoUpload(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = e => { AppState.child.foto = e.target.result; render(); };
        reader.readAsDataURL(input.files[0]);
    }
}

function submitCrianca(e) {
    e.preventDefault();
    if (!AppState.child.nome || !AppState.child.dataNascimento) { showToast('Preencha nome e data de nascimento', 'error'); return; }
    navigate('consentimento');
}
