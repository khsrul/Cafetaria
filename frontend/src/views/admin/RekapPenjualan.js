import React, { useMemo, useState } from 'react';
import { Container, Row, Col, Table, Button, Form, Badge, InputGroup } from 'react-bootstrap';
import { useRecoilState, useRecoilValue } from 'recoil';
import { panelShow } from '../../components/tools/store/Sidebar';
import { theme } from '../../components/tools/store/Theme';
import { getDataSold } from '../../components/tools/store/Order';

const formatRupiah = (val) => {
    const num = Number(val) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
};

const RekapPenjualan = () => {
    const [displayPanel] = useRecoilState(panelShow);
    const [currentTheme] = useRecoilState(theme);
    const rawSold = useRecoilValue(getDataSold);
    const soldList = Array.isArray(rawSold) ? rawSold : [];

    const [filterKategori, setFilterKategori] = useState('Semua');
    const [filterTanggal, setFilterTanggal] = useState('');
    const [searchStruk, setSearchStruk] = useState('');

    const isLight = currentTheme === 'light';

    const filteredData = useMemo(() => {
        return soldList.filter((item) => {
            const cat = (item.kategori || 'Umum').toLowerCase();
            const matchKat = filterKategori === 'Semua' || cat === filterKategori.toLowerCase();
            const matchTgl = !filterTanggal || (item.tanggal || '').includes(filterTanggal);
            const q = searchStruk.toLowerCase();
            const matchSearch =
                !q ||
                (item.struk || '').toLowerCase().includes(q) ||
                (item.nama_menu || '').toLowerCase().includes(q) ||
                (item.nama_meja || '').toLowerCase().includes(q);
            return matchKat && matchTgl && matchSearch;
        });
    }, [soldList, filterKategori, filterTanggal, searchStruk]);

    // Summary metrics
    const totalPendapatan = useMemo(
        () => filteredData.reduce((sum, item) => sum + (Number(item.total_harga) || Number(item.harga || 0) * Number(item.jumlah || 0)), 0),
        [filteredData]
    );
    const totalItemTerjual = useMemo(
        () => filteredData.reduce((sum, item) => sum + (Number(item.jumlah) || 0), 0),
        [filteredData]
    );
    const totalTransaksi = useMemo(
        () => new Set(filteredData.map((item) => item.struk)).size,
        [filteredData]
    );
    const rataRataTransaksi = totalTransaksi > 0 ? Math.round(totalPendapatan / totalTransaksi) : 0;

    // Rekap per Menu
    const rekapPerMenu = useMemo(() => {
        const map = {};
        filteredData.forEach((item) => {
            const key = item.nama_menu || 'Item';
            if (!map[key]) {
                map[key] = {
                    nama_menu: key,
                    kategori: item.kategori || '-',
                    harga: Number(item.harga) || 0,
                    qty: 0,
                    omzet: 0,
                };
            }
            map[key].qty += Number(item.jumlah) || 0;
            map[key].omzet += Number(item.total_harga) || Number(item.harga || 0) * Number(item.jumlah || 0);
        });
        return Object.values(map).sort((a, b) => b.qty - a.qty);
    }, [filteredData]);

    // Export Excel (.xls HTML Spreadsheet compatible with Microsoft Excel & LibreOffice)
    const handleExportExcel = () => {
        const periodLabel = filterTanggal || 'Semua Periode';
        const rowsHtml = filteredData
            .map(
                (item, idx) => `
                <tr>
                    <td style="text-align:center;">${idx + 1}</td>
                    <td>${item.struk || '-'}</td>
                    <td style="text-align:center;">${item.tanggal || '-'}</td>
                    <td style="text-align:center;">${item.nama_meja || '-'}</td>
                    <td>${item.nama_menu || '-'}</td>
                    <td>${item.kategori || '-'}</td>
                    <td style="text-align:right;">${Number(item.harga) || 0}</td>
                    <td style="text-align:center;">${Number(item.jumlah) || 0}</td>
                    <td style="text-align:right;">${Number(item.total_harga) || 0}</td>
                </tr>`
            )
            .join('');

        const menuSummaryHtml = rekapPerMenu
            .map(
                (m, idx) => `
                <tr>
                    <td style="text-align:center;">${idx + 1}</td>
                    <td>${m.nama_menu}</td>
                    <td>${m.kategori}</td>
                    <td style="text-align:center;">${m.qty}</td>
                    <td style="text-align:right;">${m.omzet}</td>
                </tr>`
            )
            .join('');

        const excelContent = `
            <html xmlns:o="urn:schemas-microsoft-com:office:office"
                  xmlns:x="urn:schemas-microsoft-com:office:excel"
                  xmlns="http://www.w3.org/TR/REC-html40">
            <head><meta charset="UTF-8"></head>
            <body>
                <h3>LAPORAN REKAP PENJUALAN - CAFEKU</h3>
                <p>Filter Periode: ${periodLabel} | Kategori: ${filterKategori}</p>
                <table border="1" cellpadding="5" cellspacing="0">
                    <tr style="background:#2079B6;color:#fff;font-weight:bold;">
                        <th>Total Transaksi</th>
                        <th>Total Item Terjual</th>
                        <th>Rata-Rata / Struk</th>
                        <th>Total Pendapatan (Rp)</th>
                    </tr>
                    <tr>
                        <td style="text-align:center;">${totalTransaksi}</td>
                        <td style="text-align:center;">${totalItemTerjual}</td>
                        <td style="text-align:right;">${rataRataTransaksi}</td>
                        <td style="text-align:right;font-weight:bold;">${totalPendapatan}</td>
                    </tr>
                </table>
                <br/>
                <h4>Detail Transaksi Penjualan</h4>
                <table border="1" cellpadding="5" cellspacing="0">
                    <thead>
                        <tr style="background:#2079B6;color:#fff;font-weight:bold;">
                            <th>No</th>
                            <th>No. Struk</th>
                            <th>Tanggal</th>
                            <th>Meja</th>
                            <th>Nama Menu</th>
                            <th>Kategori</th>
                            <th>Harga Satuan (Rp)</th>
                            <th>Qty</th>
                            <th>Total Harga (Rp)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                        <tr style="font-weight:bold;background:#f2f2f2;">
                            <td colspan="7" style="text-align:right;">GRAND TOTAL</td>
                            <td style="text-align:center;">${totalItemTerjual}</td>
                            <td style="text-align:right;">${totalPendapatan}</td>
                        </tr>
                    </tbody>
                </table>
                <br/>
                <h4>Ringkasan Penjualan per Menu</h4>
                <table border="1" cellpadding="5" cellspacing="0">
                    <thead>
                        <tr style="background:#198754;color:#fff;font-weight:bold;">
                            <th>No</th>
                            <th>Nama Menu</th>
                            <th>Kategori</th>
                            <th>Total Terjual</th>
                            <th>Total Omzet (Rp)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${menuSummaryHtml}
                    </tbody>
                </table>
            </body>
            </html>
        `;

        const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const dateStamp = new Date().toISOString().slice(0, 10);
        link.href = url;
        link.download = `Rekap_Penjualan_Cafeku_${dateStamp}.xls`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div style={{ backgroundColor: isLight ? '#fff' : '#06374e', minHeight: '100vh' }} className={displayPanel ? 'container-pages' : 'container-side'}>
            <Container fluid>
                <Row>
                    <Col>
                        <div className='header-page d-flex justify-content-between align-items-center flex-wrap gap-2'>
                            <h4 className={isLight ? 'text-dark mb-0' : 'text-white mb-0'}>Rekap Penjualan</h4>
                            <Button variant='success' size='sm' onClick={handleExportExcel} disabled={filteredData.length === 0}>
                                <i className='fa-solid fa-file-excel me-1'></i> Export Excel (.xls)
                            </Button>
                        </div>

                        {/* KPI Summary Cards */}
                        <Row className='g-3 mb-4'>
                            <Col md={3} xs={6}>
                                <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                    <span className='text-muted d-block' style={{ fontSize: '13px' }}>Total Pendapatan</span>
                                    <h4 className='text-success mb-0 mt-1'>{formatRupiah(totalPendapatan)}</h4>
                                </div>
                            </Col>
                            <Col md={3} xs={6}>
                                <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                    <span className='text-muted d-block' style={{ fontSize: '13px' }}>Total Transaksi</span>
                                    <h4 className={isLight ? 'text-dark mb-0 mt-1' : 'text-white mb-0 mt-1'}>{totalTransaksi} Struk</h4>
                                </div>
                            </Col>
                            <Col md={3} xs={6}>
                                <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                    <span className='text-muted d-block' style={{ fontSize: '13px' }}>Item Terjual</span>
                                    <h4 className={isLight ? 'text-primary mb-0 mt-1' : 'text-info mb-0 mt-1'}>{totalItemTerjual} Porsi</h4>
                                </div>
                            </Col>
                            <Col md={3} xs={6}>
                                <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                    <span className='text-muted d-block' style={{ fontSize: '13px' }}>Rata-rata / Transaksi</span>
                                    <h4 className={isLight ? 'text-dark mb-0 mt-1' : 'text-white mb-0 mt-1'}>{formatRupiah(rataRataTransaksi)}</h4>
                                </div>
                            </Col>
                        </Row>

                        {/* Filter Bar */}
                        <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page mb-4'>
                            <Row className='g-2 align-items-end'>
                                <Col md={4} xs={12}>
                                    <Form.Label className={isLight ? 'text-dark small mb-1' : 'text-white small mb-1'}>Cari Struk / Menu / Meja</Form.Label>
                                    <InputGroup size='sm'>
                                        <InputGroup.Text><i className='fa-solid fa-search'></i></InputGroup.Text>
                                        <Form.Control
                                            placeholder='Ketik no. struk, nama menu, atau meja...'
                                            value={searchStruk}
                                            onChange={(e) => setSearchStruk(e.target.value)}
                                        />
                                    </InputGroup>
                                </Col>
                                <Col md={3} xs={6}>
                                    <Form.Label className={isLight ? 'text-dark small mb-1' : 'text-white small mb-1'}>Kategori Menu</Form.Label>
                                    <Form.Select size='sm' value={filterKategori} onChange={(e) => setFilterKategori(e.target.value)}>
                                        <option value='Semua'>Semua Kategori</option>
                                        <option value='Makanan'>Makanan</option>
                                        <option value='Minuman'>Minuman</option>
                                        <option value='Cemilan'>Cemilan</option>
                                    </Form.Select>
                                </Col>
                                <Col md={3} xs={6}>
                                    <Form.Label className={isLight ? 'text-dark small mb-1' : 'text-white small mb-1'}>Filter Tanggal (DD/MM/YYYY)</Form.Label>
                                    <Form.Control
                                        size='sm'
                                        type='text'
                                        placeholder='Contoh: 30/11/2026'
                                        value={filterTanggal}
                                        onChange={(e) => setFilterTanggal(e.target.value)}
                                    />
                                </Col>
                                <Col md={2} xs={12} className='d-grid'>
                                    <Button
                                        size='sm'
                                        variant='outline-secondary'
                                        onClick={() => {
                                            setFilterKategori('Semua');
                                            setFilterTanggal('');
                                            setSearchStruk('');
                                        }}
                                    >
                                        Reset Filter
                                    </Button>
                                </Col>
                            </Row>
                        </div>

                        <Row className='g-4'>
                            {/* Detail Transaksi */}
                            <Col lg={8} xs={12}>
                                <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                    <h6 className={isLight ? 'text-dark fw-bold mb-3 text-uppercase' : 'text-white fw-bold mb-3 text-uppercase'}>
                                        Rincian Transaksi Penjualan ({filteredData.length})
                                    </h6>
                                    <Table responsive hover className='align-middle mb-0'>
                                        <thead>
                                            <tr>
                                                <th className={isLight ? 'text-dark' : 'text-white'}>No. Struk</th>
                                                <th className={isLight ? 'text-dark' : 'text-white'}>Tanggal</th>
                                                <th className={isLight ? 'text-dark' : 'text-white'}>Meja</th>
                                                <th className={isLight ? 'text-dark' : 'text-white'}>Menu</th>
                                                <th className={isLight ? 'text-dark text-center' : 'text-white text-center'}>Qty</th>
                                                <th className={isLight ? 'text-dark text-end' : 'text-white text-end'}>Subtotal</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.length === 0 ? (
                                                <tr>
                                                    <td colSpan={6} className='text-center py-4 text-muted'>Tidak ada data penjualan pada filter ini</td>
                                                </tr>
                                            ) : (
                                                filteredData.map((item) => (
                                                    <tr key={item.id_struk}>
                                                        <td className={isLight ? 'text-dark fw-semibold' : 'text-white fw-semibold'}>{item.struk}</td>
                                                        <td className={isLight ? 'text-dark' : 'text-white'}>{item.tanggal}</td>
                                                        <td className={isLight ? 'text-dark' : 'text-white'}>{item.nama_meja}</td>
                                                        <td className={isLight ? 'text-dark' : 'text-white'}>
                                                            {item.nama_menu}
                                                            {item.kategori && (
                                                                <Badge bg='secondary' className='ms-2' style={{ fontSize: '10px' }}>
                                                                    {item.kategori}
                                                                </Badge>
                                                            )}
                                                        </td>
                                                        <td className={isLight ? 'text-dark text-center' : 'text-white text-center'}>{item.jumlah}</td>
                                                        <td className={isLight ? 'text-dark text-end fw-bold' : 'text-white text-end fw-bold'}>
                                                            {formatRupiah(item.total_harga)}
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </Table>
                                </div>
                            </Col>

                            {/* Ringkasan per Menu */}
                            <Col lg={4} xs={12}>
                                <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                    <h6 className={isLight ? 'text-dark fw-bold mb-3 text-uppercase' : 'text-white fw-bold mb-3 text-uppercase'}>
                                        Rekap per Menu
                                    </h6>
                                    <Table responsive className='align-middle mb-0'>
                                        <thead>
                                            <tr>
                                                <th className={isLight ? 'text-dark' : 'text-white'}>Menu</th>
                                                <th className={isLight ? 'text-dark text-center' : 'text-white text-center'}>Terjual</th>
                                                <th className={isLight ? 'text-dark text-end' : 'text-white text-end'}>Omzet</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {rekapPerMenu.length === 0 ? (
                                                <tr>
                                                    <td colSpan={3} className='text-center py-4 text-muted'>Belum ada data</td>
                                                </tr>
                                            ) : (
                                                rekapPerMenu.map((m) => (
                                                    <tr key={m.nama_menu}>
                                                        <td className={isLight ? 'text-dark' : 'text-white'}>{m.nama_menu}</td>
                                                        <td className={isLight ? 'text-dark text-center' : 'text-white text-center'}>{m.qty}</td>
                                                        <td className={isLight ? 'text-dark text-end fw-semibold' : 'text-white text-end fw-semibold'}>
                                                            {formatRupiah(m.omzet)}
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </Table>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default RekapPenjualan;
