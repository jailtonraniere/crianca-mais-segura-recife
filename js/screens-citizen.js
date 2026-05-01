// ---- SCREENS PART 2: Consent, Review, ID Card, Public QR, Bracelet ----

function screenConsentimento() {
    return `${Header({ back: 'cadastro/crianca', title: 'Termo de Consentimento' })}
    <main class="flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
        ${StepIndicator(4, 6)}
        <div class="text-center mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Termo de Consentimento</h2>
            <p class="text-on-surface-variant">Leia atentamente e autorize o uso dos dados para a finalidade específica de identificação.</p>
        </div>
        <div class="card card-elevated p-6 md:p-8 mb-6 animate-fade-in-up">
            <div class="bg-surface-container-low rounded-xl p-6 h-64 overflow-y-auto custom-scrollbar border border-outline-variant/30 mb-6 text-sm text-on-surface-variant leading-relaxed space-y-4">
                <h4 class="font-bold text-primary flex items-center gap-2"><span class="material-symbols-outlined text-lg">gavel</span>Finalidade da Coleta</h4>
                <p>O sistema <strong>Criança Mais Segura Recife</strong> coleta dados pessoais com a finalidade exclusiva de <strong>identificação preventiva</strong> de crianças em grandes eventos públicos da Prefeitura do Recife, permitindo o contato rápido com os responsáveis em caso de necessidade.</p>
                
                <h4 class="font-bold text-primary flex items-center gap-2"><span class="material-symbols-outlined text-lg">list_alt</span>Dados Coletados</h4>
                <p>Serão coletados: nome e foto da criança, data de nascimento, características no dia do evento, informações de saúde e acessibilidade (quando relevantes), nome do responsável, CPF, telefone de contato e e-mail.</p>
                
                <h4 class="font-bold text-primary flex items-center gap-2"><span class="material-symbols-outlined text-lg">group</span>Quem Poderá Acessar</h4>
                <p>Os dados completos poderão ser acessados <strong>exclusivamente por equipes autorizadas</strong> da Prefeitura do Recife, devidamente identificadas, no exercício de suas funções durante o evento. Todo acesso é registrado em log.</p>
                
                <h4 class="font-bold text-primary flex items-center gap-2"><span class="material-symbols-outlined text-lg">qr_code_2</span>QR Code Público</h4>
                <p>O QR Code gerado <strong>não exibe publicamente</strong> dados pessoais da criança. Quando escaneado por qualquer pessoa, exibirá apenas uma mensagem institucional de orientação, sem revelar nome, foto, telefone ou qualquer dado sensível.</p>
                
                <h4 class="font-bold text-primary flex items-center gap-2"><span class="material-symbols-outlined text-lg">schedule</span>Prazo de Validade</h4>
                <p>A identificação gerada será válida <strong>exclusivamente durante o período do evento selecionado</strong>. Após o encerramento, os dados serão mantidos apenas para fins de relatório estatístico, sem identificação pessoal.</p>
                
                <h4 class="font-bold text-primary flex items-center gap-2"><span class="material-symbols-outlined text-lg">policy</span>Base Legal</h4>
                <p>O tratamento dos dados está amparado pela Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), com base no consentimento do responsável legal e no interesse público de proteção à criança.</p>
            </div>
            
            <div class="space-y-3 mb-6">
                <label class="custom-checkbox" id="consent-1">
                    <input type="checkbox" id="check-terms" onchange="updateConsent()">
                    <span class="text-on-surface">Li e concordo com os <strong>Termos de Uso</strong> e a Política de Privacidade do sistema Criança Mais Segura Recife.</span>
                </label>
                <label class="custom-checkbox" id="consent-2">
                    <input type="checkbox" id="check-data" onchange="updateConsent()">
                    <span class="text-on-surface">Autorizo o uso dos dados informados exclusivamente para <strong>identificação preventiva da criança</strong> e apoio ao contato com os responsáveis durante o evento selecionado.</span>
                </label>
            </div>
        </div>
        <div class="flex flex-col sm:flex-row gap-4">
            <button onclick="submitConsent()" id="btn-consent" class="btn btn-primary btn-full flex-1 opacity-40 pointer-events-none" disabled>Aceitar e Continuar<span class="material-symbols-outlined">arrow_forward</span></button>
            <button onclick="navigate('cadastro/crianca')" class="btn btn-outline flex-1">Voltar</button>
        </div>
    </main>${Footer()}${BottomNav('cadastros')}`;
}

