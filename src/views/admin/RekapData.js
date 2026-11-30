import React, { useMemo, useState } from 'react';
import { Badge, Button, Card, Col, Container, Form, InputGroup, Row, Table } from 'react-bootstrap';
import { useRecoilState, useRecoilValue } from 'recoil';
import { panelShow } from '../../components/tools/store/Sidebar';
import { theme } from '../../components/tools/store/Theme';
import { orderVersion } from '../../components/tools/store/Order';
import { displayAlert } from '../../components/tools/store/Notification';
import { formatRupiah, mockInvoices, todayStr } from '../../components/tools/mockDb';
import { exportRekapToExcel } from '../../components/tools/exportExcel';

const RekapData = () => {
    const [displayPanel] = useRecoilState(panelShow);
    const [currentTheme] = useRecoilState(theme);
    const ordVer = useRecoilValue(orderVersion);
    const [, setShowNotif] = useRecoilState(displayAlert);

    const [filterPeriode, setFilterPeriode] = useState('Semua');
    const [filterKategori, setFilterKategori] = useState('Semua');
    const [filterMeja, setFilterMeja] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');

    const isLight = currentTheme === 'light';
    const cardBg = isLight ? '#ffffff' : '#0f172a';
    const pageBg = isLight ? '#f8fafc' : '#020617';
    const textCls = isLight ? 'text-dark' : 'text-white';
    const mutedCls = isLight ? 'text-muted' : 'text-secondary';

    const allInvoices = useMemo(() => {
        void ordVer;
        return mockInvoices.getAll();
    }, [ordVer]);

    const mejaOptions = useMemo(() => {
        const unique = new Set(allInvoices.map((i) => i.nama_meja).filter(Boolean));
        return ['Semua', ...Array.from(unique)];
    }, [allInvoices]);

    const filteredRows = useMemo(() => {
        const today = todayStr();
        return allInvoices.filter((item) => {
            if (filterPeriode === 'Hari Ini' && item.tanggal !== today) return false;
            if (filterPeriode === 'Sebelumnya' && item.tanggal === today) return false;
            if (filterKategori !== 'Semua' && (item.kategori || '').toLowerCase() !== filterKategori.toLowerCase()) {
                return false;
            }
            if (filterMeja !== 'Semua' && item.nama_meja !== filterMeja) return false;
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const match =
                    (item.struk || '').toLowerCase().includes(q) ||
                    (item.nama_menu || '').toLowerCase().includes(q) ||
                    (item.nama_meja || '').toLowerCase().includes(q);
                if (!match) return false;
            }
            return true;
        });
    }, [allInvoices, filterPeriode, filterKategori, filterMeja, searchQuery]);

    // Ringkasan KPI
    const summary = useMemo(() => {
        const omzet = filteredRows.reduce((acc, r) => acc + Number(r.total_harga || 0), 0);
        const totalItem = filteredRows.reduce((acc, r) => acc + Number(r.jumlah || 0), 0);
        const totalStruk = new Set(filteredRows.map((r) => r.struk)).size;
        const rataRata = totalStruk > 0 ? Math.round(omzet / totalStruk) : 0;
        return { omzet, totalItem, totalStruk, rataRata };
    }, [filteredRows]);

    // Rekap per Kategori
    const categoryBreakdown = useMemo(() => {
        const map = {};
        filteredRows.forEach((r) => {
            const cat = r.kategori || 'Lainnya';
            if (!map[cat]) map[cat] = { kategori: cat, qty: 0, total: 0 };
            map[cat].qty += Number(r.jumlah || 0);
            map[cat].total += Number(r.total_harga || 0);
        });
        return Object.values(map).sort((a, b) => b.total - a.total);
    }, [filteredRows]);

    const handleExportExcel = () => {
        if (filteredRows.length === 0) {
            setShowNotif({ display: true, bg: 'danger', text: 'Tidak ada data untuk diekspor ke Excel' });
            setTimeout(() => setShowNotif({ display: false, bg: '', text: '' }), 3000);
            return;
        }
        const dateStamp = new Date().toISOString().slice(0, 10);
        exportRekapToExcel({
            rows: filteredRows,
            filename: `Rekap_Penjualan_Cafeku_${dateStamp}.xls`,
            periodLabel: `Periode: ${filterPeriode} | Kategori: ${filterKategori} | Meja: ${filterMeja}`,
        });
        setShowNotif({
            display: true,
            bg: 'success',
            text: `Berhasil mengunduh Rekap_Penjualan_Cafeku_${dateStamp}.xls`,
        });
        setTimeout(() => setShowNotif({ display: false, bg: '', text: '' }), 3500);
    };

    const handleResetFilter = () => {
        setFilterPeriode('Semua');
        setFilterKategori('Semua');
        setFilterMeja('Semua');
        setSearchQuery('');
    };

    return (
        <div style={{ backgroundColor: pageBg, minHeight: '100vh' }} className={displayPanel ? 'container-pages' : 'container-side'}>
            <Container fluid>
                <div className='header-page d-flex flex-wrap justify-content-between align-items-center gap-2'>
                    <div>
                        <h4 className={`mb-1 ${textCls}`}>Rekap Data & Laporan Penjualan</h4>
                        <small className={mutedCls}>Filter transaksi harian/kategori dan unduh laporan siap olah ke Microsoft Excel</small>
                    </div>
                    <Button variant='success' className='fw-semibold px-3 shadow-sm' onClick={handleExportExcel}>
                        <i className='fa-solid fa-file-excel me-2'></i>Export ke Excel (.xls)
                    </Button>
                </div>

                {/* KPI Summary Cards */}
                <Row className='g-3 mb-4'>
                    <Col lg={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-success bg-opacity-10 text-success'>
                                    <i className='fa-solid fa-sack-dollar'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Total Pendapatan</div>
                                    <div className='fs-5 fw-bold text-success'>{formatRupiah(summary.omzet)}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-primary bg-opacity-10 text-primary'>
                                    <i className='fa-solid fa-receipt'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Jumlah Transaksi</div>
                                    <div className={`fs-5 fw-bold ${textCls}`}>{summary.totalStruk} Struk</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-warning bg-opacity-10 text-warning'>
                                    <i className='fa-solid fa-bowl-food'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Porsi Terjual</div>
                                    <div className={`fs-5 fw-bold ${textCls}`}>{summary.totalItem} Item</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-info bg-opacity-10 text-info'>
                                    <i className='fa-solid fa-chart-line'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Rata-rata / Struk</div>
                                    <div className={`fs-5 fw-bold ${textCls}`}>{formatRupiah(summary.rataRata)}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Ringkasan Per Kategori */}
                {categoryBreakdown.length > 0 && (
                    <Row className='g-3 mb-4'>
                        {categoryBreakdown.map((cat) => (
                            <Col md={4} sm={6} xs={12} key={cat.kategori}>
                                <div
                                    style={{ backgroundColor: cardBg, borderLeft: '4px solid #0284c7' }}
                                    className='p-3 rounded-3 shadow-sm d-flex justify-content-between align-items-center'
                                >
                                    <div>
                                        <span className={`fw-bold d-block ${textCls}`}>{cat.kategori}</span>
                                        <small className={mutedCls}>{cat.qty} porsi terjual</small>
                                    </div>
                                    <span className='fw-bold text-primary'>{formatRupiah(cat.total)}</span>
                                </div>
                            </Col>
                        ))}
                    </Row>
                )}

                {/* Filter Bar & Tabel Rekap */}
                <div style={{ backgroundColor: cardBg }} className='card-page'>
                    <Row className='g-2 mb-3 align-items-end'>
                        <Col lg={2} md={3} sm={6}>
                            <Form.Label className={`small fw-semibold mb-1 ${textCls}`}>Periode</Form.Label>
                            <Form.Select size='sm' value={filterPeriode} onChange={(e) => setFilterPeriode(e.target.value)}>
                                <option value='Semua'>Semua Tanggal</option>
                                <option value='Hari Ini'>Hari Ini</option>
                                <option value='Sebelumnya'>Hari Sebelumnya</option>
                            </Form.Select>
                        </Col>
                        <Col lg={2} md={3} sm={6}>
                            <Form.Label className={`small fw-semibold mb-1 ${textCls}`}>Kategori</Form.Label>
                            <Form.Select size='sm' value={filterKategori} onChange={(e) => setFilterKategori(e.target.value)}>
                                <option value='Semua'>Semua Kategori</option>
                                <option value='Makanan'>Makanan</option>
                                <option value='Minuman'>Minuman</option>
                                <option value='Cemilan'>Cemilan</option>
                            </Form.Select>
                        </Col>
                        <Col lg={2} md={3} sm={6}>
                            <Form.Label className={`small fw-semibold mb-1 ${textCls}`}>Nomor Meja</Form.Label>
                            <Form.Select size='sm' value={filterMeja} onChange={(e) => setFilterMeja(e.target.value)}>
                                {mejaOptions.map((m) => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </Form.Select>
                        </Col>
                        <Col lg={4} md={3} sm={6}>
                            <Form.Label className={`small fw-semibold mb-1 ${textCls}`}>Cari Struk / Menu</Form.Label>
                            <InputGroup size='sm'>
                                <InputGroup.Text><i className='fa-solid fa-search'></i></InputGroup.Text>
                                <Form.Control
                                    placeholder='Contoh: CF-2041, Nasi Goreng...'
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </InputGroup>
                        </Col>
                        <Col lg={2} md={12} className='d-flex justify-content-lg-end'>
                            <Button size='sm' variant='outline-secondary' className='w-100' onClick={handleResetFilter}>
                                <i className='fa-solid fa-rotate-left me-1'></i>Reset Filter
                            </Button>
                        </Col>
                    </Row>

                    <Table responsive hover className='align-middle mt-2'>
                        <thead>
                            <tr>
                                <th className={textCls}>No</th>
                                <th className={textCls}>No. Struk</th>
                                <th className={textCls}>Tanggal</th>
                                <th className={textCls}>Meja</th>
                                <th className={textCls}>Nama Menu</th>
                                <th className={textCls}>Kategori</th>
                                <th className={`text-end ${textCls}`}>Harga</th>
                                <th className={`text-center ${textCls}`}>Qty</th>
                                <th className={`text-end ${textCls}`}>Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRows.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className={`text-center py-4 ${mutedCls}`}>
                                        Tidak ada data penjualan untuk filter yang dipilih
                                    </td>
                                </tr>
                            ) : (
                                filteredRows.map((row, idx) => (
                                    <tr key={`${row.id_struk}-${idx}`}>
                                        <td className={textCls}>{idx + 1}</td>
                                        <td>
                                            <Badge bg='primary' className='bg-opacity-10 text-primary fw-semibold'>
                                                {row.struk}
                                            </Badge>
                                        </td>
                                        <td className={textCls}>{row.tanggal}</td>
                                        <td className={textCls}>{row.nama_meja}</td>
                                        <td className={`fw-medium ${textCls}`}>{row.nama_menu}</td>
                                        <td>
                                            <Badge bg='secondary' className='fw-normal'>
                                                {row.kategori || 'Makanan'}
                                            </Badge>
                                        </td>
                                        <td className={`text-end ${textCls}`}>{formatRupiah(row.harga)}</td>
                                        <td className={`text-center ${textCls}`}>{row.jumlah}</td>
                                        <td className='text-end fw-bold text-primary'>{formatRupiah(row.total_harga)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                        {filteredRows.length > 0 && (
                            <tfoot>
                                <tr style={{ backgroundColor: isLight ? '#f1f5f9' : '#1e293b' }}>
                                    <td colSpan={7} className={`text-end fw-bold ${textCls}`}>
                                        TOTAL REKAP ({filteredRows.length} Baris)
                                    </td>
                                    <td className={`text-center fw-bold ${textCls}`}>{summary.totalItem}</td>
                                    <td className='text-end fw-bold text-success fs-6'>{formatRupiah(summary.omzet)}</td>
                                </tr>
                            </tfoot>
                        )}
                    </Table>
                </div>
            </Container>
        </div>
    );
};

export default RekapData;
