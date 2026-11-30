import React, { useState } from 'react'
import { ButtonGroup, Form, ToggleButton, Button } from 'react-bootstrap'
import { displayAlert } from '../tools/store/Notification';
import { menuVersion } from '../tools/store/DataMenu';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { theme } from '../tools/store/Theme';
import { mockMenus } from '../tools/mockDb';

const FormMenu = () => {
    const [nama, setNama] = useState('');
    const [harga, setHarga] = useState('');
    const [category, setCategory] = useState('Makanan');
    const [status, setStatus] = useState('Tersedia');
    const [foto, setFoto] = useState(null);

    const [showNotif, setShowNotif] = useRecoilState(displayAlert);
    const [currentTheme] = useRecoilState(theme);
    const bumpMenuVersion = useSetRecoilState(menuVersion);

    const dataCategory = [
        { name: 'Makanan', value: 'Makanan' },
        { name: 'Minuman', value: 'Minuman' },
        { name: 'Cemilan', value: 'Cemilan' },
    ];

    const dataStatus = [
        { name: 'Tersedia', value: 'Tersedia' },
        { name: 'Tidak tersedia', value: 'Tidak tersedia' },
    ];

    const saveNewMenu = (fotoDataUrl) => {
        const menus = mockMenus.getAll();
        const newItem = {
            id_menu: Date.now(),
            nama_menu: nama,
            harga: Number(harga) || 10000,
            kategori: category || 'Makanan',
            status_menu: status || 'Tersedia',
            foto_menu: fotoDataUrl || 'Nasi_Goreng.jpg',
        };
        mockMenus.saveAll([newItem, ...menus]);
        bumpMenuVersion((v) => v + 1);

        setShowNotif({
            display: true,
            bg: 'primary',
            text: `Menu "${nama}" berhasil ditambahkan`,
        });
        setTimeout(() => {
            setShowNotif({ display: false, bg: '', text: '' });
        }, 4000);

        setNama('');
        setHarga('');
        setCategory('Makanan');
        setStatus('Tersedia');
        setFoto(null);
        const fileEl = document.getElementById('file-input');
        if (fileEl) fileEl.value = '';
    };

    const addMenu = (e) => {
        e.preventDefault();
        if (foto) {
            const reader = new FileReader();
            reader.onload = () => saveNewMenu(reader.result);
            reader.readAsDataURL(foto);
        } else {
            saveNewMenu('Nasi_Goreng.jpg');
        }
    };

    return (
        <>
            <Form onSubmit={addMenu}>
                <Form.Group className="mb-3">
                    <Form.Label className={currentTheme == "light" ? 'text-dark' : 'text-white'}>Nama Menu</Form.Label>
                    <Form.Control type="text" placeholder="Masukkan nama menu" value={nama} onChange={(e) => setNama(e.target.value)} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label className={currentTheme == "light" ? 'text-dark' : 'text-white'}>Harga</Form.Label>
                    <Form.Control type="number" placeholder="Masukkan harga menu" value={harga} onChange={(e) => setHarga(e.target.value)} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label style={{ display: 'block' }} className={currentTheme == "light" ? 'text-dark' : 'text-white'}>Kategori</Form.Label>
                    <ButtonGroup className="d-flex justify-content-center mb-0">
                        {dataCategory.map((radio, idx) => (
                            <ToggleButton
                                key={`category-${idx}`}
                                id={`category-${idx}`}
                                type="radio"
                                variant="outline-primary"
                                name="category"
                                value={radio.value}
                                checked={category === radio.value}
                                onChange={(e) => setCategory(e.currentTarget.value)}
                                required >
                                {radio.name}
                            </ToggleButton>
                        ))}
                    </ButtonGroup>
                </Form.Group>
                <ButtonGroup className="mb-3 d-flex justify-content-center ">
                    {dataStatus.map((radio, idx) => (
                        <ToggleButton
                            key={`status-${idx}`}
                            id={`status-${idx}`}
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
                <Form.Group className="mb-3">
                    <Form.Label className={currentTheme == "light" ? 'text-dark' : 'text-white'}>Foto Menu (Opsional di Demo)</Form.Label>
                    <Form.Control id='file-input' type="file" accept="image/*" size="sm" onChange={(e) => setFoto(e.target.files[0])} />
                </Form.Group>
                <Button variant='success' type='submit'>
                    Tambah
                </Button>
            </Form>
        </>
    )
}

export default FormMenu
