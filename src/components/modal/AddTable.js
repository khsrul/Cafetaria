import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';
import { useRecoilState } from 'recoil';
import { displayAlert } from '../tools/store/Notification';
import { mockTables } from '../tools/mockDb';

const AddTable = (props) => {
    const [table, setTable] = useState('');
    const [showNotif, setShowNotif] = useRecoilState(displayAlert);

    const handleAddTable = (e) => {
        e.preventDefault();
        const trimmed = table.trim();
        if (!trimmed) return;

        const existing = mockTables.getAll();
        mockTables.saveAll([...existing, { id_meja: trimmed, nama_meja: trimmed }]);

        setShowNotif({
            display: true,
            bg: 'primary',
            text: `Meja "${trimmed}" berhasil ditambahkan`,
        });
        setTimeout(() => {
            setShowNotif({ display: false, bg: '', text: '' });
        }, 3000);
        setTable('');
        props.close();
    }

    return (
        <>
            <Modal show={props.show} onHide={props.close}>
                <Modal.Header closeButton>
                    <Modal.Title>Tambah Meja</Modal.Title>
                </Modal.Header>
                <form onSubmit={handleAddTable}>
                    <Modal.Body>
                        <Form.Control value={table} onChange={(e) => setTable(e.target.value)} type="text" placeholder="Masukkan nama meja" required />
                        <span style={{ fontSize: '13px', marginTop: '2px' }}>Contoh : Meja 5, Meja VIP 2 dll.</span>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant='success' type='submit' style={{ marginRight: '5px' }}>
                            Simpan
                        </Button>
                        <Button variant='primary' onClick={props.close}>
                            Tutup
                        </Button>
                    </Modal.Footer>
                </form>
            </Modal>
        </>
    )
}

export default AddTable
