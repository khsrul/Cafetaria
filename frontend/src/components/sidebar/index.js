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

    const activeStyle = ({ isActive }) => ({
        backgroundColor: isActive ? (currentTheme === 'light' ? '#eef6fc' : '#06374e') : '',
        color: isActive ? '#2079B6' : '',
    });

    return (
        <div style={{ backgroundColor: currentTheme === 'light' ? '#fff' : '#062736' }} className={(displayPanel) ? 'sidebar' : 'sidebar-shrink'}>
            <Nav className='flex-column'>
                <OverlayTrigger
                    key='dashboard'
                    placement='right'
                    overlay={<Tooltip id='tooltip-dashboard'>Dashboard</Tooltip>}
                >
                    <NavLink
                        to='/admin/dashboard'
                        style={activeStyle}
                        className={currentTheme === 'light' ? 'text-link-light' : 'text-link-dark'}
                        onClick={handleRefresh}
                    >
                        <i className='fa-solid fa-chart-area'></i>
                    </NavLink>
                </OverlayTrigger>
                <OverlayTrigger
                    key='menu'
                    placement='right'
                    overlay={<Tooltip id='tooltip-menu'>Kelola Menu</Tooltip>}
                >
                    <NavLink
                        to='/admin/add-menu'
                        style={activeStyle}
                        className={currentTheme === 'light' ? 'text-link-light' : 'text-link-dark'}
                        onClick={() => setSearch('')}
                    >
                        <i className='fa-solid fa-book-open'></i>
                    </NavLink>
                </OverlayTrigger>
                <OverlayTrigger
                    key='meja'
                    placement='right'
                    overlay={<Tooltip id='tooltip-meja'>Kelola Meja</Tooltip>}
                >
                    <NavLink
                        to='/admin/kelola-meja'
                        style={activeStyle}
                        className={currentTheme === 'light' ? 'text-link-light' : 'text-link-dark'}
                    >
                        <i className='fa-solid fa-couch'></i>
                    </NavLink>
                </OverlayTrigger>
                <OverlayTrigger
                    key='rekap'
                    placement='right'
                    overlay={<Tooltip id='tooltip-rekap'>Rekap Penjualan</Tooltip>}
                >
                    <NavLink
                        to='/admin/rekap-penjualan'
                        style={activeStyle}
                        className={currentTheme === 'light' ? 'text-link-light' : 'text-link-dark'}
                        onClick={() => { setInvoice(''); refreshDataSold(); }}
                    >
                        <i className='fa-solid fa-file-invoice-dollar'></i>
                    </NavLink>
                </OverlayTrigger>
                <OverlayTrigger
                    key='keluar'
                    placement='right'
                    overlay={<Tooltip id='tooltip-keluar'>Keluar</Tooltip>}
                >
                    <NavLink
                        to='/admin/login'
                        className={currentTheme === 'light' ? 'text-link-light' : 'text-link-dark'}
                        onClick={() => setLogin({ auth: false, image: '', username: '' })}
                    >
                        <i className='fa-solid fa-power-off'></i>
                    </NavLink>
                </OverlayTrigger>
            </Nav>
        </div>
    )
}

export default Index
