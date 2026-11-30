import React, { useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { useRecoilState } from 'recoil';
import MenuCardModal from '../modal/MenuModal';
import { cartCounter, cartData, notifAddToCart } from '../tools/store/Cart';
import { getTableName } from '../tools/store/Table';

const MenuCard = (props) => {
    const [show, setShow] = useState(false);
    const [, setCartNotif] = useRecoilState(notifAddToCart);
    const [inOrderDetail, setOrderDetail] = useRecoilState(cartData);
    const [getTable] = useRecoilState(getTableName);
    const [notifCartCounter, setNotifCartCounter] = useRecoilState(cartCounter);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const addToCart = (menu) => {
        const dupItem = [...inOrderDetail];
        const index = dupItem.findIndex((id => id.id === menu.id_menu));

        if (index >= 0) {
            dupItem[index] = {
                ...dupItem[index],
                quantity: dupItem[index].quantity + 1,
            }
        } else {
            setNotifCartCounter(notifCartCounter + 1);
            dupItem.push({
                id: menu.id_menu,
                img: menu.foto_menu,
                name: menu.nama_menu,
                price: menu.harga,
                quantity: 1,
                note: 'Kosong',
            })
        }

        return dupItem;
    }

    const handleAddToCart = () => {
        setCartNotif(true);
        setOrderDetail(addToCart(props.menu));
    }

    return (
        <>
            <Card className='h-100 d-flex flex-column modern-menu-card'>
                <div className='position-relative overflow-hidden' style={{ borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }}>
                    <Card.Img
                        variant="top"
                        className='card-image modern-menu-img'
                        style={{ objectFit: 'cover', height: '215px', width: '100%' }}
                        src={props.img}
                        onClick={() => handleShow()}
                    />
                    <span className="badge modern-cat-badge position-absolute top-0 start-0 m-2">
                        {props.category}
                    </span>
                </div>
                <Card.Body className='d-flex flex-column flex-grow-1 p-3'>
                    <div className='d-flex flex-column justify-content-between gap-1 py-1 flex-grow-1'>
                        <span className='card-items-text menu-card-title'>{props.name}</span>
                        <span className='card-items-price fw-bold text-primary'>{props.price}</span>
                    </div>
                    <div className='mt-auto pt-2'>
                        <Button
                            disabled={!getTable}
                            variant={getTable ? 'primary' : 'outline-secondary'}
                            size='sm'
                            className='button-choose rounded-pill fw-semibold py-2'
                            onClick={() => handleAddToCart()}
                        >
                            {getTable ? (
                                <><i className="fa-solid fa-plus me-1"></i> Tambah ke Pesanan</>
                            ) : (
                                <><i className="fa-solid fa-chair me-1"></i> Pilih Meja Dulu</>
                            )}
                        </Button>
                    </div>
                </Card.Body>
            </Card>
            <MenuCardModal show={show} close={handleClose} img={props.img} />
        </>
    )
}

export default MenuCard
