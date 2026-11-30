import { atom, selector } from 'recoil'
import { mockMenus } from '../mockDb'

const menuVersion = atom({
    key: 'menuVersion',
    default: 0,
})

const getValueMenu = atom({
    key: 'getValueMenu',
    default: '',
})

const dataMenuAdm = selector({
    key: 'dataMenu',
    get: ({ get }) => {
        get(menuVersion);
        const value = get(getValueMenu).trim().toLowerCase();
        const allMenus = mockMenus.getAll();

        if (!value) {
            return allMenus;
        }
        return allMenus.filter((m) =>
            m.nama_menu.toLowerCase().includes(value) ||
            m.kategori.toLowerCase().includes(value) ||
            m.status_menu.toLowerCase().includes(value)
        );
    }
})

const getCategoryMenu = atom({
    key: 'getCategoryMenu',
    default: '',
})

const dataMenuUser = selector({
    key: 'data-menu',
    get: ({ get }) => {
        get(menuVersion);
        const category = get(getCategoryMenu).trim().toLowerCase();
        const availableMenus = mockMenus.getAll().filter((m) => m.status_menu === 'Tersedia');

        if (category === '') {
            return availableMenus;
        }
        if (category === 'makanan' || category === 'minuman' || category === 'cemilan') {
            return availableMenus.filter((m) => m.kategori.toLowerCase() === category);
        }
        return availableMenus.filter((m) =>
            m.nama_menu.toLowerCase().includes(category) ||
            m.kategori.toLowerCase().includes(category)
        );
    }
})

export { menuVersion, getValueMenu, dataMenuAdm, getCategoryMenu, dataMenuUser };
