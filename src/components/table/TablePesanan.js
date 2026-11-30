import React, { useState } from 'react'
import { Button, Table } from 'react-bootstrap';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import Invoice from '../modal/Invoice';
import Pagination from '../pagination';
import { displayAlert } from '../tools/store/Notification';
import { getDataOrder, getInvoiceId, orderVersion } from '../tools/store/Order';
import { theme } from '../tools/store/Theme';
import { mockInvoices, mockMenus, mockOrders } from '../tools/mockDb';

const TablePesanan = () => {
    const [currentTheme] = useRecoilState(theme);
    const [getInvoice, setInvoice] = useRecoilState(getInvoiceId);
    const getData = useRecoilValue(getDataOrder);
    const [showNotif, setShowNotif] = useRecoilState(displayAlert);
    const bumpOrderVersion = useSetRecoilState(orderVersion);

    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage] = useState(7);
    const [getDtInvoice, setDtInvoice] = useState({
        struk: '',
        tanggal: '',
        meja: '',
    });
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    let dataOrder = {};
    const rowSpan = getData.reduce((result, item, key) => {
        if (dataOrder[item.nama_meja] === undefined) {
            dataOrder[item.nama_meja] = key;
            result[key] = 1;
        } else {
            const firstIndex = dataOrder[item.nama_meja];
            if (
                firstIndex === key - 1 ||
                (item.nama_meja === getData[key - 1].nama_meja && result[key - 1] === 0)
            ) {
                result[firstIndex]++;
                result[key] = 0;
            } else {
                result[key] = 1;
                dataOrder[item.nama_meja] = key;
            }
        }
        return result;
    }, []);

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = getData.slice(indexOfFirstPost, indexOfLastPost);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const togglePrint = (index) => {
        const calender = new Date();
        const today = calender.getDate() + '-' + (calender.getMonth() + 1) + '-' + calender.getFullYear();
        const struk = 'CF-' + Math.floor(1000 + Math.random() * 9000);

        const menus = mockMenus.getAll();
        const allOrders = mockOrders.getAll();
        const allInvoices = mockInvoices.getAll();
        const count = rowSpan[index] || 1;
        const targetIds = new Set();
        const createdInvoices = [];

        for (let i = 0; i < count; i++) {
            const ord = getData[i + index];
            if (!ord) continue;
            targetIds.add(ord.id_pesanan);
            const menuRef = menus.find((m) => m.nama_menu === ord.nama_menu) || {};
            createdInvoices.push({
                id_struk: Date.now() + i,
                struk: struk,
                tanggal: today,
                nama_meja: ord.nama_meja,
                nama_menu: ord.nama_menu,
                kategori: menuRef.kategori || 'Makanan',
                foto_menu: menuRef.foto_menu || 'Nasi_Goreng.jpg',
                harga: Number(ord.harga),
                jumlah: Number(ord.jumlah),
                total_harga: Number(ord.jumlah) * Number(ord.harga),
            });
        }

        const updatedOrders = allOrders.map((o) =>
            targetIds.has(o.id_pesanan) ? { ...o, status_pesanan: 'Selesai' } : o
        );

        mockOrders.saveAll(updatedOrders);
        mockInvoices.saveAll([...createdInvoices, ...allInvoices]);

        setDtInvoice({
            struk: struk,
            tanggal: today,
            meja: getData[index]?.nama_meja || '',
        });
        setInvoice(struk);
        bumpOrderVersion((v) => v + 1);

        setShowNotif({
            display: true,
            bg: 'primary',
            text: 'Menyiapkan data untuk diprint...',
        });
        setTimeout(() => {
            setShowNotif({ display: false, bg: '', text: '' });
        }, 3000);

        handleShow();
    }

    return (
        <>
            <Table responsive className='mt-3'>
                <thead>
                    <tr>
                        <th className={currentTheme === "light" ? 'text-dark' : 'text-white'}>Nama Menu</th>
                        <th className={currentTheme === "light" ? 'text-dark text-center' : 'text-white text-center'}>Jumlah</th>
                        <th className={currentTheme === "light" ? 'text-dark text-center' : 'text-white text-center'}>Nomor Meja</th>
                        <th className={currentTheme === "light" ? 'text-dark text-center' : 'text-white text-center'}>Catatan</th>
                        <th className={currentTheme === "light" ? 'text-dark text-center' : 'text-white text-center'}>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        getData.length == 0 ?
                            <tr>
                                <td colSpan={5} className={currentTheme == "light" ? 'text-dark text-center' : 'text-white text-center'}><b>Tidak ada pesanan</b></td>
                            </tr>
                            :
                            currentPosts.map((dataOrder, index) => {
                                const globalIdx = indexOfFirstPost + index;
                                return (
                                    <tr key={dataOrder.id_pesanan}>
                                        <td className={currentTheme === "light" ? 'text-dark' : 'text-white'}>{dataOrder.nama_menu}</td>
                                        <td className={currentTheme === "light" ? 'text-dark text-center' : 'text-white text-center'}>{dataOrder.jumlah}</td>
                                        {rowSpan[globalIdx] > 0 && (
                                            <td style={{ verticalAlign: 'middle', textAlign: 'center' }} rowSpan={rowSpan[globalIdx]} className={currentTheme === "light" ? 'text-dark' : 'text-white'}>{dataOrder.nama_meja}</td>
                                        )}
                                        <td className={currentTheme === "light" ? 'text-dark text-center' : 'text-white text-center'}>{dataOrder.catatan}</td>
                                        {rowSpan[globalIdx] > 0 && (
                                            <td style={{ verticalAlign: 'middle', textAlign: 'center' }} rowSpan={rowSpan[globalIdx]}>
                                                <Button size='sm' variant='primary' onClick={() => togglePrint(globalIdx)}><i className="fa-solid fa-print"></i> Cetak Struk</Button>
                                            </td>
                                        )}
                                    </tr>
                                );
                            })
                    }
                </tbody>
            </Table>
            <div className='d-flex justify-content-end flex-wrap mt-1'>
                <Pagination
                    show={show}
                    close={handleClose}
                    currentPage={currentPage}
                    postsPerPage={postsPerPage}
                    totalPosts={getData.length}
                    paginate={paginate}
                />
            </div>
            <Invoice
                show={show}
                close={handleClose}
                struk={getDtInvoice.struk}
                tanggal={getDtInvoice.tanggal}
                meja={getDtInvoice.meja}
            />
        </>
    )
}

export default TablePesanan
