import React, { useState } from 'react';
import { Badge, Button, Card, Col, Container, Form, InputGroup, Modal, Row, Table } from 'react-bootstrap';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { panelShow } from '../../components/tools/store/Sidebar';
import { theme } from '../../components/tools/store/Theme';
import { tableVersion } from '../../components/tools/store/Table';
import { getDataOrder } from '../../components/tools/store/Order';
import { displayAlert } from '../../components/tools/store/Notification';
import { mockTables } from '../../components/tools/mockDb';

const ManajemenMeja = () => {
    const [displayPanel] = useRecoilState(panelShow);
    const [currentTheme] = useRecoilState(theme);
    const [tblVer, setTblVer] = useRecoilState(tableVersion);
    const activeOrders = useRecoilValue(getDataOrder);
    const setShowNotif = useSetRecoilState(displayAlert);

    const [namaMeja, setNamaMeja] = useState('');
    const [kapasitas, setKapasitas] = useState(4);
    const [area, setArea] = useState('Indoor');
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('Semua');

    // Edit modal state
    const [editModal, setEditModal] = useState(false);
    const [editData, setEditData] = useState({ id_meja: '', nama_meja: '', kapasitas: 4, area: 'Indoor', status: 'Tersedia' });

    const isLight = currentTheme === 'light';
    const cardBg = isLight ? '#ffffff' : '#0f172a';
    const pageBg = isLight ? '#f8fafc' : '#020617';
    const textCls = isLight ? 'text-dark' : 'text-white';
    const mutedCls = isLight ? 'text-muted' : 'text-secondary';

    // Load tables reactively via tblVer
    const allTables = React.useMemo(() => {
        void tblVer;
        const activeTableNames = new Set(activeOrders.map((o) => o.nama_meja));
        return mockTables.getAll().map((t) => ({
            ...t,
            isOccupied: activeTableNames.has(t.nama_meja) || t.status === 'Terisi',
        }));
    }, [tblVer, activeOrders]);

    const filteredTables = allTables.filter((t) => {
        const matchSearch =
            t.nama_meja.toLowerCase().includes(search.toLowerCase()) ||
            (t.area || '').toLowerCase().includes(search.toLowerCase());
        if (filterStatus === 'Tersedia') return matchSearch && !t.isOccupied;
        if (filterStatus === 'Terisi') return matchSearch && t.isOccupied;
        return matchSearch;
    });

    const totalTersedia = allTables.filter((t) => !t.isOccupied).length;
    const totalTerisi = allTables.filter((t) => t.isOccupied).length;
    const totalKapasitas = allTables.reduce((sum, t) => sum + Number(t.kapasitas || 0), 0);

    const notify = (text, bg = 'primary') => {
        setShowNotif({ display: true, bg, text });
        setTimeout(() => setShowNotif({ display: false, bg: '', text: '' }), 3000);
    };

    const handleAddTable = (e) => {
        e.preventDefault();
        const trimmed = namaMeja.trim();
        if (!trimmed) return;
        const current = mockTables.getAll();
        if (current.some((t) => t.nama_meja.toLowerCase() === trimmed.toLowerCase())) {
            notify(`Meja "${trimmed}" sudah terdaftar`, 'danger');
            return;
        }
        const next = [
            ...current,
            {
                id_meja: trimmed,
                nama_meja: trimmed,
                kapasitas: Number(kapasitas) || 4,
                area,
                status: 'Tersedia',
            },
        ];
        mockTables.saveAll(next);
        setTblVer((v) => v + 1);
        setNamaMeja('');
        setKapasitas(4);
        setArea('Indoor');
        notify(`Meja "${trimmed}" berhasil ditambahkan`);
    };

    const openEdit = (tbl) => {
        setEditData({
            id_meja: tbl.id_meja,
            nama_meja: tbl.nama_meja,
            kapasitas: tbl.kapasitas || 4,
            area: tbl.area || 'Indoor',
            status: tbl.isOccupied ? 'Terisi' : 'Tersedia',
        });
        setEditModal(true);
    };

    const handleSaveEdit = (e) => {
        e.preventDefault();
        const trimmed = editData.nama_meja.trim();
        if (!trimmed) return;
        const current = mockTables.getAll();
        const next = current.map((t) =>
            t.id_meja === editData.id_meja
                ? {
                      ...t,
                      id_meja: trimmed,
                      nama_meja: trimmed,
                      kapasitas: Number(editData.kapasitas) || 4,
                      area: editData.area,
                      status: editData.status,
                  }
                : t
        );
        mockTables.saveAll(next);
        setTblVer((v) => v + 1);
        setEditModal(false);
        notify(`Data meja "${trimmed}" diperbarui`);
    };

    const handleToggleStatus = (tbl) => {
        const nextStatus = tbl.isOccupied ? 'Tersedia' : 'Terisi';
        const current = mockTables.getAll();
        const next = current.map((t) =>
            t.id_meja === tbl.id_meja ? { ...t, status: nextStatus } : t
        );
        mockTables.saveAll(next);
        setTblVer((v) => v + 1);
        notify(`Status ${tbl.nama_meja} diubah menjadi ${nextStatus}`);
    };

    const handleDelete = (tbl) => {
        if (!window.confirm(`Hapus ${tbl.nama_meja} dari daftar meja?`)) return;
        const current = mockTables.getAll().filter((t) => t.id_meja !== tbl.id_meja);
        mockTables.saveAll(current);
        setTblVer((v) => v + 1);
        notify(`Meja "${tbl.nama_meja}" dihapus`, 'danger');
    };

    return (
        <div style={{ backgroundColor: pageBg, minHeight: '100vh' }} className={displayPanel ? 'container-pages' : 'container-side'}>
            <Container fluid>
                <div className='header-page d-flex flex-wrap justify-content-between align-items-center gap-2'>
                    <div>
                        <h4 className={`mb-1 ${textCls}`}>Manajemen Meja</h4>
                        <small className={mutedCls}>Atur kapasitas, area ruangan, dan ketersediaan meja pelanggan</small>
                    </div>
                </div>

                {/* Summary KPI Cards */}
                <Row className='g-3 mb-4'>
                    <Col md={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-primary bg-opacity-10 text-primary'>
                                    <i className='fa-solid fa-chair'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Total Meja</div>
                                    <div className={`fs-4 fw-bold ${textCls}`}>{allTables.length}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-success bg-opacity-10 text-success'>
                                    <i className='fa-solid fa-circle-check'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Tersedia</div>
                                    <div className='fs-4 fw-bold text-success'>{totalTersedia}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-warning bg-opacity-10 text-warning'>
                                    <i className='fa-solid fa-utensils'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Sedang Terisi</div>
                                    <div className='fs-4 fw-bold text-warning'>{totalTerisi}</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} sm={6} xs={6}>
                        <Card style={{ backgroundColor: cardBg }} className='modern-stat-card h-100'>
                            <Card.Body className='d-flex align-items-center gap-3'>
                                <div className='stat-icon-box bg-info bg-opacity-10 text-info'>
                                    <i className='fa-solid fa-users'></i>
                                </div>
                                <div>
                                    <div className={`small ${mutedCls}`}>Total Kursi</div>
                                    <div className={`fs-4 fw-bold ${textCls}`}>{totalKapasitas} Kursi</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row className='g-4'>
                    {/* Form Tambah Meja */}
                    <Col lg={4} md={12}>
                        <div style={{ backgroundColor: cardBg }} className='card-page'>
                            <h6 className={`fw-bold text-uppercase mb-3 ${textCls}`}>
                                <i className='fa-solid fa-plus-circle text-primary me-2'></i>Tambah Meja Baru
                            </h6>
                            <Form onSubmit={handleAddTable}>
                                <Form.Group className='mb-3'>
                                    <Form.Label className={textCls}>Nama / Nomor Meja</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Contoh: Meja 5, VIP 2, Teras 1'
                                        value={namaMeja}
                                        onChange={(e) => setNamaMeja(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className='mb-3'>
                                    <Form.Label className={textCls}>Kapasitas Kursi</Form.Label>
                                    <Form.Control
                                        type='number'
                                        min={1}
                                        max={30}
                                        value={kapasitas}
                                        onChange={(e) => setKapasitas(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className='mb-4'>
                                    <Form.Label className={textCls}>Area Ruangan</Form.Label>
                                    <Form.Select value={area} onChange={(e) => setArea(e.target.value)}>
                                        <option value='Indoor'>Indoor (AC)</option>
                                        <option value='Window'>Window Seat</option>
                                        <option value='Outdoor'>Outdoor / Teras</option>
                                        <option value='VIP Room'>VIP Room</option>
                                    </Form.Select>
                                </Form.Group>
                                <Button variant='primary' type='submit' className='w-100 fw-semibold'>
                                    <i className='fa-solid fa-floppy-disk me-2'></i>Simpan Meja
                                </Button>
                            </Form>
                        </div>
                    </Col>

                    {/* Daftar & Status Meja */}
                    <Col lg={8} md={12}>
                        <div style={{ backgroundColor: cardBg }} className='card-page'>
                            <div className='d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3'>
                                <h6 className={`fw-bold text-uppercase mb-0 ${textCls}`}>
                                    <i className='fa-solid fa-table-cells-large text-primary me-2'></i>Daftar Meja ({filteredTables.length})
                                </h6>
                                <div className='d-flex flex-wrap gap-2'>
                                    <Form.Select
                                        size='sm'
                                        style={{ width: '140px' }}
                                        value={filterStatus}
                                        onChange={(e) => setFilterStatus(e.target.value)}
                                    >
                                        <option value='Semua'>Semua Status</option>
                                        <option value='Tersedia'>Tersedia</option>
                                        <option value='Terisi'>Terisi</option>
                                    </Form.Select>
                                    <InputGroup size='sm' style={{ width: '200px' }}>
                                        <InputGroup.Text><i className='fa-solid fa-search'></i></InputGroup.Text>
                                        <Form.Control
                                            placeholder='Cari meja / area...'
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                        />
                                    </InputGroup>
                                </div>
                            </div>

                            <Table responsive hover className='align-middle mb-0'>
                                <thead>
                                    <tr>
                                        <th className={textCls}>No</th>
                                        <th className={textCls}>Nama Meja</th>
                                        <th className={textCls}>Area</th>
                                        <th className={`text-center ${textCls}`}>Kapasitas</th>
                                        <th className={`text-center ${textCls}`}>Status</th>
                                        <th className={`text-end ${textCls}`}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTables.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className={`text-center py-4 ${mutedCls}`}>
                                                Tidak ada data meja yang sesuai
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredTables.map((tbl, idx) => (
                                            <tr key={tbl.id_meja}>
                                                <td className={textCls}>{idx + 1}</td>
                                                <td className={`fw-semibold ${textCls}`}>
                                                    <i className='fa-solid fa-chair text-primary me-2'></i>
                                                    {tbl.nama_meja}
                                                </td>
                                                <td>
                                                    <Badge bg='secondary' className='bg-opacity-75 fw-normal'>
                                                        {tbl.area || 'Indoor'}
                                                    </Badge>
                                                </td>
                                                <td className={`text-center ${textCls}`}>{tbl.kapasitas || 4} Orang</td>
                                                <td className='text-center'>
                                                    <Badge
                                                        bg={tbl.isOccupied ? 'warning' : 'success'}
                                                        text={tbl.isOccupied ? 'dark' : 'white'}
                                                        style={{ cursor: 'pointer', padding: '6px 12px', borderRadius: '20px' }}
                                                        onClick={() => handleToggleStatus(tbl)}
                                                        title='Klik untuk ubah status meja'
                                                    >
                                                        {tbl.isOccupied ? 'Terisi' : 'Tersedia'}
                                                    </Badge>
                                                </td>
                                                <td className='text-end'>
                                                    <div className='d-inline-flex gap-1'>
                                                        <Button
                                                            size='sm'
                                                            variant='outline-primary'
                                                            onClick={() => openEdit(tbl)}
                                                            title='Edit Meja'
                                                        >
                                                            <i className='fa-solid fa-pen-to-square'></i>
                                                        </Button>
                                                        <Button
                                                            size='sm'
                                                            variant='outline-danger'
                                                            onClick={() => handleDelete(tbl)}
                                                            title='Hapus Meja'
                                                        >
                                                            <i className='fa-solid fa-trash-can'></i>
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    </Col>
                </Row>
            </Container>

            {/* Modal Edit Meja */}
            <Modal show={editModal} onHide={() => setEditModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Data Meja</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSaveEdit}>
                    <Modal.Body>
                        <Form.Group className='mb-3'>
                            <Form.Label>Nama Meja</Form.Label>
                            <Form.Control
                                type='text'
                                value={editData.nama_meja}
                                onChange={(e) => setEditData({ ...editData, nama_meja: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className='mb-3'>
                            <Form.Label>Kapasitas Kursi</Form.Label>
                            <Form.Control
                                type='number'
                                min={1}
                                max={30}
                                value={editData.kapasitas}
                                onChange={(e) => setEditData({ ...editData, kapasitas: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className='mb-3'>
                            <Form.Label>Area Ruangan</Form.Label>
                            <Form.Select
                                value={editData.area}
                                onChange={(e) => setEditData({ ...editData, area: e.target.value })}
                            >
                                <option value='Indoor'>Indoor (AC)</option>
                                <option value='Window'>Window Seat</option>
                                <option value='Outdoor'>Outdoor / Teras</option>
                                <option value='VIP Room'>VIP Room</option>
                            </Form.Select>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Status Meja</Form.Label>
                            <Form.Select
                                value={editData.status}
                                onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                            >
                                <option value='Tersedia'>Tersedia</option>
                                <option value='Terisi'>Terisi</option>
                            </Form.Select>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant='secondary' onClick={() => setEditModal(false)}>
                            Batal
                        </Button>
                        <Button variant='primary' type='submit'>
                            Simpan Perubahan
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default ManajemenMeja;
