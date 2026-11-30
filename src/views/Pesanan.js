import React, { useState } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { useRecoilState, useSetRecoilState } from 'recoil'
import Cart from '../components/card/Cart'
import PesananNotif from '../components/modal/PesananNotif'
import { cartCounter, cartData, notifAddToCart } from '../components/tools/store/Cart'
import DetailOrder from '../components/card/DetailOrder'
import { getTableName } from '../components/tools/store/Table'
import { getCategoryMenu } from '../components/tools/store/DataMenu'
import { getMenuImageUrl, mockOrders } from '../components/tools/mockDb'
import { orderVersion } from '../components/tools/store/Order'

const Pesanan = () => {
    const [show, setShow] = useState(false);
    const [cartNotif, setCartNotif] = useRecoilState(notifAddToCart);
    const [getTable, setTable] = useRecoilState(getTableName);
    const [inOrderDetail, setOrderDetail] = useRecoilState(cartData);
    const [notifCartCounter, setNotifCartCounter] = useRecoilState(cartCounter);
    const [inputSearch, setInputSearch] = useRecoilState(getCategoryMenu);
    const bumpOrderVersion = useSetRecoilState(orderVersion);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleOrder = () => {
        const existing = mockOrders.getAll();
        const newEntries = inOrderDetail.map((item, idx) => ({
            id_pesanan: Date.now() + idx,
            id_menu: item.id,
            nama_menu: item.name,
            harga: Number(item.price),
            jumlah: Number(item.quantity),
            nama_meja: getTable || 'Meja 1',
            catatan: item.note || 'Kosong',
            status_pesanan: 'Diproses',
        }));

        mockOrders.saveAll([...existing, ...newEntries]);
        bumpOrderVersion((v) => v + 1);
        handleShow();
        setOrderDetail([]);
        setNotifCartCounter(0);
        setTable(null);
    }

    const handleBacktoHome = () => {
        setCartNotif(false);
        setInputSearch('');
    }

    return (
        <>
            <div className='fixed-top confirm-order'>
                <Button onClick={handleBacktoHome} style={{ border: 'none', backgroundColor: '#2079B6' }} as={NavLink} to='/'>
                    <i style={{ fontSize: '18px' }} className="fa-solid fa-arrow-left"></i>
                </Button>
                <span className='title-page'>Konfirmasi Pesanan</span>
            </div>
            <article className='page mt-5'>
                <Container>
                    <Row>
                        {
                            inOrderDetail.length >= 1 ?
                                <Col xs={12}>
                                    {
                                        inOrderDetail.map((order) => (
                                            <div className='item-list' key={order.id}>
                                                <Cart
                                                    order={order}
                                                    item={order.name}
                                                    itemPic={getMenuImageUrl(order.img)}
                                                    totalItems={order.quantity}
                                                />
                                            </div>
                                        ))
                                    }
                                    <DetailOrder />
                                    <div className='fixed-bottom confirm-btn d-flex justify-content-center align-items-center vw-100'>
                                        <Button variant='primary' onClick={handleOrder}>Konfirmasi Pesanan</Button>
                                    </div>
                                </Col>
                                :
                                <div className='d-flex justify-content-center align-items-center vh-100'>
                                    <span><b>Anda belum memesan makanan</b></span>
                                </div>
                        }
                    </Row>
                </Container>
            </article>
            <PesananNotif show={show} close={handleClose} />
        </>
    )
}

export default Pesanan
