import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Alert } from 'react-bootstrap';

const MotelForm = () => {
    const [motel, setMotel] = useState({
        nombre: '',
        nit: '',
        ciudad: '',
        direccion: '',
        correo: '',
        confirmarCorreo: '',
        telefono: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setMotel(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validar que los correos coincidan
        if (motel.correo !== motel.confirmarCorreo) {
            setError('Los correos no coinciden');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8080/api/moteles/registrar', motel);
            setSuccess('Motel registrado con éxito');
            setMotel({
                nombre: '',
                nit: '',
                ciudad: '',
                direccion: '',
                correo: '',
                confirmarCorreo: '',
                telefono: ''
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Error al registrar el motel');
        }
    };

    return (
        <div className="container mt-4">
            <h2>Registrar Motel</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control
                        type="text"
                        name="nombre"
                        value={motel.nombre}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>NIT</Form.Label>
                    <Form.Control
                        type="text"
                        name="nit"
                        value={motel.nit}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Ciudad</Form.Label>
                    <Form.Control
                        type="text"
                        name="ciudad"
                        value={motel.ciudad}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Dirección</Form.Label>
                    <Form.Control
                        type="text"
                        name="direccion"
                        value={motel.direccion}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Correo</Form.Label>
                    <Form.Control
                        type="email"
                        name="correo"
                        value={motel.correo}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Confirmar Correo</Form.Label>
                    <Form.Control
                        type="email"
                        name="confirmarCorreo"
                        value={motel.confirmarCorreo}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Teléfono</Form.Label>
                    <Form.Control
                        type="tel"
                        name="telefono"
                        value={motel.telefono}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Registrar
                </Button>
            </Form>
        </div>
    );
};

export default MotelForm; 