function updateConsent() {
    const c1 = document.getElementById('check-terms')?.checked;
    const c2 = document.getElementById('check-data')?.checked;
    const btn = document.getElementById('btn-consent');
    if (btn) {
        if (c1 && c2) { btn.classList.remove('opacity-40', 'pointer-events-none'); btn.disabled = false; }
        else { btn.classList.add('opacity-40', 'pointer-events-none'); btn.disabled = true; }
    }
}

function submitConsent() {
    AppState.consentAccepted = true;
    navigate('revisao');
}

function screenRevisao() {
    const ev = AppState.selectedEvent || {};
    const g = AppState.guardian;
    const c = AppState.child;
    const age = calcAge(c.dataNascimento);
    const photoEl = c.foto ? `<img src="${c.foto}" class="w-20 h-20 rounded-full object-cover border-2 border-white shadow-sm">` : `<div class="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center"><span class="material-symbols-outlined text-3xl text-outline">person</span></div>`;
    
    return `${Header({ back: 'consentimento', title: 'Revisão dos Dados' })}
    <main class="flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
        ${StepIndicator(5, 6)}
        <div class="text-center mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Revise os Dados</h2>
            <p class="text-on-surface-variant">Verifique se todas as informações estão corretas antes de gerar a identificação.</p>
        </div>
        <div class="space-y-4 animate-fade-in-up">
            <!-- Event -->
            <div class="card card-elevated p-5 border-l-4 border-primary">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2"><span class="material-symbols-outlined text-primary">event</span><h4 class="font-bold text-on-surface">Evento</h4></div>
                    <button onclick="navigate('eventos')" class="text-primary text-sm font-semibold hover:underline">Editar</button>
                </div>
                <p class="font-semibold">${ev.nome || '—'}</p>
                <p class="text-sm text-on-surface-variant">${ev.periodo || ''} • ${ev.local || ''}</p>
            </div>
            <!-- Guardian -->
            <div class="card card-elevated p-5 border-l-4 border-secondary">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2"><span class="material-symbols-outlined text-secondary">family_history</span><h4 class="font-bold text-on-surface">Responsável</h4></div>
                    <button onclick="navigate('cadastro/responsavel')" class="text-primary text-sm font-semibold hover:underline">Editar</button>
                </div>
                <div class="grid grid-cols-2 gap-2 text-sm">
                    <div><span class="text-on-surface-variant">Nome:</span> <strong>${g.nome}</strong></div>
                    <div><span class="text-on-surface-variant">CPF:</span> <strong>${g.cpf}</strong></div>
                    <div><span class="text-on-surface-variant">Telefone:</span> <strong>${g.telPrincipal}</strong></div>
                    <div><span class="text-on-surface-variant">Vínculo:</span> <strong>${g.vinculo}</strong></div>
                    ${g.telAlternativo ? `<div><span class="text-on-surface-variant">Tel. Alt.:</span> <strong>${g.telAlternativo}</strong></div>` : ''}
                    ${g.email ? `<div><span class="text-on-surface-variant">E-mail:</span> <strong>${g.email}</strong></div>` : ''}
                </div>
            </div>
            <!-- Child -->
            <div class="card card-elevated p-5 border-l-4 border-tertiary-fixed-dim">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2"><span class="material-symbols-outlined text-tertiary">child_care</span><h4 class="font-bold text-on-surface">Criança</h4></div>
                    <button onclick="navigate('cadastro/crianca')" class="text-primary text-sm font-semibold hover:underline">Editar</button>
                </div>
                <div class="flex items-center gap-4 mb-3">${photoEl}<div><p class="font-semibold text-lg">${c.nome}</p><p class="text-sm text-on-surface-variant">${age}${c.genero ? ' • ' + c.genero : ''}</p></div></div>
                <div class="grid grid-cols-1 gap-1 text-sm">
                    ${c.caracteristicas ? `<div><span class="text-on-surface-variant">Características:</span> ${c.caracteristicas}</div>` : ''}
                    ${c.saude ? `<div class="text-tertiary"><span class="material-symbols-outlined text-sm">medical_information</span> ${c.saude}</div>` : ''}
                    ${c.acessibilidade ? `<div><span class="material-symbols-outlined text-sm">accessible</span> ${c.acessibilidade}</div>` : ''}
                    ${c.observacoes ? `<div><span class="text-on-surface-variant">Obs:</span> ${c.observacoes}</div>` : ''}
                </div>
            </div>
            <!-- Consent -->
            <div class="bg-secondary-container/20 border border-secondary/10 rounded-xl p-4 flex items-center gap-3 text-sm">
                <span class="material-symbols-outlined text-secondary material-filled">check_circle</span>
                <span class="text-on-secondary-container">Termo de consentimento aceito</span>
            </div>
        </div>
        <div class="flex flex-col sm:flex-row gap-4 pt-8">
            <button onclick="generateRegistration()" class="btn btn-primary btn-lg btn-full flex-1"><span class="material-symbols-outlined">qr_code_2</span>Gerar Identificação</button>
            <button onclick="navigate('consentimento')" class="btn btn-outline flex-1">Voltar</button>
        </div>
    </main>${Footer()}${BottomNav('cadastros')}`;
}

