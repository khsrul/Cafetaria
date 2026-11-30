import React, { useState } from 'react'
import { ButtonGroup, Form, Modal, ToggleButton, Button } from 'react-bootstrap';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { displayAlert } from '../tools/store/Notification';
import { menuVersion } from '../tools/store/DataMenu';
import { mockMenus } from '../tools/mockDb';

const BtnEditMenu = (props) => {
    const [show, setShow] = useState(false);
    const [harga, setHarga] = useState('');
    const [status, setStatus] = useState('Tersedia');
    const [showNotif, setShowNotif] = useRecoilState(displayAlert);
    const bumpMenuVersion = useSetRecoilState(menuVersion);

    const handleClose = () => setShow(false);
    const handleShow = () => {
        setHarga(props.hargaMenu);
        setShow(true);
    };

    const dataStatus = [
        { name: 'Tersedia', value: 'Tersedia' },
        { name: 'Tidak tersedia', value: 'Tidak tersedia' },
    ];

    const idMenu = props.idMenu;

    const handleUpdateMenu = (e) => {
        e.preventDefault();
        const menus = mockMenus.getAll();
        const updated = menus.map((m) =>
            m.id_menu === idMenu
                ? { ...m, harga: Number(harga) || m.harga, status_menu: status || m.status_menu }
                : m
        );
        mockMenus.saveAll(updated);
        bumpMenuVersion((v) => v + 1);

        setShowNotif({
            display: true,
            bg: 'primary',
            text: 'Data menu berhasil diperbarui',
        });
        setTimeout(() => {
            setShowNotif({ display: false, bg: '', text: '' });
        }, 3000);
        setHarga('');
        handleClose();
    }

    return (
        <>
            <Button variant='primary' size='sm' className='me-2' onClick={handleShow}><i className="fa-solid fa-pencil"></i> Edit Data</Button>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{props.namaMenu}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleUpdateMenu}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Harga Baru</Form.Label>
                            <Form.Control type="number" placeholder={props.hargaMenu} value={harga} onChange={(e) => setHarga(e.target.value)} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <ButtonGroup className="d-flex justify-content-center">
                                {dataStatus.map((radio, idx) => (
                                    <ToggleButton
                                        key={idx}
                                        id={`status-edit-${idMenu}-${idx}`}
                                        type="radio"
                                        variant="outline-secondary"
                                        name="status"
                                        value={radio.value}
                                        checked={status === radio.value}
                                        onChange={(e) => setStatus(e.currentTarget.value)}
                                        required >
                                        {radio.name}
                                    </ToggleButton>
                                ))}
                            </ButtonGroup>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant='success' type='submit'>
                            Simpan
                        </Button>
                        <Button variant='primary' className='mx-2' onClick={handleClose}>
                            Batal
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </>
    )
}

export default BtnEditMenu
