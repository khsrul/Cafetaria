import { atom, selector } from 'recoil';
import { mockInvoices } from '../mockDb';
import { orderVersion } from './Order';

const getFilterChart = atom({
    key: 'getFilterChart',
    default: 'Hari ini',
});

const getChartData = selector({
    key: 'getChartData',
    get: ({ get }) => {
        get(orderVersion);
        const filter = get(getFilterChart);
        const invoices = mockInvoices.getAll();

        const cal = new Date();
        const today = `${cal.getDate()}-${cal.getMonth() + 1}-${cal.getFullYear()}`;
        const yesterdayCal = new Date();
        yesterdayCal.setDate(yesterdayCal.getDate() - 1);
        const yesterday = `${yesterdayCal.getDate()}-${yesterdayCal.getMonth() + 1}-${yesterdayCal.getFullYear()}`;

        let filtered = invoices;
        if (filter === 'Hari ini') {
            filtered = invoices.filter((i) => i.tanggal === today);
        } else if (filter === 'Kemarin') {
            filtered = invoices.filter((i) => i.tanggal === yesterday);
        }

        if (filtered.length === 0) {
            filtered = invoices;
        }

        const grouped = {};
        filtered.forEach((item) => {
            if (!grouped[item.nama_menu]) {
                grouped[item.nama_menu] = {
                    nama_menu: item.nama_menu,
                    jumlah: 0,
                };
            }
            grouped[item.nama_menu].jumlah += Number(item.jumlah) || 0;
        });

        return Object.values(grouped).sort((a, b) => b.jumlah - a.jumlah);
    }
});

export { getFilterChart, getChartData };
