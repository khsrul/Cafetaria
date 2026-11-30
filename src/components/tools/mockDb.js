const IMG_BASE = `${process.env.PUBLIC_URL || ''}/uploads/image`;

export const todayStr = () => {
    const cal = new Date();
    return `${cal.getDate()}-${cal.getMonth() + 1}-${cal.getFullYear()}`;
};

const yesterdayStr = () => {
    const cal = new Date();
    cal.setDate(cal.getDate() - 1);
    return `${cal.getDate()}-${cal.getMonth() + 1}-${cal.getFullYear()}`;
};

export const formatRupiah = (num) => {
    const val = Number(num) || 0;
    return 'Rp ' + val.toLocaleString('id-ID');
};

const INITIAL_MENUS = [
    {
        id_menu: 1,
        nama_menu: 'Nasi Goreng Spesial',
        harga: 18000,
        kategori: 'Makanan',
        foto_menu: 'Nasi_Goreng.jpg',
        status_menu: 'Tersedia',
    },
    {
        id_menu: 2,
        nama_menu: 'Bakso Urat Komplit',
        harga: 15000,
        kategori: 'Makanan',
        foto_menu: 'Bakso.jpg',
        status_menu: 'Tersedia',
    },
    {
        id_menu: 3,
        nama_menu: 'Ketoprak Jakarta',
        harga: 14000,
        kategori: 'Makanan',
        foto_menu: 'Ketoprak.png',
        status_menu: 'Tersedia',
    },
    {
        id_menu: 4,
        nama_menu: 'Teh Es Manis',
        harga: 5000,
        kategori: 'Minuman',
        foto_menu: 'Teh_Es_Manis.jpg',
        status_menu: 'Tersedia',
    },
    {
        id_menu: 5,
        nama_menu: 'Es Sirup Segar',
        harga: 8000,
        kategori: 'Minuman',
        foto_menu: 'ABC.jpg',
        status_menu: 'Tersedia',
    },
    {
        id_menu: 6,
        nama_menu: 'Bakwan Goreng Crispy',
        harga: 7000,
        kategori: 'Cemilan',
        foto_menu: 'Bakwan.jpg',
        status_menu: 'Tersedia',
    },
    {
        id_menu: 7,
        nama_menu: 'Paket Cemilan Sore',
        harga: 12000,
        kategori: 'Cemilan',
        foto_menu: 'CDE.jpg',
        status_menu: 'Tersedia',
    },
];

const INITIAL_TABLES = [
    { id_meja: 'Meja 1', nama_meja: 'Meja 1', kapasitas: 4, area: 'Indoor', status: 'Tersedia' },
    { id_meja: 'Meja 2', nama_meja: 'Meja 2', kapasitas: 4, area: 'Indoor', status: 'Terisi' },
    { id_meja: 'Meja 3', nama_meja: 'Meja 3', kapasitas: 2, area: 'Window', status: 'Tersedia' },
    { id_meja: 'Meja 4', nama_meja: 'Meja 4', kapasitas: 4, area: 'Outdoor', status: 'Terisi' },
    { id_meja: 'Meja VIP 1', nama_meja: 'Meja VIP 1', kapasitas: 8, area: 'VIP Room', status: 'Tersedia' },
];

const INITIAL_ORDERS = [
    {
        id_pesanan: 101,
        id_menu: 1,
        nama_menu: 'Nasi Goreng Spesial',
        harga: 18000,
        jumlah: 2,
        nama_meja: 'Meja 2',
        catatan: 'Pedas sedang',
        status_pesanan: 'Diproses',
    },
    {
        id_pesanan: 102,
        id_menu: 4,
        nama_menu: 'Teh Es Manis',
        harga: 5000,
        jumlah: 2,
        nama_meja: 'Meja 2',
        catatan: 'Es batu normal',
        status_pesanan: 'Diproses',
    },
    {
        id_pesanan: 103,
        id_menu: 6,
        nama_menu: 'Bakwan Goreng Crispy',
        harga: 7000,
        jumlah: 1,
        nama_meja: 'Meja 4',
        catatan: 'Tambah sambal',
        status_pesanan: 'Diproses',
    },
];

const getInitialInvoices = () => [
    {
        id_struk: 1,
        struk: 'CF-2041',
        tanggal: todayStr(),
        nama_meja: 'Meja 1',
        nama_menu: 'Nasi Goreng Spesial',
        kategori: 'Makanan',
        foto_menu: 'Nasi_Goreng.jpg',
        harga: 18000,
        jumlah: 3,
        total_harga: 54000,
    },
    {
        id_struk: 2,
        struk: 'CF-2041',
        tanggal: todayStr(),
        nama_meja: 'Meja 1',
        nama_menu: 'Teh Es Manis',
        kategori: 'Minuman',
        foto_menu: 'Teh_Es_Manis.jpg',
        harga: 5000,
        jumlah: 3,
        total_harga: 15000,
    },
    {
        id_struk: 3,
        struk: 'CF-2042',
        tanggal: todayStr(),
        nama_meja: 'Meja 3',
        nama_menu: 'Bakso Urat Komplit',
        kategori: 'Makanan',
        foto_menu: 'Bakso.jpg',
        harga: 15000,
        jumlah: 2,
        total_harga: 30000,
    },
    {
        id_struk: 4,
        struk: 'CF-2042',
        tanggal: todayStr(),
        nama_meja: 'Meja 3',
        nama_menu: 'Bakwan Goreng Crispy',
        kategori: 'Cemilan',
        foto_menu: 'Bakwan.jpg',
        harga: 7000,
        jumlah: 2,
        total_harga: 14000,
    },
    {
        id_struk: 5,
        struk: 'CF-1988',
        tanggal: yesterdayStr(),
        nama_meja: 'Meja VIP 1',
        nama_menu: 'Ketoprak Jakarta',
        kategori: 'Makanan',
        foto_menu: 'Ketoprak.png',
        harga: 14000,
        jumlah: 4,
        total_harga: 56000,
    },
];

const readStorage = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw);
    } catch (e) {
        // ignore storage error
    }
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
};

const writeStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        // ignore quota error
    }
};

export const getMenuImageUrl = (fotoMenu) => {
    if (!fotoMenu) return `${IMG_BASE}/menu/Nasi_Goreng.jpg`;
    if (fotoMenu.startsWith('data:') || fotoMenu.startsWith('http')) return fotoMenu;
    return `${IMG_BASE}/menu/${fotoMenu}`;
};

export const getUserImageUrl = (fotoUser) => {
    if (!fotoUser) return `${IMG_BASE}/users/admin.jpg`;
    if (fotoUser.startsWith('data:') || fotoUser.startsWith('http')) return fotoUser;
    return `${IMG_BASE}/users/${fotoUser}`;
};

export const mockMenus = {
    getAll: () => readStorage('demo_menus', INITIAL_MENUS),
    saveAll: (list) => writeStorage('demo_menus', list),
};

export const mockTables = {
    getAll: () => {
        const list = readStorage('demo_tables', INITIAL_TABLES);
        return list.map((t) => ({
            kapasitas: 4,
            area: 'Indoor',
            status: 'Tersedia',
            ...t,
        }));
    },
    saveAll: (list) => writeStorage('demo_tables', list),
};

export const mockOrders = {
    getAll: () => readStorage('demo_orders', INITIAL_ORDERS),
    saveAll: (list) => writeStorage('demo_orders', list),
};

export const mockInvoices = {
    getAll: () => readStorage('demo_invoices', getInitialInvoices()),
    saveAll: (list) => writeStorage('demo_invoices', list),
};
