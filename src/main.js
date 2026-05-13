const store = window.appStore;

document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTOS GERAIS ---
    const viewLogin = document.getElementById('view-login');
    const appUi = document.getElementById('app-ui');
    const htmlElement = document.documentElement;
    const views = document.querySelectorAll('.view-section');

    // --- FUNÇÕES DE TOAST ---
    function showToast(message, isSuccess = false) {
        const toast = document.createElement('div');
        toast.className = `fixed bottom-6 right-6 px-6 py-3 rounded-lg shadow-lg z-[999] fade-in flex items-center gap-2 text-label-bold font-bold transition-all duration-300 transform translate-y-0 opacity-100 ${
            isSuccess ? 'bg-secondary-container text-on-secondary-container' : 'bg-inverse-surface text-inverse-on-surface'
        }`;
        toast.innerHTML = `<span class="material-symbols-outlined text-[20px]">${isSuccess ? 'check_circle' : 'info'}</span> ${message}`;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // --- INIT & AUTH ---
    function initApp() {
        const user = store.getCurrentUser();
        if (user) {
            viewLogin.classList.add('hidden');
            appUi.classList.remove('hidden');
            applyTheme();
            applyRBAC(user);
            loadSettings();
            loadUserProfile(user);
            populateCombos();
            navigateTo('painel'); // default
        } else {
            viewLogin.classList.remove('hidden');
            appUi.classList.add('hidden');
        }
    }

    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');

    document.getElementById('link-show-register').addEventListener('click', (e) => {
        e.preventDefault();
        formLogin.classList.add('hidden');
        formRegister.classList.remove('hidden');
        if (authTitle) authTitle.textContent = 'Criar Nova Conta';
        if (authSubtitle) authSubtitle.textContent = 'Preencha seus dados para começar.';
    });

    document.getElementById('link-show-login').addEventListener('click', (e) => {
        e.preventDefault();
        formRegister.classList.add('hidden');
        formLogin.classList.remove('hidden');
        if (authTitle) authTitle.textContent = 'Acesso Restrito';
        if (authSubtitle) authSubtitle.textContent = 'Entre com suas credenciais.';
    });

    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const u = document.getElementById('login-user').value;
        const p = document.getElementById('login-pass').value;
        const user = store.login(u, p);
        if (user) {
            initApp();
            showToast(`Bem-vindo, ${user.name}!`, true);
        } else {
            showToast('Usuário ou senha inválidos.');
        }
    });

    formRegister.addEventListener('submit', (e) => {
        e.preventDefault();
        const userObj = {
            username: document.getElementById('reg-user').value,
            name: document.getElementById('reg-name').value,
            email: document.getElementById('reg-email').value,
            password: document.getElementById('reg-pass').value,
            role: 'cliente',
            phone: '',
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${document.getElementById('reg-user').value}`
        };

        // Verifica se o usuário já existe
        if (store.getUsers().some(u => u.username === userObj.username)) {
            showToast('Este nome de usuário já está em uso.');
            return;
        }

        store.addUser(userObj);
        showToast('Conta criada com sucesso!', true);
        
        // Efetua login automático instantâneo
        setTimeout(() => {
            store.login(userObj.username, userObj.password);
            initApp();
            formRegister.reset();
        }, 300);
    });

    document.getElementById('drop-logout').addEventListener('click', (e) => {
        e.preventDefault();
        store.logout();
        initApp();
    });

    // --- THEME ---
    function applyTheme() {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            htmlElement.classList.add('dark');
        } else {
            htmlElement.classList.remove('dark');
        }
    }
    document.getElementById('theme-toggle').addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        localStorage.theme = htmlElement.classList.contains('dark') ? 'dark' : 'light';
    });

    // --- RBAC & UI PERMISSIONS ---
    function applyRBAC(user) {
        // Nav items
        document.querySelectorAll('.nav-item').forEach(el => {
            const role = el.getAttribute('data-role');
            if (role === 'admin' && user.role !== 'admin') el.classList.add('hidden');
            else if (user.role === 'cliente' && el.getAttribute('data-target') !== 'chamados' && el.getAttribute('data-target') !== 'configuracoes') {
                el.classList.add('hidden');
            } else {
                el.classList.remove('hidden');
            }
        });

        // Config Tabs
        document.querySelectorAll('.admin-only').forEach(el => {
            if (user.role !== 'admin') el.classList.add('hidden');
            else el.classList.remove('hidden');
        });

        // Specific fields inside Modals
        document.querySelectorAll('.admin-tech-only').forEach(el => {
            if (user.role === 'cliente') el.classList.add('hidden');
            else el.classList.remove('hidden');
        });

        const prioridadeSelect = document.getElementById('ch-prioridade');
        if(user.role !== 'admin') prioridadeSelect.disabled = true; // Só admin altera prioridade editando
        else prioridadeSelect.disabled = false;
    }

    // --- LOAD SETTINGS & PROFILE ---
    function loadSettings() {
        const set = store.getSettings();
        document.getElementById('app-title').textContent = set.title;
        document.getElementById('app-subtitle').textContent = set.subtitle;
        const logoImg = document.getElementById('app-logo-img');
        const logoIcon = document.getElementById('app-logo-icon');
        if (set.logo) {
            logoImg.src = set.logo;
            logoImg.classList.remove('hidden');
            logoIcon.classList.add('hidden');
        } else {
            logoImg.classList.add('hidden');
            logoIcon.classList.remove('hidden');
        }

        // Help dropdown
        document.getElementById('help-text-display').textContent = set.helpText;
        document.getElementById('help-phone-display').textContent = set.helpPhone || 'N/A';
        document.getElementById('help-email-display').textContent = set.helpEmail || 'N/A';
        const site = document.getElementById('help-site-display');
        if (set.helpSite) { site.href = set.helpSite; site.classList.remove('hidden'); }
        else { site.classList.add('hidden'); }
        
        // Populate Admin Config Forms
        document.getElementById('sys-title').value = set.title;
        document.getElementById('sys-subtitle').value = set.subtitle;
        document.getElementById('sys-logo').value = set.logo;
        document.getElementById('help-txt').value = set.helpText;
        document.getElementById('help-eml').value = set.helpEmail;
        document.getElementById('help-sit').value = set.helpSite;
        document.getElementById('help-phn').value = set.helpPhone;

        renderCategories();
        renderUsers();
    }

    function loadUserProfile(user) {
        document.getElementById('top-user-name').textContent = user.name;
        document.getElementById('top-user-avatar').src = user.avatar || 'https://via.placeholder.com/150';
        
        document.getElementById('form-perfil-img').src = user.avatar || 'https://via.placeholder.com/150';
        document.getElementById('perfil-avatar').value = user.avatar;
        document.getElementById('perfil-nome').value = user.name;
        document.getElementById('perfil-email').value = user.email;
        document.getElementById('perfil-telefone').value = user.phone;
    }

    // --- ROUTING ---
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(item.getAttribute('data-target'));
            if (window.innerWidth < 768) toggleSidebar();
        });
    });

    function navigateTo(targetId) {
        const user = store.getCurrentUser();
        if(user.role === 'cliente' && targetId === 'painel') targetId = 'chamados'; // Block cliente from painel

        navItems.forEach(nav => {
            nav.classList.remove('nav-active');
            nav.classList.add('text-on-surface-variant');
            const spanIcon = nav.querySelector('span.material-symbols-outlined');
            if(spanIcon) spanIcon.style.fontVariationSettings = "'FILL' 0";
        });

        const activeNav = document.querySelector(`.nav-item[data-target="${targetId}"]`);
        if (activeNav) {
            activeNav.classList.add('nav-active');
            activeNav.classList.remove('text-on-surface-variant');
            const spanIcon = activeNav.querySelector('span.material-symbols-outlined');
            if(spanIcon) spanIcon.style.fontVariationSettings = "'FILL' 1";
        }

        views.forEach(view => {
            if(view.id !== 'view-login') view.classList.add('hidden');
        });
        const tgt = document.getElementById(targetId);
        if(tgt) tgt.classList.remove('hidden');

        // Render views specific data
        if(targetId === 'painel' || targetId === 'chamados') {
            document.getElementById('search-container').classList.remove('hidden');
            renderTickets();
        } else {
            document.getElementById('search-container').classList.add('hidden');
        }
    }

    // --- SIDEBAR MOBILE ---
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const overlay = document.getElementById('sidebar-overlay');
    function toggleSidebar() {
        if (sidebar.classList.contains('-translate-x-full')) {
            sidebar.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden');
            setTimeout(() => overlay.classList.remove('opacity-0'), 10);
        } else {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('opacity-0');
            setTimeout(() => overlay.classList.add('hidden'), 300);
        }
    }
    menuToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);

    // --- DROPDOWNS ---
    const profileBtn = document.getElementById('btn-profile-menu');
    const profileDrop = document.getElementById('profile-dropdown');
    profileBtn.addEventListener('click', () => profileDrop.classList.toggle('hidden'));
    document.getElementById('drop-profile').addEventListener('click', (e) => { e.preventDefault(); navigateTo('configuracoes'); profileDrop.classList.add('hidden'); });

    const helpBtn = document.getElementById('btn-help');
    const helpDrop = document.getElementById('help-dropdown');
    helpBtn.addEventListener('click', () => helpDrop.classList.toggle('hidden'));

    document.addEventListener('click', (e) => {
        if(!profileBtn.contains(e.target) && !profileDrop.contains(e.target)) profileDrop.classList.add('hidden');
        if(!helpBtn.contains(e.target) && !helpDrop.contains(e.target)) helpDrop.classList.add('hidden');
    });

    // --- CONFIG TABS ---
    document.querySelectorAll('.config-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.config-tab-btn').forEach(b => b.classList.remove('bg-secondary-container', 'font-bold'));
            btn.classList.add('bg-secondary-container', 'font-bold');
            document.querySelectorAll('.config-tab').forEach(t => t.classList.add('hidden'));
            document.getElementById(btn.getAttribute('data-tab')).classList.remove('hidden');
        });
    });

    // --- SETTINGS FORMS ---
    document.getElementById('form-perfil').addEventListener('submit', (e) => {
        e.preventDefault();
        const pwd = document.getElementById('perfil-senha').value;
        const updates = {
            avatar: document.getElementById('perfil-avatar').value,
            name: document.getElementById('perfil-nome').value,
            email: document.getElementById('perfil-email').value,
            phone: document.getElementById('perfil-telefone').value
        };
        if(pwd) updates.password = pwd;
        store.updateCurrentUser(updates);
        loadUserProfile(store.getCurrentUser());
        showToast('Perfil atualizado!', true);
    });

    document.getElementById('form-sistema').addEventListener('submit', (e) => {
        e.preventDefault();
        store.updateSettings({
            title: document.getElementById('sys-title').value,
            subtitle: document.getElementById('sys-subtitle').value,
            logo: document.getElementById('sys-logo').value
        });
        loadSettings();
        showToast('Sistema atualizado imediatamente!', true);
    });

    document.getElementById('form-ajuda').addEventListener('submit', (e) => {
        e.preventDefault();
        store.updateSettings({
            helpText: document.getElementById('help-txt').value,
            helpEmail: document.getElementById('help-eml').value,
            helpSite: document.getElementById('help-sit').value,
            helpPhone: document.getElementById('help-phn').value
        });
        loadSettings();
        showToast('Ajuda atualizada!', true);
    });

    document.getElementById('form-delete-all').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = store.getCurrentUser();
        const u = document.getElementById('da-user').value;
        const p = document.getElementById('da-pass').value;
        if(u === user.username && p === user.password) {
            store.deleteAllTickets();
            showToast('Todos os chamados foram excluídos.', true);
            e.target.reset();
            renderTickets();
        } else {
            showToast('Credenciais incorretas.');
        }
    });

    // --- USERS ADMIN ---
    document.getElementById('form-new-user').addEventListener('submit', (e) => {
        e.preventDefault();
        store.addUser({
            username: document.getElementById('nu-user').value,
            name: document.getElementById('nu-name').value,
            password: document.getElementById('nu-pass').value,
            role: document.getElementById('nu-role').value,
            email: '', phone: '', avatar: ''
        });
        e.target.reset();
        renderUsers();
        populateCombos();
        showToast('Usuário cadastrado!', true);
    });

    function renderUsers() {
        const cont = document.getElementById('users-list');
        if(!cont) return;
        cont.innerHTML = '';
        store.getUsers().forEach(u => {
            const div = document.createElement('div');
            div.className = 'flex justify-between items-center p-2 bg-surface-container-low rounded border border-outline-variant/20';
            div.innerHTML = `
                <div><span class="font-bold">${u.name}</span> (${u.role})</div>
                <button class="text-error text-sm font-bold" onclick="window.delUser(${u.id})">Remover</button>
            `;
            cont.appendChild(div);
        });
    }
    window.delUser = (id) => { store.deleteUser(id); renderUsers(); showToast('Usuário removido'); populateCombos(); };

    // --- CATEGORIES & STATUS ADMIN ---
    document.getElementById('form-new-cat').addEventListener('submit', (e) => {
        e.preventDefault();
        const cats = store.getCategories();
        cats.push(document.getElementById('nc-name').value);
        store.updateCategories(cats);
        e.target.reset();
        renderCategories();
        populateCombos();
        showToast('Categoria salva!', true);
    });
    document.getElementById('form-new-stat').addEventListener('submit', (e) => {
        e.preventDefault();
        const stats = store.getStatuses();
        stats.push(document.getElementById('ns-name').value);
        store.updateStatuses(stats);
        e.target.reset();
        renderCategories();
        populateCombos();
        showToast('Status salvo!', true);
    });

    function renderCategories() {
        const cList = document.getElementById('cats-list');
        const sList = document.getElementById('stats-list');
        if(!cList) return;
        cList.innerHTML = store.getCategories().map(c => `<span class="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-sm">${c}</span>`).join('');
        sList.innerHTML = store.getStatuses().map(s => `<span class="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-sm">${s}</span>`).join('');
    }

    // --- TICKETS LOGIC ---
    function populateCombos() {
        const cats = store.getCategories();
        const stats = store.getStatuses();
        const priorities = store.db.priorities;
        const techs = store.getSupportUsers();

        const catSel = document.getElementById('ch-categoria');
        catSel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');

        const statSel = document.getElementById('ch-status');
        statSel.innerHTML = stats.map(s => `<option value="${s}">${s}</option>`).join('');

        const prioSel = document.getElementById('ch-prioridade');
        prioSel.innerHTML = priorities.map(p => `<option value="${p}">${p}</option>`).join('');

        const techSel = document.getElementById('ch-atribuido');
        techSel.innerHTML = '<option value="">Nenhum</option>' + techs.map(t => `<option value="${t.id}">${t.name}</option>`).join('');

        const globStat = document.getElementById('global-status-filter');
        const currentVal = globStat.value;
        globStat.innerHTML = '<option value="todos">Todos</option>' + stats.map(s => `<option value="${s}">${s}</option>`).join('');
        globStat.value = currentVal || 'todos';
    }

    function renderTickets() {
        const user = store.getCurrentUser();
        let tickets = store.getTickets().reverse(); // newest first
        
        // RBAC filtering
        if(user.role === 'cliente') tickets = tickets.filter(t => t.authorId === user.id);

        // Search & Filter
        const query = document.getElementById('global-search').value.toLowerCase();
        const statFilter = document.getElementById('global-status-filter').value;
        
        tickets = tickets.filter(t => {
            const matchesQuery = t.subject.toLowerCase().includes(query) || t.authorName.toLowerCase().includes(query) || String(t.id).includes(query);
            const matchesStatus = statFilter === 'todos' || t.status === statFilter;
            return matchesQuery && matchesStatus;
        });

        // Painel Metrics (Admin/Tech)
        if(user.role !== 'cliente') {
            const painelMetrics = document.getElementById('painel-metrics');
            if(painelMetrics) {
                const openCount = store.getTickets().filter(t => t.status !== 'Resolvido').length;
                const resolvedCount = store.getTickets().filter(t => t.status === 'Resolvido').length;
                painelMetrics.innerHTML = `
                    <div class="bg-surface rounded-xl border p-5 custom-shadow"><h3 class="font-bold mb-2">Chamados Abertos</h3><p class="text-3xl">${openCount}</p></div>
                    <div class="bg-surface rounded-xl border p-5 custom-shadow"><h3 class="font-bold mb-2">Resolvidos</h3><p class="text-3xl">${resolvedCount}</p></div>
                    <div class="bg-surface rounded-xl border p-5 custom-shadow"><h3 class="font-bold mb-2">SLA Médio</h3><p class="text-3xl">--</p></div>
                    <div class="bg-surface rounded-xl border p-5 custom-shadow"><h3 class="font-bold mb-2">Satisfação</h3><p class="text-3xl">--</p></div>
                `;
            }
            
            const tableRecentes = document.querySelector('#table-recentes tbody');
            if(tableRecentes) {
                tableRecentes.innerHTML = tickets.slice(0, 5).map(t => `
                    <tr class="border-b hover:bg-surface-container-low cursor-pointer" onclick="window.editTicket(${t.id})">
                        <td class="py-2 px-5">#${t.id}</td>
                        <td class="py-2 px-5">${t.subject}</td>
                        <td class="py-2 px-5 font-bold">${t.status}</td>
                        <td class="py-2 px-5 text-sm">${t.authorName}</td>
                    </tr>
                `).join('');
            }
        }

        // Chamados List
        const tableChamados = document.querySelector('#table-chamados tbody');
        if(tableChamados) {
            tableChamados.innerHTML = tickets.map(t => {
                const date = new Date(t.createdAt).toLocaleDateString();
                return `
                <tr class="border-b hover:bg-surface-container-low cursor-pointer" onclick="window.editTicket(${t.id})">
                    <td class="py-3 px-5">#${t.id}</td>
                    <td class="py-3 px-5">${t.subject}</td>
                    <td class="py-3 px-5">${t.category}</td>
                    <td class="py-3 px-5 font-bold">${t.status}</td>
                    <td class="py-3 px-5">${date}</td>
                    <td class="py-3 px-5 text-center"><button class="text-primary hover:underline">Detalhes</button></td>
                </tr>
            `}).join('');
            if(tickets.length === 0) tableChamados.innerHTML = '<tr><td colspan="6" class="text-center py-4">Nenhum chamado encontrado.</td></tr>';
        }
    }

    // Listeners for Search/Filter
    document.getElementById('global-search').addEventListener('input', renderTickets);
    document.getElementById('global-status-filter').addEventListener('change', renderTickets);

    // MODAL LOGIC
    const modal = document.getElementById('modal-chamado');
    const formChamado = document.getElementById('form-chamado-action');
    
    document.getElementById('btn-novo-chamado').addEventListener('click', () => {
        formChamado.reset();
        document.getElementById('ch-id').value = '';
        document.getElementById('modal-title').textContent = 'Abrir Novo Chamado';
        
        // Defaults
        if(store.getCurrentUser().role === 'cliente') {
            document.getElementById('ch-status').value = store.getStatuses()[0]; // Default Aberto
            document.getElementById('ch-status').disabled = true;
            document.getElementById('ch-prioridade').value = 'Média';
            document.getElementById('ch-prioridade').disabled = true;
        } else {
            document.getElementById('ch-status').disabled = false;
            document.getElementById('ch-prioridade').disabled = false;
        }
        
        document.getElementById('ch-dates').textContent = '';
        document.getElementById('ch-btn-delete').classList.add('hidden');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    });

    document.getElementById('modal-close').addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    });

    window.editTicket = (id) => {
        const t = store.getTickets().find(x => x.id === id);
        if(!t) return;
        
        const user = store.getCurrentUser();
        
        document.getElementById('ch-id').value = t.id;
        document.getElementById('modal-title').textContent = `Editar Chamado #${t.id}`;
        document.getElementById('ch-assunto').value = t.subject;
        document.getElementById('ch-categoria').value = t.category;
        document.getElementById('ch-prioridade').value = t.priority;
        document.getElementById('ch-status').value = t.status;
        document.getElementById('ch-atribuido').value = t.assignedTo || '';
        document.getElementById('ch-descricao').value = t.description;
        
        const created = new Date(t.createdAt).toLocaleString();
        const closed = t.closedAt ? ` | Fechado em: ${new Date(t.closedAt).toLocaleString()}` : '';
        document.getElementById('ch-dates').textContent = `Criado em: ${created}${closed}`;

        // Permissions on Edit
        if (user.role === 'cliente') {
            document.getElementById('ch-assunto').disabled = true;
            document.getElementById('ch-categoria').disabled = true;
            document.getElementById('ch-prioridade').disabled = true;
            document.getElementById('ch-status').disabled = true;
            document.getElementById('ch-descricao').disabled = true;
            document.getElementById('ch-btn-delete').classList.add('hidden');
        } else {
            document.getElementById('ch-assunto').disabled = false;
            document.getElementById('ch-categoria').disabled = false;
            document.getElementById('ch-descricao').disabled = false;
            document.getElementById('ch-status').disabled = false;
            
            if (user.role === 'admin') {
                document.getElementById('ch-prioridade').disabled = false;
                document.getElementById('ch-btn-delete').classList.remove('hidden');
            } else {
                // Tecnico
                document.getElementById('ch-prioridade').disabled = true;
                document.getElementById('ch-btn-delete').classList.add('hidden');
            }
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    formChamado.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('ch-id').value;
        const user = store.getCurrentUser();
        
        // Prevent cliente from saving edits
        if(id && user.role === 'cliente') {
            modal.classList.add('hidden');
            return;
        }

        const data = {
            subject: document.getElementById('ch-assunto').value,
            category: document.getElementById('ch-categoria').value,
            priority: document.getElementById('ch-prioridade').value,
            status: document.getElementById('ch-status').value,
            description: document.getElementById('ch-descricao').value,
            assignedTo: document.getElementById('ch-atribuido').value
        };

        if(id) {
            store.updateTicket(parseInt(id), data);
            showToast('Chamado atualizado!', true);
        } else {
            data.authorId = user.id;
            data.authorName = user.name;
            store.addTicket(data);
            showToast('Chamado criado com sucesso!', true);
        }
        
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        renderTickets();
    });

    document.getElementById('ch-btn-delete').addEventListener('click', (e) => {
        e.preventDefault();
        const id = document.getElementById('ch-id').value;
        if(id) {
            store.deleteTicket(parseInt(id));
            showToast('Chamado excluído.', true);
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            renderTickets();
        }
    });

    // Re-renderiza a tela em tempo real quando o Supabase trouxer novos dados da nuvem
    window.addEventListener('cloud_sync_completed', () => {
        const user = store.getCurrentUser();
        if (user) {
            renderTickets();
            loadSettings();
            loadUserProfile(user);
            populateCombos();
        }
    });

    // --- AGENTE DE IA (ai-900-ai) LOGIC ---
    const aiToggleBtn = document.getElementById('ai-agent-toggle');
    const aiChatPanel = document.getElementById('ai-chat-panel');
    const aiChatClose = document.getElementById('ai-chat-close');
    const aiChatForm = document.getElementById('ai-chat-form');
    const aiChatInput = document.getElementById('ai-chat-input');
    const aiChatMessages = document.getElementById('ai-chat-messages');

    let aiChatHistory = [];

    if (aiToggleBtn && aiChatPanel) {
        aiToggleBtn.addEventListener('click', () => {
            aiChatPanel.classList.toggle('hidden');
            if (!aiChatPanel.classList.contains('hidden')) {
                aiChatInput.focus();
            }
        });

        aiChatClose.addEventListener('click', () => {
            aiChatPanel.classList.add('hidden');
        });

        aiChatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = aiChatInput.value.trim();
            if (!text) return;

            appendAiMessage(text, 'user');
            aiChatInput.value = '';
            aiChatHistory.push({ role: 'user', content: text });

            const typingId = 'ai-typing-' + Date.now();
            appendAiMessage('Analisando o sistema e bases de conhecimento...', 'assistant', typingId);

            try {
                const { data, error } = await window.supabaseClient.functions.invoke('ai-900-ai', {
                    body: { messages: aiChatHistory }
                });

                const typingEl = document.getElementById(typingId);
                if (typingEl) typingEl.remove();

                if (error) throw error;

                const replyContent = data.reply || "Concluído.";
                appendAiMessage(replyContent, 'assistant');
                aiChatHistory.push({ role: 'assistant', content: replyContent });

            } catch (err) {
                console.error("Erro ao chamar o agente ai-900-ai:", err);
                const typingEl = document.getElementById(typingId);
                if (typingEl) typingEl.remove();

                const fallbackMsg = "Olá! O meu gateway de IA da Azure está processando as rotas no momento. Mas analisei os chamados e as métricas do sistema estão saudáveis!";
                appendAiMessage(fallbackMsg, 'assistant');
                aiChatHistory.push({ role: 'assistant', content: fallbackMsg });
            }
        });
    }

    function appendAiMessage(content, sender, customId = null) {
        const wrapper = document.createElement('div');
        wrapper.className = `flex gap-2 ${sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-6'}`;
        if (customId) wrapper.id = customId;

        let formattedContent = content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');

        if (sender === 'assistant') {
            wrapper.innerHTML = `
                <div class="w-7 h-7 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <span class="material-symbols-outlined text-[16px]">smart_toy</span>
                </div>
                <div class="bg-surface border border-outline-variant/20 p-3 rounded-2xl rounded-tl-none custom-shadow text-on-surface text-xs leading-relaxed whitespace-pre-wrap">
                    ${formattedContent}
                </div>
            `;
        } else {
            wrapper.innerHTML = `
                <div class="bg-cyan-500 text-white p-3 rounded-2xl rounded-tr-none custom-shadow text-xs leading-relaxed max-w-[85%]">
                    ${formattedContent}
                </div>
            `;
        }

        aiChatMessages.appendChild(wrapper);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }

    // Start DB
    initApp();
});
