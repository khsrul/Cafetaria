import React, { useEffect, useState } from 'react'
import { Modal, Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { useRecoilState, useRecoilValue } from 'recoil';
import { getTableName, tableVersion } from '../tools/store/Table';
import { mockTables } from '../tools/mockDb';

const BtnAddTable = () => {
    const [show, setShow] = useState(false);
    const [dataMeja, setDataMeja] = useState([]);
    const [radioValue, setRadioValue] = useState('');
    const [getTable, setTable] = useRecoilState(getTableName);
    const tblVer = useRecoilValue(tableVersion);

    const handleClose = () => {
        setRadioValue(getTable || '');
        setShow(false);
    };

    const handleShow = () => {
        setDataMeja(mockTables.getAll());
        setRadioValue(getTable || '');
        setShow(true);
    };

    useEffect(() => {
        setDataMeja(mockTables.getAll());
    }, [tblVer]);

    const handleAddTable = () => {
        if (!radioValue) return;
        setTable(radioValue);
        setShow(false);
    }

    const handleCancelTable = () => {
        setTable(null);
        setRadioValue('');
        setShow(false);
    }

    return (
        <>
            {!getTable ? (
                <div className='button-add'>
                    <Button
                        variant='primary'
                        className='shadow-lg d-flex align-items-center gap-2 px-3 py-2 fw-semibold'
                        style={{ borderRadius: '50px', fontSize: '14px' }}
                        aria-label="Pilih Meja"
                        onClick={handleShow}
                    >
                        <i className="fa-solid fa-chair"></i>
                        <span>Pilih Meja</span>
                    </Button>
                </div>
            ) : (
                <div
                    className='button-add d-flex align-items-center gap-2 bg-primary text-white px-3 py-2 shadow-lg'
                    style={{ borderRadius: '50px' }}
                >
                    <span
                        onClick={handleShow}
                        style={{ cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}
                        title="Klik untuk ganti meja"
                    >
                        <i className="fa-solid fa-chair me-1"></i> {getTable}
                    </span>
                    <button
                        type="button"
                        onClick={handleCancelTable}
                        className="btn btn-sm btn-light text-danger fw-bold px-2 py-0"
                        style={{ borderRadius: '50px', fontSize: '12px' }}
                        title="Batalkan pilihan meja"
                    >
                        Batal
                    </button>
                </div>
            )}

            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton className='border-0 pb-0'>
                    <Modal.Title className='fw-bold fs-5'>
                        {getTable ? 'Ganti atau Batalkan Meja' : 'Pilih Nomor Meja Anda'}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p className='text-muted small mb-3'>
                        Silakan pilih meja yang tersedia untuk mengaktifkan tombol pemesanan menu.
                    </p>
                    <Container fluid className='px-0'>
                        <Row className='g-2 mb-3'>
                            {dataMeja.map((meja, index) => {
                                const selected = radioValue === meja.nama_meja;
                                return (
                                    <Col xs={6} sm={4} key={index}>
                                        <div
                                            onClick={() => setRadioValue(meja.nama_meja)}
                                            className={`p-2 rounded-3 border text-center transition-all ${
                                                selected
                                                    ? 'border-primary bg-primary bg-opacity-10 text-primary fw-bold'
                                                    : 'border-light-subtle bg-light'
                                            }`}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <div className='fw-semibold'>{meja.nama_meja}</div>
                                            <div style={{ fontSize: '11px' }} className='text-muted'>
                                                {meja.area || 'Indoor'} &bull; {meja.kapasitas || 4} Kursi
                                            </div>
                                            <Badge
                                                bg={meja.status === 'Terisi' ? 'warning' : 'success'}
                                                text={meja.status === 'Terisi' ? 'dark' : 'white'}
                                                style={{ fontSize: '10px' }}
                                                className='mt-1'
                                            >
                                                {meja.status || 'Tersedia'}
                                            </Badge>
                                        </div>
                                    </Col>
                                );
                            })}
                        </Row>
                        <div className='d-flex justify-content-end gap-2 pt-2 border-top'>
                            {getTable && (
                                <Button variant="outline-danger" size='sm' onClick={handleCancelTable}>
                                    Batalkan Meja
                                </Button>
                            )}
                            <Button variant="light" size='sm' onClick={handleClose}>
                                Tutup
                            </Button>
                            <Button variant="primary" size='sm' disabled={!radioValue} onClick={handleAddTable}>
                                Konfirmasi Meja
                            </Button>
                        </div>
                    </Container>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default BtnAddTable
