import { atom, selector } from 'recoil';
import { mockInvoices, mockMenus } from '../mockDb';
import { orderVersion } from './Order';

const getInputSoldItem = atom({
    key: 'getInputSoldItem',
    default: '',
});

const getSoldItem = selector({
    key: 'getSoldItem',
    get: ({ get }) => {
        get(orderVersion);
        const category = get(getInputSoldItem);
        const invoices = mockInvoices.getAll();
        const menus = mockMenus.getAll();

        const grouped = {};
        invoices.forEach((inv) => {
            const menuRef = menus.find((m) => m.nama_menu === inv.nama_menu) || {};
            const itemCat = inv.kategori || menuRef.kategori || 'Makanan';
            if (category && itemCat !== category) return;

            if (!grouped[inv.nama_menu]) {
                grouped[inv.nama_menu] = {
                    id_struk: inv.id_struk,
                    nama_menu: inv.nama_menu,
                    harga: inv.harga || menuRef.harga || 0,
                    kategori: itemCat,
                    foto_menu: inv.foto_menu || menuRef.foto_menu || 'Nasi_Goreng.jpg',
                    jumlah: 0,
                };
            }
            grouped[inv.nama_menu].jumlah += Number(inv.jumlah) || 0;
        });

        return Object.values(grouped).sort((a, b) => b.jumlah - a.jumlah);
    }
});

export { getInputSoldItem, getSoldItem };
