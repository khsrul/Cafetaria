import React from 'react'
import { Card, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { useRecoilRefresher_UNSTABLE, useRecoilState } from 'recoil';
import { getDataOrder, getInvoiceId } from '../tools/store/Order';
import { theme } from '../tools/store/Theme';

const DCard = (props) => {
    const [currentTheme] = useRecoilState(theme);
    const refresherData = useRecoilRefresher_UNSTABLE(getDataOrder);
    const [, setInvoice] = useRecoilState(getInvoiceId);

    const isLight = currentTheme === 'light';
    const cardBg = isLight ? '#ffffff' : '#0f172a';
    const textCls = isLight ? 'text-dark' : 'text-white';

    const handleCheckOrder = () => {
        refresherData();
        setInvoice('');
    }

    return (
        <div className='d-flex flex-column gap-3 h-100'>
            <Card style={{ backgroundColor: cardBg }} className='modern-stat-card flex-fill'>
                <Card.Body className='d-flex flex-column justify-content-between'>
                    <div className='d-flex align-items-center justify-content-between'>
                        <div>
                            <div className='small text-muted fw-semibold text-uppercase'>Pesanan Aktif</div>
                            <div className={`fs-2 fw-bold mt-1 ${textCls}`}>{props.newOrder}</div>
                        </div>
                        <div className='stat-icon-box bg-primary bg-opacity-10 text-primary' style={{ width: '54px', height: '54px', fontSize: '22px' }}>
                            <i className="fa-solid fa-bell-concierge"></i>
                        </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center pt-3 mt-2 border-top">
                        <OverlayTrigger placement='bottom' overlay={<Tooltip id='tt-ref'>Refresh Pesanan</Tooltip>}>
                            <button
                                type="button"
                                className="btn btn-sm btn-light rounded-pill px-2 text-primary"
                                onClick={() => refresherData()}
                            >
                                <i className="fas fa-redo me-1"></i>Refresh
                            </button>
                        </OverlayTrigger>
                        <NavLink to='/admin/cek-pesanan' className='fw-semibold text-primary text-decoration-none small' onClick={handleCheckOrder}>
                            Proses Pesanan <i className="fa-solid fa-arrow-right ms-1"></i>
                        </NavLink>
                    </div>
                </Card.Body>
            </Card>

            <Card style={{ backgroundColor: cardBg }} className='modern-stat-card flex-fill'>
                <Card.Body className='d-flex flex-column justify-content-between'>
                    <div className='d-flex align-items-center justify-content-between'>
                        <div>
                            <div className='small text-muted fw-semibold text-uppercase'>Total Item Terjual</div>
                            <div className={`fs-2 fw-bold mt-1 ${textCls}`}>{props.itemSold}</div>
                        </div>
                        <div className='stat-icon-box bg-success bg-opacity-10 text-success' style={{ width: '54px', height: '54px', fontSize: '22px' }}>
                            <i className="fa-solid fa-hand-holding-dollar"></i>
                        </div>
                    </div>
                    <div className="d-flex justify-content-end align-items-center pt-3 mt-2 border-top">
                        <NavLink to='/admin/rekap' className='fw-semibold text-success text-decoration-none small'>
                            Buka Rekap Excel <i className="fa-solid fa-arrow-right ms-1"></i>
                        </NavLink>
                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}

export default DCard