function generateRegistration() {
    const code = generateCode();
    const reg = {
        id: Date.now(),
        code: code,
        event: { ...AppState.selectedEvent },
        guardian: { ...AppState.guardian },
        child: { ...AppState.child },
        status: 'active',
        createdAt: new Date().toISOString(),
        codigoImpressao: generatePrintCode()
    };
    AppState.registrations.push(reg);
    saveState();
    AppState.currentRegistration = reg;
    navigate('carteirinha/' + code);
}

function screenCarteirinha() {
    const code = AppState.currentRoute.split('/')[1];
    const reg = AppState.currentRegistration || AppState.registrations.find(r => r.code === code);
    if (!reg) return screenNotFound();
    
    const qrUrl = window.location.origin + window.location.pathname + '#qr-publico/' + reg.code;
    const qrImg = generateQR(qrUrl, 5);
    const age = calcAge(reg.child.dataNascimento);
    const photoEl = reg.child.foto ? `<img src="${reg.child.foto}" alt="${reg.child.nome}" class="w-full h-full object-cover">` : `<div class="w-full h-full bg-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-6xl text-primary">person</span></div>`;
    
    return `${Header({ title: 'Carteirinha Digital' })}
    <main class="flex-grow flex flex-col items-center px-6 py-8 pb-safe">
        <div class="bg-secondary-container/30 border border-secondary/20 rounded-xl p-4 flex items-center gap-3 mb-6 max-w-md w-full animate-scale-in">
            <span class="material-symbols-outlined text-secondary material-filled text-2xl">check_circle</span>
            <div><p class="font-bold text-on-secondary-container">Identificação gerada com sucesso!</p><p class="text-sm text-on-surface-variant">Mantenha esta tela acessível durante o evento.</p></div>
        </div>
        
        <div class="id-card animate-fade-in-up">
            <div class="id-card-accent"></div>
            <div class="p-6">
                <div class="flex justify-between items-center mb-4">
                    <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude" class="h-10 w-auto">
                    <div class="text-right"><span class="text-[10px] font-bold text-primary uppercase tracking-widest">Criança Mais Segura</span><br><span class="text-[10px] text-outline">RECIFE</span></div>
                </div>
                <div class="flex flex-col items-center text-center">
                    <div class="relative mb-4">
                        <div class="w-28 h-28 rounded-full border-4 border-secondary-container overflow-hidden shadow-sm">${photoEl}</div>
                        <div class="absolute bottom-0 right-0 bg-secondary text-white rounded-full p-1 border-2 border-white"><span class="material-symbols-outlined text-xs material-filled">verified</span></div>
                    </div>
                    <h3 class="text-xl font-bold text-primary mb-1">${reg.child.nome}</h3>
                    <p class="text-sm text-on-surface-variant mb-1">${age}</p>
                    <div class="inline-flex items-center gap-1 px-3 py-1 bg-tertiary-fixed text-tertiary rounded-full text-xs font-bold mb-4">
                        <span class="material-symbols-outlined text-sm">event</span>${reg.event.nome}
                    </div>
                    <div class="bg-white p-3 rounded-2xl border border-surface-variant mb-2">
                        ${qrImg ? `<img src="${qrImg}" alt="QR Code" class="w-36 h-36">` : '<div class="w-36 h-36 bg-surface-container flex items-center justify-center"><span class="material-symbols-outlined text-4xl text-outline">qr_code_2</span></div>'}
                    </div>
                    <p class="text-xs text-outline uppercase tracking-widest mb-4">Código: <strong>${reg.code}</strong></p>
                    
                    <div class="w-full bg-secondary-container/20 border border-secondary/30 p-4 rounded-xl text-center mb-4">
                        <p class="text-xs font-bold text-secondary uppercase mb-1">Código de Impressão no Totem</p>
                        <div class="flex items-center justify-center gap-2 mb-2">
                            <span class="text-2xl font-black text-on-surface tracking-widest bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-sm" id="print-code">${reg.codigoImpressao || 'CMSR-0000'}</span>
                            <button onclick="navigator.clipboard.writeText('${reg.codigoImpressao || 'CMSR-0000'}'); showToast('Código copiado!', 'success')" class="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-slate-200 text-primary hover:bg-slate-50 transition-fast" title="Copiar código">
                                <span class="material-symbols-outlined text-[20px]">content_copy</span>
                            </button>
                        </div>
                        <p class="text-[10px] text-on-surface-variant leading-tight">Guarde este código. Ele poderá ser usado nos totens da Prefeitura para imprimir a carteirinha ou a etiqueta adesiva da pulseira.</p>
                    </div>

                    <div class="w-full bg-surface-container-low p-4 rounded-xl text-left space-y-2 text-sm">
                        <div><span class="text-[10px] font-bold text-on-surface-variant uppercase">Validade</span><p class="font-semibold">${reg.event.periodo}</p></div>
                        <div><span class="text-[10px] font-bold text-on-surface-variant uppercase">Status</span><p><span class="badge badge-active">Identificação Ativa</span></p></div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="w-full max-w-md mt-8 space-y-3">
            <button onclick="navigate('totem')" class="btn btn-primary btn-full"><span class="material-symbols-outlined">print</span>Imprimir no totem</button>
            <button onclick="showToast('Carteirinha salva com sucesso!','success')" class="btn btn-outline-primary btn-full"><span class="material-symbols-outlined">file_download</span>Baixar Carteirinha</button>
            <button onclick="navigate('etiqueta/' + '${reg.code}')" class="btn btn-outline-primary btn-full"><span class="material-symbols-outlined">label</span>Gerar Etiqueta da Pulseira</button>
            <button onclick="resetAndNewRegistration()" class="btn btn-ghost btn-full"><span class="material-symbols-outlined">add</span>Cadastrar Outra Criança</button>
            <button onclick="navigate('home')" class="btn btn-ghost btn-full"><span class="material-symbols-outlined">arrow_back</span>Ir para o Início</button>
        </div>
        
        <div class="mt-8 max-w-sm text-center">
            <div class="flex items-center justify-center gap-2 text-on-surface-variant mb-1"><span class="material-symbols-outlined text-sm material-filled">lock</span><span class="text-xs font-bold uppercase">Proteção de Dados</span></div>
            <p class="text-xs text-on-surface-variant">O QR Code não exibe publicamente dados pessoais. Apenas equipes autorizadas podem acessar os dados completos mediante identificação.</p>
        </div>
    </main>${Footer()}${BottomNav('cadastros')}`;
}

