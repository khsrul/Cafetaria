import React, { useState } from 'react'
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { authenticated } from '../../components/tools/store/Auth';
import { getUserImageUrl } from '../../components/tools/mockDb';

const Login = () => {
    const [login, setLogin] = useRecoilState(authenticated);
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin123');
    const [getErrors, setErrors] = useState('');

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin123') {
            setLogin({
                ...login,
                auth: true,
                image: getUserImageUrl('admin.jpg'),
                username: 'Admin Cafeku',
            });
            navigate('/admin/dashboard');
        } else {
            setErrors('Gunakan akun demo: admin / admin123');
        }
    }

    return (
        <>
            <Container fluid>
                <Row>
                    <Col>
                        <div className='position-absolute top-50 start-50 translate-middle' style={{ width: '340px', maxWidth: '92vw' }}>
                            {
                                getErrors && (
                                    <Alert variant='danger'>{getErrors}</Alert>
                                )
                            }
                            <Card style={{ border: 'none', boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px' }}>
                                <Card.Header style={{ backgroundColor: '#2079B6', color: '#fff' }}>
                                    Login Admin - Cafeku (Demo)
                                </Card.Header>
                                <Card.Body>
                                    <Alert variant='info' className='py-2 px-3' style={{ fontSize: '13px' }}>
                                        <strong>Akun Demo:</strong><br />
                                        Username: <code>admin</code> | Password: <code>admin123</code>
                                    </Alert>
                                    <Form onSubmit={handleLogin}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Username</Form.Label>
                                            <Form.Control value={username} onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Username" required />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />
                                        </Form.Group>
                                        <div className='d-flex justify-content-between align-items-center'>
                                            <Link to='/' style={{ fontSize: '14px', textDecoration: 'none' }}>&larr; Ke Halaman Menu</Link>
                                            <Button variant="primary" type="submit">
                                                Login
                                            </Button>
                                        </div>
                                    </Form>
                                </Card.Body>
                            </Card>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default Login
