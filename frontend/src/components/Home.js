import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <Container>
            <Row>
                <Col md={8}>
                    <h1>Bienvenido a Moon Motels</h1>
                    <p className="lead">
                        El mejor sistema de gestión de moteles para tu negocio.
                    </p>
                    <p>
                        Administra tus moteles de manera eficiente y sencilla.
                    </p>
                </Col>
                <Col md={4}>
                    <Card className="mt-4" style={{ backgroundColor: '#6f42c1', color: 'white' }}>
                        <Card.Header style={{ backgroundColor: '#5a32a3', borderBottom: '1px solid #4c2888' }}>
                            Gestionar Moteles
                        </Card.Header>
                        <Card.Body>
                            <div className="d-grid gap-2">
                                <Link to="/moteles/registrar" className="btn btn-light mb-2">
                                    Registrar Motel
                                </Link>
                                <Link to="/moteles" className="btn btn-light mb-2">
                                    Ver Moteles
                                </Link>
                                <Link to="/moteles/editar" className="btn btn-light mb-2">
                                    Editar Motel
                                </Link>
                                <Link to="/moteles" className="btn btn-light mb-2">
                                    Eliminar Motel
                                </Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Home; 