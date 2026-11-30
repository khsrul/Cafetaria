import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Table, Button, Modal, Form, Badge, InputGroup } from 'react-bootstrap';
import { useRecoilState } from 'recoil';
import axios from 'axios';
import { panelShow } from '../../components/tools/store/Sidebar';
import { theme } from '../../components/tools/store/Theme';
import { message, notif } from '../../components/tools/store/Notification';

const KelolaMeja = () => {
    const [displayPanel] = useRecoilState(panelShow);
    const [currentTheme] = useRecoilState(theme);
    const [, setAlertMessage] = useRecoilState(message);
    const [, setAlertNotif] = useRecoilState(notif);

    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterArea, setFilterArea] = useState('Semua');
    const [search, setSearch] = useState('');

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);
    const [namaMeja, setNamaMeja] = useState('');
    const [kapasitas, setKapasitas] = useState(4);
    const [area, setArea] = useState('Indoor');
    const [status, setStatus] = useState('Tersedia');

    const isLight = currentTheme === 'light';

    const fetchTables = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:8080/api/table');
            setTables(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            setTables([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTables();
    }, []);

    const openAddModal = () => {
        setEditId(null);
        setNamaMeja('');
        setKapasitas(4);
        setArea('Indoor');
        setStatus('Tersedia');
        setShowModal(true);
    };

    const openEditModal = (item) => {
        setEditId(item.id_meja);
        setNamaMeja(item.nama_meja);
        setKapasitas(item.kapasitas || 4);
        setArea(item.area || 'Indoor');
        setStatus(item.status || 'Tersedia');
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!namaMeja.trim()) return;

        try {
            if (editId) {
                await axios.put(`http://localhost:8080/api/table/${editId}`, {
                    nama_meja: namaMeja.trim(),
                    kapasitas: Number(kapasitas) || 4,
                    area,
                    status,
                });
                setAlertMessage('Data meja berhasil diperbarui');
            } else {
                await axios.post('http://localhost:8080/api/table', {
                    nama_meja: namaMeja.trim(),
                    kapasitas: Number(kapasitas) || 4,
                    area,
                    status,
                });
                setAlertMessage('Meja baru berhasil ditambahkan');
            }
            setAlertNotif(true);
            setShowModal(false);
            fetchTables();
        } catch (err) {
            setAlertMessage(err.response?.data?.messages?.error || 'Gagal menyimpan data meja');
            setAlertNotif(true);
        }
    };

    const handleToggleStatus = async (item) => {
        const nextStatus = item.status === 'Tersedia' ? 'Terisi' : 'Tersedia';
        try {
            await axios.put(`http://localhost:8080/api/table/${item.id_meja}`, {
                status: nextStatus,
            });
            setAlertMessage(`Status ${item.nama_meja} diubah menjadi ${nextStatus}`);
            setAlertNotif(true);
            fetchTables();
        } catch (err) {
            setAlertMessage('Gagal memperbarui status meja');
            setAlertNotif(true);
        }
    };

    const handleDelete = async (item) => {
        if (!window.confirm(`Hapus ${item.nama_meja}?`)) return;
        try {
            await axios.delete(`http://localhost:8080/api/table/${item.id_meja}`);
            setAlertMessage('Meja berhasil dihapus');
            setAlertNotif(true);
            fetchTables();
        } catch (err) {
            setAlertMessage('Gagal menghapus meja');
            setAlertNotif(true);
        }
    };

    const areas = ['Semua', ...Array.from(new Set(tables.map((t) => t.area || 'Indoor')))];
    const filteredTables = tables.filter((t) => {
        const matchArea = filterArea === 'Semua' || (t.area || 'Indoor') === filterArea;
        const matchSearch = (t.nama_meja || '').toLowerCase().includes(search.toLowerCase());
        return matchArea && matchSearch;
    });

    const totalMeja = tables.length;
    const mejaTersedia = tables.filter((t) => t.status === 'Tersedia').length;
    const mejaTerisi = tables.filter((t) => t.status === 'Terisi').length;
    const totalKapasitas = tables.reduce((acc, t) => acc + Number(t.kapasitas || 0), 0);

    return (
        <>
            <div style={{ backgroundColor: isLight ? '#fff' : '#06374e', minHeight: '100vh' }} className={displayPanel ? 'container-pages' : 'container-side'}>
                <Container fluid>
                    <Row>
                        <Col>
                            <div className='header-page d-flex justify-content-between align-items-center flex-wrap gap-2'>
                                <h4 className={isLight ? 'text-dark mb-0' : 'text-white mb-0'}>Master Data Meja</h4>
                                <Button variant='primary' size='sm' onClick={openAddModal}>
                                    <i className='fa-solid fa-plus me-1'></i> Tambah Meja
                                </Button>
                            </div>

                            {/* Summary Cards */}
                            <Row className='g-3 mb-4'>
                                <Col md={3} xs={6}>
                                    <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                        <span className='text-muted d-block' style={{ fontSize: '13px' }}>Total Meja</span>
                                        <h4 className={isLight ? 'text-dark mb-0 mt-1' : 'text-white mb-0 mt-1'}>{totalMeja} Meja</h4>
                                    </div>
                                </Col>
                                <Col md={3} xs={6}>
                                    <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                        <span className='text-muted d-block' style={{ fontSize: '13px' }}>Meja Tersedia</span>
                                        <h4 className='text-success mb-0 mt-1'>{mejaTersedia} Meja</h4>
                                    </div>
                                </Col>
                                <Col md={3} xs={6}>
                                    <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                        <span className='text-muted d-block' style={{ fontSize: '13px' }}>Meja Terisi</span>
                                        <h4 className='text-warning mb-0 mt-1'>{mejaTerisi} Meja</h4>
                                    </div>
                                </Col>
                                <Col md={3} xs={6}>
                                    <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                        <span className='text-muted d-block' style={{ fontSize: '13px' }}>Total Kapasitas</span>
                                        <h4 className={isLight ? 'text-primary mb-0 mt-1' : 'text-info mb-0 mt-1'}>{totalKapasitas} Kursi</h4>
                                    </div>
                                </Col>
                            </Row>

                            {/* Table Card */}
                            <div style={{ backgroundColor: isLight ? '#fff' : '#062736' }} className='card-page'>
                                <Row className='align-items-center g-2 mb-3'>
                                    <Col md={6} xs={12}>
                                        <div className='d-flex flex-wrap gap-1'>
                                            {areas.map((a) => (
                                                <Button
                                                    key={a}
                                                    size='sm'
                                                    variant={filterArea === a ? 'primary' : isLight ? 'outline-secondary' : 'outline-light'}
                                                    onClick={() => setFilterArea(a)}
                                                >
                                                    {a}
                                                </Button>
                                            ))}
                                        </div>
                                    </Col>
                                    <Col md={6} xs={12} className='d-flex justify-content-md-end'>
                                        <InputGroup size='sm' style={{ maxWidth: '280px' }}>
                                            <InputGroup.Text><i className='fa-solid fa-search'></i></InputGroup.Text>
                                            <Form.Control
                                                placeholder='Cari nama meja...'
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                            />
                                        </InputGroup>
                                    </Col>
                                </Row>

                                <Table responsive hover className='align-middle mb-0'>
                                    <thead>
                                        <tr>
                                            <th className={isLight ? 'text-dark' : 'text-white'} style={{ width: '60px' }}>#</th>
                                            <th className={isLight ? 'text-dark' : 'text-white'}>Nama / Nomor Meja</th>
                                            <th className={isLight ? 'text-dark' : 'text-white'}>Area</th>
                                            <th className={isLight ? 'text-dark text-center' : 'text-white text-center'}>Kapasitas</th>
                                            <th className={isLight ? 'text-dark text-center' : 'text-white text-center'}>Status</th>
                                            <th className={isLight ? 'text-dark text-end' : 'text-white text-end'}>Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan={6} className='text-center py-4 text-muted'>Memuat data meja...</td>
                                            </tr>
                                        ) : filteredTables.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className='text-center py-4 text-muted'>Tidak ada data meja</td>
                                            </tr>
                                        ) : (
                                            filteredTables.map((item, idx) => (
                                                <tr key={item.id_meja}>
                                                    <td className={isLight ? 'text-dark' : 'text-white'}>{idx + 1}</td>
                                                    <td className={isLight ? 'text-dark fw-bold' : 'text-white fw-bold'}>{item.nama_meja}</td>
                                                    <td className={isLight ? 'text-dark' : 'text-white'}>{item.area || 'Indoor'}</td>
                                                    <td className={isLight ? 'text-dark text-center' : 'text-white text-center'}>{item.kapasitas || 4} Orang</td>
                                                    <td className='text-center'>
                                                        <Badge
                                                            bg={item.status === 'Tersedia' ? 'success' : 'warning'}
                                                            text={item.status === 'Tersedia' ? undefined : 'dark'}
                                                            style={{ cursor: 'pointer' }}
                                                            onClick={() => handleToggleStatus(item)}
                                                            title='Klik untuk ubah status'
                                                        >
                                                            {item.status || 'Tersedia'}
                                                        </Badge>
                                                    </td>
                                                    <td className='text-end'>
                                                        <Button variant='outline-primary' size='sm' className='me-1' onClick={() => openEditModal(item)} title='Edit Meja'>
                                                            <i className='fa-solid fa-pen-to-square'></i>
                                                        </Button>
                                                        <Button variant='outline-danger' size='sm' onClick={() => handleDelete(item)} title='Hapus Meja'>
                                                            <i className='fa-solid fa-trash'></i>
                                                        </Button>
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
            </div>

            {/* Modal Tambah / Edit Meja */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Form onSubmit={handleSave}>
                    <Modal.Header closeButton>
                        <Modal.Title>{editId ? 'Edit Data Meja' : 'Tambah Meja Baru'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form.Group className='mb-3'>
                            <Form.Label>Nama / Nomor Meja</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='Contoh: Meja 6 / VIP 2'
                                value={namaMeja}
                                onChange={(e) => setNamaMeja(e.target.value)}
                                required
                            />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className='mb-3'>
                                    <Form.Label>Area</Form.Label>
                                    <Form.Select value={area} onChange={(e) => setArea(e.target.value)}>
                                        <option value='Indoor'>Indoor</option>
                                        <option value='Outdoor'>Outdoor</option>
                                        <option value='Window'>Window</option>
                                        <option value='VIP Room'>VIP Room</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className='mb-3'>
                                    <Form.Label>Kapasitas (Orang)</Form.Label>
                                    <Form.Control
                                        type='number'
                                        min={1}
                                        max={30}
                                        value={kapasitas}
                                        onChange={(e) => setKapasitas(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group>
                            <Form.Label>Status Meja</Form.Label>
                            <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value='Tersedia'>Tersedia</option>
                                <option value='Terisi'>Terisi</option>
                            </Form.Select>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant='secondary' onClick={() => setShowModal(false)}>Batal</Button>
                        <Button variant='primary' type='submit'>Simpan</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </>
    );
};

export default KelolaMeja;
