import React from 'react'
import { NavLink } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap'
import { cartCounter, notifAddToCart } from '../tools/store/Cart';
import { useRecoilState } from 'recoil';
import { getCategoryMenu } from '../tools/store/DataMenu';

const Index = () => {
    const [notifCart] = useRecoilState(notifAddToCart);
    const [notifCartCounter] = useRecoilState(cartCounter);
    const [, setGetCategory] = useRecoilState(getCategoryMenu);

    return (
        <div className='category'>
            <Container>
                <Row className='justify-content-start align-items-center'>
                    <Col>
                        <div className='d-flex justify-content-center'>
                            <NavLink
                                to='/'
                                style={({ isActive }) => ({ color: isActive ? "#2079B6" : "" })}
                                onClick={() => setGetCategory('')}
                            >
                                <i style={{ fontSize: '20px' }} className="fa-solid fa-house"></i>
                            </NavLink>
                        </div>
                    </Col>
                    <Col>
                        <div className='d-flex justify-content-center'>
                            <NavLink
                                to='/menu'
                                style={({ isActive }) => ({ color: isActive ? "#2079B6" : "" })}
                                onClick={() => setGetCategory('makanan')}
                            >
                                <i style={{ fontSize: '20px' }} className="fa-solid fa-utensils"></i>
                            </NavLink>
                        </div>
                    </Col>
                    <Col>
                        <div className='d-flex justify-content-center'>
                            <NavLink
                                to='/minuman'
                                style={({ isActive }) => ({ color: isActive ? "#2079B6" : "" })}
                                onClick={() => setGetCategory('minuman')}
                            >
                                <i style={{ fontSize: '20px' }} className="fa-solid fa-mug-saucer"></i>
                            </NavLink>
                        </div>
                    </Col>
                    <Col>
                        <div className='d-flex justify-content-center'>
                            <NavLink
                                to='/cemilan'
                                style={({ isActive }) => ({ color: isActive ? "#2079B6" : "" })}
                                onClick={() => setGetCategory('cemilan')}
                            >
                                <i style={{ fontSize: '20px' }} className="fa-solid fa-cookie-bite"></i>
                            </NavLink>
                        </div>
                    </Col>
                    <Col>
                        <div className='d-flex justify-content-center'>
                            <NavLink
                                to='/pesanan'
                                style={({ isActive }) => ({ color: isActive ? "#2079B6" : "" })}
                                className={`position-relative d-inline-flex align-items-center justify-content-center ${notifCart ? "cart-notif" : ""}`}
                            >
                                <i style={{ fontSize: '20px' }} className="fa-solid fa-cart-shopping"></i>
                                {notifCartCounter !== 0 && (
                                    <span
                                        className='position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary text-white shadow-sm'
                                        style={{ fontSize: '10px', padding: '3px 6px', lineHeight: 1 }}
                                    >
                                        {notifCartCounter}
                                    </span>
                                )}
                            </NavLink>
                        </div>
                    </Col>
                    <Col>
                        <div className='d-flex justify-content-center'>
                            <NavLink
                                to='/admin/login'
                                title='Demo Admin Panel'
                                style={({ isActive }) => ({ color: isActive ? "#2079B6" : "" })}
                            >
                                <i style={{ fontSize: '20px' }} className="fa-solid fa-user-lock"></i>
                            </NavLink>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Index
