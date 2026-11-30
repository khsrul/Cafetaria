import React, { useState } from 'react'
import { Button, Container, Form, Navbar } from 'react-bootstrap'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { cartCounter, notifAddToCart } from '../tools/store/Cart';
import { getCategoryMenu } from '../tools/store/DataMenu';

const Index = () => {
    const [notifCart] = useRecoilState(notifAddToCart);
    const [notifCartCounter] = useRecoilState(cartCounter);
    const [, setInputSearch] = useRecoilState(getCategoryMenu);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        setInputSearch(search);
        navigate('/search');
        setSearch('');
    }

    const navPillClass = ({ isActive }) =>
        `nav-pill-link ${isActive ? 'active' : ''}`;

    return (
        <Navbar className='bg-navbar sticky-top'>
            <Container>
                <Navbar.Brand as={Link} to="/" onClick={() => setInputSearch('')} className='title'>
                    Cafe ku
                </Navbar.Brand>

                <div className='me-auto'>
                    <div className='navbar-item d-none d-lg-flex align-items-center gap-1'>
                        <NavLink to='/' className={navPillClass} onClick={() => setInputSearch('')}>
                            <i className="fa-solid fa-house me-1"></i> Semua
                        </NavLink>
                        <NavLink to='/menu' className={navPillClass} onClick={() => setInputSearch('makanan')}>
                            <i className="fa-solid fa-utensils me-1"></i> Makanan
                        </NavLink>
                        <NavLink to='/minuman' className={navPillClass} onClick={() => setInputSearch('minuman')}>
                            <i className="fa-solid fa-mug-saucer me-1"></i> Minuman
                        </NavLink>
                        <NavLink to='/cemilan' className={navPillClass} onClick={() => setInputSearch('cemilan')}>
                            <i className="fa-solid fa-cookie-bite me-1"></i> Cemilan
                        </NavLink>
                        <NavLink to='/admin/login' className='nav-pill-link admin-pill-link' title='Masuk Panel Admin Demo'>
                            <i className="fa-solid fa-user-lock me-1"></i> Admin
                        </NavLink>
                    </div>
                </div>

                <div className='d-flex justify-content-end flex-row align-items-center gap-2'>
                    <Form className='position-relative' onSubmit={handleSearch}>
                        <Form.Group>
                            <Form.Control
                                className='input-search rounded-pill'
                                type="text"
                                placeholder="Cari menu favorit..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                required
                            />
                            <span><i style={{ fontSize: '15px' }} className="fa-solid fa-search search-icon"></i></span>
                            {search && (
                                <span style={{ cursor: 'pointer' }} onClick={() => setSearch('')}>
                                    <i style={{ fontSize: '15px' }} className="fa-solid fa-xmark delete-icon"></i>
                                </span>
                            )}
                        </Form.Group>
                        <Button type='submit' hidden />
                    </Form>

                    <div className='cart-desktop'>
                        <NavLink to='/pesanan' className={`btn btn-light rounded-circle position-relative ${notifCart ? 'cart-notif' : ''}`} style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i style={{ fontSize: '17px' }} className="fa-solid fa-cart-shopping"></i>
                            {notifCartCounter !== 0 && (
                                <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary' style={{ fontSize: '11px' }}>
                                    {notifCartCounter}
                                </span>
                            )}
                        </NavLink>
                    </div>
                </div>
            </Container>
        </Navbar>
    )
}

export default Index