function resetAndNewRegistration() {
    AppState.child = { nome: '', dataNascimento: '', genero: '', foto: null, caracteristicas: '', saude: '', acessibilidade: '', observacoes: '' };
    AppState.consentAccepted = false;
    navigate('eventos');
}

function screenQrPublico() {
    const code = AppState.currentRoute.split('/')[1] || 'demo';
    return `${Header({ title: 'Prefeitura do Recife' })}
    <main class="flex-grow flex flex-col items-center justify-center px-6 py-12">
        <div class="max-w-md w-full text-center animate-fade-in">
            <div class="bg-secondary-container/30 border border-secondary/20 rounded-xl p-4 flex items-center justify-center gap-3 mb-8">
                <span class="material-symbols-outlined text-secondary material-filled text-2xl">check_circle</span>
                <span class="font-bold text-on-secondary-container uppercase tracking-wide text-sm">Identificação Válida</span>
            </div>
            
            <img src="${LOGO_URL}" alt="Secretaria de Direitos Humanos e Juventude — Prefeitura do Recife" class="h-20 w-auto mx-auto mb-6">
            
            <h2 class="text-headline-md text-primary mb-4">Criança Mais Segura Recife</h2>
            
            <div class="card card-elevated p-6 mb-6 text-left">
                <p class="text-on-surface leading-relaxed">Esta criança possui uma identificação vinculada ao programa <strong>Criança Mais Segura Recife</strong>. Caso ela esteja desacompanhada, procure imediatamente uma equipe oficial da Prefeitura do Recife ou dirija-se ao ponto de apoio mais próximo.</p>
            </div>
            
            <div class="bg-tertiary-fixed/30 border border-tertiary-fixed rounded-xl p-4 flex items-start gap-3 mb-8 text-left">
                <span class="material-symbols-outlined text-tertiary mt-0.5">info</span>
                <p class="text-sm text-on-surface">Por segurança, <strong>nenhum dado pessoal</strong> da criança ou do responsável é exibido nesta tela. As informações são acessíveis apenas por equipes autorizadas.</p>
            </div>
            
            <div class="space-y-3">
                <button onclick="showToast('Função disponível durante eventos ativos','success')" class="btn btn-primary btn-full"><span class="material-symbols-outlined">location_on</span>Ver Ponto de Apoio Mais Próximo</button>
                <button onclick="showToast('Equipe acionada com sucesso!','success')" class="btn btn-outline-primary btn-full"><span class="material-symbols-outlined">call</span>Acionar Equipe Oficial</button>
                <button onclick="navigate('equipe/login')" class="btn btn-ghost btn-full text-sm"><span class="material-symbols-outlined">admin_panel_settings</span>Acessar como Equipe Autorizada</button>
            </div>
            
            <p class="text-xs text-outline mt-8">Código: ${code} • Programa da Prefeitura do Recife</p>
        </div>
    </main>${Footer()}`;
}

