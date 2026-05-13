const DB_KEY = 'techsupport_db';

// Initial default state
const initialState = {
    users: [
        { id: 1, username: 'admin', password: '123', name: 'Administrador', role: 'admin', email: 'admin@techsupport.pro', phone: '', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVJyHYwAtZwfuc9eBeJg7-TWYbwnAWZZnAcklY3FSFiIf5tCIzrTCZnNJaTjWpWAXLJ80cQ59iNZ30dyPSK5KuFrsXKihW2p6PZeGDXPEHl-JxIseboSpvAw3pKpVg7mm9hTF1o3jJ5uibas3EdZ42fuOfIOPGR8GdqJ2k_Vx1jROuZCHGBHTM3e_1-X23Nyx_ih6yPSwsbCVkM4vV2sMZJrYW7clDs6r0Q8lPPbxOFOOjMMOwxHDcPe78Sz0i2iz8V5fygXWJ6VM' }
    ],
    tickets: [],
    settings: {
        title: 'TechSupport PRO',
        subtitle: 'Management Hub',
        logo: '',
        helpText: 'Dúvidas? Entre em contato com o suporte.',
        helpEmail: 'suporte@empresa.com',
        helpSite: 'www.empresa.com',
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
            this.saveData();
        }
    }

    saveData() {
        localStorage.setItem(DB_KEY, JSON.stringify(this.db));
        window.dispatchEvent(new Event('db_updated'));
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
            // Refresh user data from db just in case it was updated
            const user = JSON.parse(stored);
            return this.db.users.find(u => u.id === user.id);
        }
        return null;
    }

    updateCurrentUser(userData) {
        let user = this.getCurrentUser();
        if(user) {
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
    }

    updateUser(updatedUser) {
        const index = this.db.users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            this.db.users[index] = updatedUser;
            this.saveData();
        }
    }

    deleteUser(id) {
        this.db.users = this.db.users.filter(u => u.id !== id);
        this.saveData();
    }

    // --- TICKETS ---
    getTickets() { return this.db.tickets; }
    
    addTicket(ticket) {
        ticket.id = Date.now();
        ticket.createdAt = new Date().toISOString();
        ticket.closedAt = null;
        this.db.tickets.push(ticket);
        this.saveData();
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
        }
    }

    deleteTicket(id) {
        this.db.tickets = this.db.tickets.filter(t => t.id !== id);
        this.saveData();
    }

    deleteAllTickets() {
        this.db.tickets = [];
        this.saveData();
    }

    // --- SETTINGS ---
    getSettings() { return this.db.settings; }
    updateSettings(settings) {
        Object.assign(this.db.settings, settings);
        this.saveData();
    }

    getCategories() { return this.db.categories; }
    updateCategories(cats) { this.db.categories = cats; this.saveData(); }

    getStatuses() { return this.db.statuses; }
    updateStatuses(stats) { this.db.statuses = stats; this.saveData(); }
}

window.appStore = new Store();
