const DB_KEY = 'techsupport_db';

// Initial default state
const initialState = {
    users: [
        { id: 1, username: 'admin', password: '123', name: 'Administrador', role: 'admin', email: 'techzecc@gmail.com', phone: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin' }
    ],
    tickets: [],
    settings: {
        title: 'TechSupport PRO',
        subtitle: 'Management Hub',
        logo: '',
        helpText: 'Dúvidas? Entre em contato com o suporte.',
        helpEmail: 'suporte@empresa.com',
        helpSite: 'https://www.empresa.com',
        helpPhone: '0800 123 456'
    },
    categories: ['TI', 'Manutenção Elétrica', 'Manutenção Predial', 'Redes e Telecom', 'Sistemas Internos'],
    statuses: ['Aberto', 'Em Andamento', 'Resolvido'],
    priorities: ['Baixa', 'Média', 'Alta', 'Crítica']
};

class Store {
    constructor() {
        this.loadData();
    }

    loadData() {
        const stored = localStorage.getItem(DB_KEY);
        if (stored) {
            this.db = JSON.parse(stored);
        } else {
            this.db = JSON.parse(JSON.stringify(initialState));
            this.saveDataLocal();
        }
        
        // Inicia sincronização completa com a nuvem em background
        setTimeout(() => this.syncFromCloud(), 400);
    }

    saveDataLocal() {
        localStorage.setItem(DB_KEY, JSON.stringify(this.db));
    }

    saveData() {
        this.saveDataLocal();
        window.dispatchEvent(new Event('db_updated'));
    }

    // --- SINCRONIZAÇÃO COMPLETA SUPABASE (CLOUD) ---
    async syncFromCloud() {
        if (!window.supabaseClient) return;
        try {
            // Busca em paralelo chamados, usuários e configurações reais do Supabase
            const [resTickets, resUsers, resSettings] = await Promise.all([
                window.supabaseClient.from('tickets').select('*').order('createdAt', { ascending: true }),
                window.supabaseClient.from('users').select('*').order('id', { ascending: true }),
                window.supabaseClient.from('settings').select('*').eq('id', 1).maybeSingle()
            ]);

            let updated = false;
            if (!resTickets.error && resTickets.data) {
                this.db.tickets = resTickets.data;
                updated = true;
            }
            if (!resUsers.error && resUsers.data && resUsers.data.length > 0) {
                this.db.users = resUsers.data;
                updated = true;
            }
            if (!resSettings.error && resSettings.data) {
                Object.assign(this.db.settings, resSettings.data);
                updated = true;
            }

            if (updated) {
                this.saveDataLocal();
                // Dispara o recarregamento na UI para manter a página atualizada
                window.dispatchEvent(new Event('cloud_sync_completed'));
            }
        } catch (err) {
            console.warn('Sincronização em nuvem operando em modo offline/fallback:', err);
        }
    }

    // --- AUTH ---
    login(username, password) {
        const user = this.db.users.find(u => u.username === username && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return user;
        }
        return null;
    }

    logout() {
        localStorage.removeItem('currentUser');
    }

    getCurrentUser() {
        const stored = localStorage.getItem('currentUser');
        if (stored) {
            const user = JSON.parse(stored);
            return this.db.users.find(u => u.id === user.id) || null;
        }
        return null;
    }

    updateCurrentUser(userData) {
        let user = this.getCurrentUser();
        if (user) {
            Object.assign(user, userData);
            this.updateUser(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
    }

    // --- USERS ---
    getUsers() { return this.db.users; }
    getSupportUsers() { return this.db.users.filter(u => u.role === 'tecnico' || u.role === 'admin'); }
    
    addUser(user) {
        user.id = Date.now();
        this.db.users.push(user);
        this.saveData();

        if (window.supabaseClient) {
            window.supabaseClient.from('users').insert([user]).then(({ error }) => {
                if (error) console.error('Erro ao inserir usuário na nuvem:', error);
            });
        }
    }

    updateUser(updatedUser) {
        const index = this.db.users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            this.db.users[index] = updatedUser;
            this.saveData();

            if (window.supabaseClient) {
                window.supabaseClient.from('users').update(updatedUser).eq('id', updatedUser.id).then(({ error }) => {
                    if (error) console.error('Erro ao atualizar usuário na nuvem:', error);
                });
            }
        }
    }

    deleteUser(id) {
        this.db.users = this.db.users.filter(u => u.id !== id);
        this.saveData();

        if (window.supabaseClient) {
            window.supabaseClient.from('users').delete().eq('id', id).then(({ error }) => {
                if (error) console.error('Erro ao excluir usuário na nuvem:', error);
            });
        }
    }

    // --- TICKETS ---
    getTickets() { return this.db.tickets; }
    
    addTicket(ticket) {
        ticket.id = Date.now();
        ticket.createdAt = new Date().toISOString();
        ticket.closedAt = null;
        this.db.tickets.push(ticket);
        this.saveData();

        if (window.supabaseClient) {
            window.supabaseClient.from('tickets').insert([ticket]).then(({ error }) => {
                if (error) console.error('Erro ao criar chamado na nuvem:', error);
            });
        }
    }

    updateTicket(id, updates) {
        const ticket = this.db.tickets.find(t => t.id === id);
        if (ticket) {
            Object.assign(ticket, updates);
            if (updates.status === 'Resolvido' && !ticket.closedAt) {
                ticket.closedAt = new Date().toISOString();
            } else if (updates.status !== 'Resolvido') {
                ticket.closedAt = null;
            }
            this.saveData();

            if (window.supabaseClient) {
                window.supabaseClient.from('tickets').update(updates).eq('id', id).then(({ error }) => {
                    if (error) console.error('Erro ao atualizar chamado na nuvem:', error);
                });
            }
        }
    }

    deleteTicket(id) {
        this.db.tickets = this.db.tickets.filter(t => t.id !== id);
        this.saveData();

        if (window.supabaseClient) {
            window.supabaseClient.from('tickets').delete().eq('id', id).then(({ error }) => {
                if (error) console.error('Erro ao excluir chamado na nuvem:', error);
            });
        }
    }

    deleteAllTickets() {
        this.db.tickets = [];
        this.saveData();

        if (window.supabaseClient) {
            window.supabaseClient.from('tickets').delete().neq('id', 0).then();
        }
    }

    // --- SETTINGS ---
    getSettings() { return this.db.settings; }
    updateSettings(settings) {
        Object.assign(this.db.settings, settings);
        this.saveData();

        if (window.supabaseClient) {
            window.supabaseClient.from('settings').update(settings).eq('id', 1).then(({ error }) => {
                if (error) console.error('Erro ao atualizar configurações na nuvem:', error);
            });
        }
    }

    getCategories() { return this.db.categories; }
    updateCategories(cats) { this.db.categories = cats; this.saveData(); }

    getStatuses() { return this.db.statuses; }
    updateStatuses(stats) { this.db.statuses = stats; this.saveData(); }
}

window.appStore = new Store();