function screenPulseiraInfo() {
    return `${Header({ back: 'home', title: 'Pulseira de Identificação' })}
    <main class="flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
        <div class="text-center mb-8 animate-fade-in">
            <div class="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-4"><span class="material-symbols-outlined text-primary text-4xl">watch</span></div>
            <h2 class="text-headline-md text-primary mb-2">Pulseira de Identificação</h2>
            <p class="text-on-surface-variant">A pulseira com QR Code é um complemento à carteirinha digital para uso durante o evento.</p>
        </div>
        <div class="space-y-4 animate-fade-in-up">
            <div class="card card-elevated p-6 border-l-4 border-primary">
                <h3 class="font-bold text-on-surface mb-2 flex items-center gap-2"><span class="material-symbols-outlined text-primary">store</span>Como Retirar</h3>
                <p class="text-sm text-on-surface-variant mb-4">A pulseira pode ser retirada gratuitamente nos pontos oficiais da Prefeitura durante o evento. Basta apresentar o código ou a carteirinha digital.</p>
            </div>
            <div class="card card-elevated p-6">
                <h3 class="font-bold text-on-surface mb-4 flex items-center gap-2"><span class="material-symbols-outlined text-primary">location_on</span>Pontos de Retirada</h3>
                <div class="space-y-3">
                    ${[
                        { nome: 'Ponto de Apoio Marco Zero', local: 'Praça do Marco Zero — Recife Antigo' },
                        { nome: 'Base Comunitária Sítio Trindade', local: 'Sítio Trindade — Casa Amarela' },
                        { nome: 'Ponto de Apoio Boa Viagem', local: 'Praça de Boa Viagem — Orla' },
                        { nome: 'Central do Cidadão', local: 'Rua do Sol — Centro do Recife' },
                    ].map(p => `<div class="flex items-start gap-3 p-3 bg-surface-container-low rounded-lg">
                        <span class="material-symbols-outlined text-primary mt-0.5">pin_drop</span>
                        <div><p class="font-semibold text-sm">${p.nome}</p><p class="text-xs text-on-surface-variant">${p.local}</p></div>
                    </div>`).join('')}
                </div>
            </div>
            <div class="card card-elevated p-6">
                <h3 class="font-bold text-on-surface mb-2 flex items-center gap-2"><span class="material-symbols-outlined text-primary">touch_app</span>Uso em Totem</h3>
                <p class="text-sm text-on-surface-variant">Nos totens da Prefeitura, você poderá imprimir diretamente a pulseira informando o código de identificação.</p>
            </div>
        </div>
        <div class="flex flex-col sm:flex-row gap-4 pt-8">
            <button onclick="navigate('etiqueta/' + AppState.currentRegistration?.code)" class="btn btn-primary btn-full flex-1"><span class="material-symbols-outlined">print</span>Imprimir Etiqueta</button>
            <button onclick="navigate('home')" class="btn btn-outline flex-1">Voltar ao Início</button>
        </div>
    </main>${Footer()}${BottomNav('home')}`;
}

