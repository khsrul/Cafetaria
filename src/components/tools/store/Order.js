import { atom, selector } from 'recoil';
import { mockInvoices, mockOrders } from '../mockDb';

const orderVersion = atom({
    key: 'orderVersion',
    default: 0,
});

const getDataOrder = selector({
    key: 'getDataOrder',
    get: ({ get }) => {
        get(orderVersion);
        return mockOrders.getAll().filter((o) => o.status_pesanan === 'Diproses');
    }
});

const getInvoiceId = atom({
    key: 'getInvoiceId',
    default: '',
});

const getDataSold = selector({
    key: 'getDataSold',
    get: ({ get }) => {
        get(orderVersion);
        const invoiceId = get(getInvoiceId).trim().toLowerCase();
        const allInvoices = mockInvoices.getAll();
        if (!invoiceId) {
            return allInvoices;
        }
        return allInvoices.filter((inv) => inv.struk.toLowerCase().includes(invoiceId));
    }
});

const dataInvoice = selector({
    key: 'dataInvoice',
    get: ({ get }) => {
        get(orderVersion);
        const getId = get(getInvoiceId);
        if (!getId) {
            return null;
        }
        return mockInvoices.getAll().filter((inv) => inv.struk === getId);
    }
});

export { orderVersion, getDataOrder, getDataSold, getInvoiceId, dataInvoice };
