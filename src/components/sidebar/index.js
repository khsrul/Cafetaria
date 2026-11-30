import React from 'react'
import { Nav, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { NavLink } from 'react-router-dom';
import { useRecoilRefresher_UNSTABLE, useRecoilState } from 'recoil';
import { panelShow } from '../tools/store/Sidebar'
import { theme } from '../tools/store/Theme';
import { getDataOrder, getDataSold, getInvoiceId } from '../tools/store/Order';
import { getChartData } from '../tools/store/Chart';
import { getSoldItem } from '../tools/store/MostSoldItem';
import { getValueMenu } from '../tools/store/DataMenu';
import { authenticated } from '../tools/store/Auth';

const Index = () => {
    const [displayPanel] = useRecoilState(panelShow);
    const [currentTheme] = useRecoilState(theme);
    const refreshDataSold = useRecoilRefresher_UNSTABLE(getDataSold);
    const refresherData = useRecoilRefresher_UNSTABLE(getDataOrder);
    const [, setInvoice] = useRecoilState(getInvoiceId);
    const refreshChartData = useRecoilRefresher_UNSTABLE(getChartData);
    const refreshMostItemSold = useRecoilRefresher_UNSTABLE(getSoldItem);
    const [, setSearch] = useRecoilState(getValueMenu);
    const [, setLogin] = useRecoilState(authenticated);

    const handleRefresh = () => {
        refreshDataSold();
        refresherData();
        setInvoice('');
        refreshChartData();
        refreshMostItemSold();
    }

    const navLinkStyle = ({ isActive }) => ({
        backgroundColor: isActive ? (currentTheme === 'light' ? '#e0f2fe' : '#1e293b') : '',
        color: isActive ? '#0284c7' : '',
        borderRight: isActive ? '3px solid #0284c7' : '3px solid transparent',
    });

    const linkClass = currentTheme === 'light' ? 'text-link-light' : 'text-link-dark';

    return (
        <div
            style={{ backgroundColor: currentTheme === 'light' ? '#ffffff' : '#0f172a' }}
            className={displayPanel ? 'sidebar' : 'sidebar-shrink'}
        >
            <Nav className="flex-column">
                <OverlayTrigger placement='right' overlay={<Tooltip id='tt-dash'>Dashboard</Tooltip>}>
                    <NavLink to="/admin/dashboard" style={navLinkStyle} className={linkClass} onClick={handleRefresh}>
                        <i className="fa-solid fa-chart-pie"></i>
                    </NavLink>
                </OverlayTrigger>

                <OverlayTrigger placement='right' overlay={<Tooltip id='tt-orders'>Pesanan Masuk</Tooltip>}>
                    <NavLink to="/admin/cek-pesanan" style={navLinkStyle} className={linkClass} onClick={handleRefresh}>
                        <i className="fa-solid fa-bell-concierge"></i>
                    </NavLink>
                </OverlayTrigger>

                <OverlayTrigger placement='right' overlay={<Tooltip id='tt-menu'>Kelola Menu</Tooltip>}>
                    <NavLink to="/admin/add-menu" style={navLinkStyle} className={linkClass} onClick={() => setSearch('')}>
                        <i className="fa-solid fa-utensils"></i>
                    </NavLink>
                </OverlayTrigger>

                <OverlayTrigger placement='right' overlay={<Tooltip id='tt-meja'>Manajemen Meja</Tooltip>}>
                    <NavLink to="/admin/meja" style={navLinkStyle} className={linkClass}>
                        <i className="fa-solid fa-chair"></i>
                    </NavLink>
                </OverlayTrigger>

                <OverlayTrigger placement='right' overlay={<Tooltip id='tt-rekap'>Rekap Data & Excel</Tooltip>}>
                    <NavLink to="/admin/rekap" style={navLinkStyle} className={linkClass} onClick={handleRefresh}>
                        <i className="fa-solid fa-file-excel"></i>
                    </NavLink>
                </OverlayTrigger>

                <OverlayTrigger placement='right' overlay={<Tooltip id='tt-logout'>Keluar</Tooltip>}>
                    <NavLink
                        to="/admin/login"
                        className={linkClass}
                        onClick={() => setLogin({ auth: false, image: '', username: '' })}
                    >
                        <i className="fa-solid fa-right-from-bracket"></i>
                    </NavLink>
                </OverlayTrigger>
            </Nav>
        </div>
    )
}

export default Index
