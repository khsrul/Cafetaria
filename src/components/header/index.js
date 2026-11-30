import React from 'react'
import { Container, Navbar, Button, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { authenticated } from '../tools/store/Auth';
import { panelShow } from '../tools/store/Sidebar'
import { theme } from '../tools/store/Theme';

const Index = () => {
    const [displayPanel, setPanelShow] = useRecoilState(panelShow);
    const [currentTheme, setCurrentTheme] = useRecoilState(theme);
    const [login] = useRecoilState(authenticated);

    const isLight = currentTheme === 'light';

    const toggleSidebar = () => setPanelShow(!displayPanel);
    const toggleTheme = () => setCurrentTheme(isLight ? 'dark' : 'light');

    return (
        <Navbar
            style={{ backgroundColor: isLight ? 'rgba(255,255,255,0.92)' : 'rgba(15,23,42,0.95)', backdropFilter: 'blur(10px)' }}
            expand={false}
            className='header-navbar'
        >
            <Container fluid>
                <div className='d-flex align-items-center'>
                    <Navbar.Brand as={Link} to="/admin/dashboard" className='header mb-0'>
                        Cafe ku
                    </Navbar.Brand>
                    <OverlayTrigger
                        placement='bottom'
                        overlay={<Tooltip id='tt-sb'>{displayPanel ? 'Sembunyikan Sidebar' : 'Tampilkan Sidebar'}</Tooltip>}
                    >
                        <Button
                            variant='link'
                            className='text-decoration-none ms-2 px-2'
                            style={{ fontSize: '18px', color: '#0284c7' }}
                            onClick={toggleSidebar}
                        >
                            <i className="fa-solid fa-bars"></i>
                        </Button>
                    </OverlayTrigger>

                    <div className='d-none d-lg-flex align-items-center gap-1 ms-2'>
                        <NavLink to="/admin/dashboard" className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline-secondary border-0'}`}>
                            Dashboard
                        </NavLink>
                        <NavLink to="/admin/cek-pesanan" className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline-secondary border-0'}`}>
                            Pesanan
                        </NavLink>
                        <NavLink to="/admin/add-menu" className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline-secondary border-0'}`}>
                            Menu
                        </NavLink>
                        <NavLink to="/admin/meja" className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline-secondary border-0'}`}>
                            Manajemen Meja
                        </NavLink>
                        <NavLink to="/admin/rekap" className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-success' : 'btn-outline-success border-0'}`}>
                            <i className="fa-solid fa-file-excel me-1"></i>Rekap & Excel
                        </NavLink>
                    </div>
                </div>

                <div className='d-flex align-items-center gap-2 me-2'>
                    <OverlayTrigger
                        placement='bottom'
                        overlay={<Tooltip id='tt-theme'>{isLight ? 'Mode Gelap' : 'Mode Terang'}</Tooltip>}
                    >
                        <Button
                            variant='link'
                            className='text-decoration-none px-2'
                            style={{ fontSize: '18px', color: '#0284c7' }}
                            onClick={toggleTheme}
                        >
                            <i className={isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun'}></i>
                        </Button>
                    </OverlayTrigger>

                    <Link to="/" className="btn btn-outline-primary btn-sm rounded-pill px-3">
                        <i className="fa-solid fa-store me-1"></i>Web Pelanggan
                    </Link>

                    <div className='d-none d-sm-flex align-items-center ms-2'>
                        <img
                            className='me-2 border'
                            style={{ borderRadius: '50%', objectFit: 'cover' }}
                            height='36'
                            width='36'
                            src={login.image}
                            alt="Admin"
                        />
                        <span className={`fw-semibold small ${isLight ? 'text-dark' : 'text-white'}`}>
                            {login.username}
                        </span>
                    </div>
                </div>
            </Container>
        </Navbar>
    )
}

export default Index
