import React, { useEffect, useState } from 'react'
import { Modal, Container, Row, Col, ToggleButton, ButtonGroup, Button, Badge } from 'react-bootstrap';
import axios from 'axios'
import { useRecoilState } from 'recoil';
import { getTableName } from '../tools/store/Table';

const BtnAddTable = () => {
    const [show, setShow] = useState(false);
    const [dataMeja, setDataMeja] = useState([]);
    const [radioValue, setRadioValue] = useState('');
    const [getTable, setTable] = useRecoilState(getTableName);

    const getDataMeja = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/table');
            setDataMeja(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            setDataMeja([]);
        }
    }

    useEffect(() => {
        getDataMeja();
    }, [])

    const handleClose = () => {
        setRadioValue(getTable ? String(getTable) : '');
        setShow(false);
    };

    const handleShow = () => {
        getDataMeja();
        setRadioValue(getTable ? String(getTable) : '');
        setShow(true);
    };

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

    const selectedObj = dataMeja.find((m) => String(m.id_meja) === String(getTable));
    const displayLabel = selectedObj ? selectedObj.nama_meja : (getTable ? `Meja ${getTable}` : '');

    return (
        <>
            {!getTable ? (
                <div className='button-add bg-primary shadow'>
                    <Button
                        style={{ border: 'none', borderRadius: '50%', fontSize: '20px', width: '48px', height: '48px' }}
                        aria-label="Pilih Meja"
                        onClick={handleShow}
                    >
                        <i className="fa-solid fa-plus"></i>
                    </Button>
                </div>
            ) : (
                <div
                    className='button-add d-flex align-items-center gap-2 bg-primary text-white px-3 py-2 shadow'
                    style={{ borderRadius: '50px' }}
                >
                    <span
                        onClick={handleShow}
                        style={{ cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
                        title="Klik untuk ganti meja"
                    >
                        <i className="fa-solid fa-chair me-1"></i> {displayLabel}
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
                <Modal.Header closeButton>
                    <Modal.Title>{getTable ? 'Ganti / Batalkan Meja' : 'Pilih Nomor Meja'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Container fluid>
                        <Row>
                            <Col xs={12}>
                                <ButtonGroup className="mb-3 flex-wrap gap-2">
                                    {dataMeja.map((meja, index) => {
                                        const isOccupied = meja.status === 'Terisi' && String(meja.id_meja) !== String(getTable);
                                        return (
                                            <ToggleButton
                                                key={meja.id_meja || index}
                                                id={`radio-${index}`}
                                                type="radio"
                                                variant={isOccupied ? "outline-warning" : "outline-secondary"}
                                                name="radio"
                                                value={String(meja.id_meja)}
                                                checked={String(radioValue) === String(meja.id_meja)}
                                                disabled={isOccupied}
                                                onChange={(e) => setRadioValue(e.currentTarget.value)}
                                            >
                                                {meja.nama_meja}
                                                {isOccupied && <Badge bg="warning" text="dark" className="ms-1">Terisi</Badge>}
                                            </ToggleButton>
                                        );
                                    })}
                                </ButtonGroup>
                                <div className='d-flex justify-content-end gap-2 mt-2'>
                                    {getTable && (
                                        <Button variant="outline-danger" onClick={handleCancelTable}>
                                            Batalkan Meja
                                        </Button>
                                    )}
                                    <Button variant="secondary" onClick={handleClose}>
                                        Tutup
                                    </Button>
                                    <Button variant="success" disabled={!radioValue} onClick={handleAddTable}>
                                        Pilih Meja
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default BtnAddTable