function screenMeusCadastros() {
    const regs = AppState.registrations;
    return `${Header({ title: 'Meus Cadastros' })}
    <main class="flex-grow max-w-5xl mx-auto w-full px-6 py-8 pb-safe">
        <div class="mb-8 animate-fade-in">
            <h2 class="text-headline-md text-primary mb-2">Meus Cadastros</h2>
            <p class="text-on-surface-variant">Crianças cadastradas sob sua responsabilidade.</p>
        </div>
        ${regs.length === 0 ? `
            <div class="text-center py-16">
                <div class="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4"><span class="material-symbols-outlined text-4xl text-outline">child_care</span></div>
                <h3 class="font-bold text-on-surface mb-2">Nenhum cadastro encontrado</h3>
                <p class="text-on-surface-variant mb-6">Cadastre a primeira criança para gerar a identificação.</p>
                <button onclick="navigate('eventos')" class="btn btn-primary"><span class="material-symbols-outlined">add</span>Cadastrar Criança</button>
            </div>
        ` : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${regs.map(r => {
                    const age = calcAge(r.child.dataNascimento);
                    const photoEl = r.child.foto ? `<img src="${r.child.foto}" class="w-full h-full object-cover">` : `<div class="w-full h-full bg-primary-fixed flex items-center justify-center"><span class="material-symbols-outlined text-xl text-primary">person</span></div>`;
                    return `<div class="card card-elevated card-interactive border-l-4 border-secondary p-4 flex gap-4" onclick="AppState.currentRegistration={...${JSON.stringify(r).replace(/"/g, '&quot;')}};navigate('carteirinha/${r.code}')">
                        <div class="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">${photoEl}</div>
                        <div class="flex-1">
                            <div class="flex justify-between items-start mb-1">
                                <h3 class="font-bold text-on-surface">${r.child.nome}</h3>
                                <span class="badge badge-active text-[10px]">Ativa</span>
                            </div>
                            <p class="text-sm text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-sm">event</span>${r.event.nome}</p>
                            <p class="text-xs text-outline mt-1">Código: ${r.code}</p>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        `}
        <button onclick="navigate('eventos')" class="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-elevated flex items-center justify-center hover:scale-105 active:scale-95 transition-fast z-40 md:hidden no-print">
            <span class="material-symbols-outlined text-2xl">add</span>
        </button>
    </main>${Footer()}${BottomNav('meus-cadastros')}`;
}

window.changeModeloEtiqueta = function(modelo) {
    AppState.etiquetaModelo = modelo;
    render();
};

window.changeModoFolha = function(isFolha) {
    AppState.etiquetaModoFolha = isFolha;
    render();
};

window.printSticker = function() {
    window.print();
};

