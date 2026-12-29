/** Carrega os usuários de data/users.json e guarda qual está selecionado. */

const USERS_URL = new URL("../data/users.json", import.meta.url);
const STORAGE_KEY = "moviemind:userId";

let usersPromise = null;

async function fetchUsers() {
    const response = await fetch(USERS_URL);

    if (!response.ok) {
        throw new Error(`Erro ao carregar usuários: ${response.status}`);
    }

    return response.json();
}

// O localStorage pode estar bloqueado no navegador
function readSavedId() {
    try {
        return Number(localStorage.getItem(STORAGE_KEY));
    } catch {
        return null;
    }
}

function saveId(id) {
    try {
        localStorage.setItem(STORAGE_KEY, id);
    } catch {
        // segue sem salvar a escolha
    }
}

const UserService = {
    getAll() {
        if (!usersPromise) {
            usersPromise = fetchUsers().catch((error) => {
                usersPromise = null;
                throw error;
            });
        }

        return usersPromise;
    },

    async getById(id) {
        const users = await this.getAll();
        return users.find((user) => user.id === Number(id)) ?? null;
    },

    /** Usuário salvo ou, se não houver, o primeiro da lista. */
    async getCurrent() {
        const users = await this.getAll();
        return (await this.getById(readSavedId())) ?? users[0] ?? null;
    },

    async select(id) {
        const user = await this.getById(id);
        if (user) saveId(user.id);
        return user;
    }
};

export default UserService;