function screenEtiqueta() {
    const code = AppState.currentRoute.split('/')[1];
    const reg = AppState.registrations.find(r => r.code === code) || AppState.currentRegistration;
    if (!reg) return screenNotFound();
    
    AppState.currentRegistration = reg; // Ensure context
    
    const modelo = AppState.etiquetaModelo || 1;
    const modoFolha = AppState.etiquetaModoFolha || false;

    return `
    <div class="print-wrapper bg-surface min-h-screen">
        <div class="no-print">
            ${Header({ back: 'carteirinha/' + code, title: 'Etiqueta da Pulseira' })}
        </div>
        
        <!-- UI Container (Hidden on print) -->
        <main class="no-print flex-grow max-w-3xl mx-auto w-full px-6 py-8 pb-safe">
            <div class="text-center mb-8 animate-fade-in">
                <div class="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-4"><span class="material-symbols-outlined text-primary text-3xl">label</span></div>
                <h2 class="text-headline-md text-primary mb-2">Etiqueta da Pulseira</h2>
                <p class="text-on-surface-variant">Gere a etiqueta adesiva com QR Code para colar na pulseira física.</p>
            </div>
            
            <div class="bg-surface-container-low border border-outline-variant/30 rounded-xl p-4 mb-6 text-sm flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <div>
                    <span class="font-bold text-on-surface">Identificação: ${reg.child.nome}</span>
                    <p class="text-on-surface-variant text-xs">Cód: ${reg.code} • ${reg.event.nome}</p>
                </div>
                <span class="badge badge-active self-start sm:self-auto">Ativa</span>
            </div>

            <div class="mb-6">
                <h3 class="form-label mb-3">Selecione o Modelo da Etiqueta</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div onclick="changeModeloEtiqueta(1)" class="card card-interactive p-3 border-2 ${modelo === 1 ? 'border-primary bg-primary-fixed/20' : 'border-transparent'}">
                        <div class="flex items-center gap-2 mb-1"><span class="material-symbols-outlined text-primary text-sm">${modelo === 1 ? 'radio_button_checked' : 'radio_button_unchecked'}</span><strong class="text-sm">Compacta</strong></div>
                        <p class="text-xs text-on-surface-variant">Minimalista, QR Code à esquerda.</p>
                    </div>
                    <div onclick="changeModeloEtiqueta(2)" class="card card-interactive p-3 border-2 ${modelo === 2 ? 'border-primary bg-primary-fixed/20' : 'border-transparent'}">
                        <div class="flex items-center gap-2 mb-1"><span class="material-symbols-outlined text-primary text-sm">${modelo === 2 ? 'radio_button_checked' : 'radio_button_unchecked'}</span><strong class="text-sm">Institucional</strong></div>
                        <p class="text-xs text-on-surface-variant">Com faixa azul e logo do evento.</p>
                    </div>
                    <div onclick="changeModeloEtiqueta(3)" class="card card-interactive p-3 border-2 ${modelo === 3 ? 'border-primary bg-primary-fixed/20' : 'border-transparent'}">
                        <div class="flex items-center gap-2 mb-1"><span class="material-symbols-outlined text-primary text-sm">${modelo === 3 ? 'radio_button_checked' : 'radio_button_unchecked'}</span><strong class="text-sm">Alta Legibilidade</strong></div>
                        <p class="text-xs text-on-surface-variant">Maior contraste e QR Code gigante.</p>
                    </div>
                </div>
            </div>

            <div class="mb-8">
                <h3 class="form-label mb-3">Modo de Impressão</h3>
                <div class="flex gap-4">
                    <label class="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="modo" onchange="changeModoFolha(false)" ${!modoFolha ? 'checked' : ''}> <span class="text-sm">Etiqueta Individual</span>
                    </label>
                    <label class="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="modo" onchange="changeModoFolha(true)" ${modoFolha ? 'checked' : ''}> <span class="text-sm">Folha com 12 (A4)</span>
                    </label>
                </div>
            </div>

            <div class="bg-surface-container rounded-2xl p-6 flex flex-col items-center justify-center mb-6 overflow-hidden">
                <p class="text-xs font-bold text-outline uppercase tracking-widest mb-4">Pré-visualização</p>
                <div class="scale-110 origin-top">
                    ${EtiquetaPulseiraPreview({ modelo, reg, modoFolha: false })}
                </div>
            </div>

            <div class="bg-tertiary-fixed/30 border border-tertiary-fixed rounded-xl p-4 flex items-start gap-3 mb-8 text-left">
                <span class="material-symbols-outlined text-tertiary mt-0.5">print</span>
                <div>
                    <p class="text-sm text-on-surface font-bold mb-1">Dicas de Impressão</p>
                    <p class="text-xs text-on-surface-variant">Para melhor leitura, imprima em adesivo branco, sem reduzir a escala (Tamanho Real: 100%). O QR Code não revela dados pessoais, direcionando para a tela de orientação.</p>
                </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-200">
                <button onclick="printSticker()" class="btn btn-primary btn-full flex-1"><span class="material-symbols-outlined">print</span>Imprimir</button>
                <button onclick="navigate('carteirinha/' + '${code}')" class="btn btn-outline flex-1">Voltar</button>
            </div>
        </main>
        
        <div class="no-print">
            ${Footer()}
            ${BottomNav('meus-cadastros')}
        </div>

        <!-- PRINT ONLY AREA -->
        <div class="hidden print-only">
            ${EtiquetaPulseiraPreview({ modelo, reg, modoFolha })}
        </div>
    </div>`;
}
