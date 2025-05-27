import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';

const EditMotel = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [motel, setMotel] = useState({
        nombre: '',
        ciudad: '',
        direccion: '',
        telefono: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchMotel = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/moteles/${id}`);
                const { nombre, ciudad, direccion, telefono } = response.data;
                setMotel({ nombre, ciudad, direccion, telefono });
            } catch (err) {
                setError('Error al cargar los datos del motel');
            }
        };
        fetchMotel();
    }, [id]);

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

        try {
            await axios.put(`http://localhost:8080/api/moteles/editar/${id}`, motel);
            setSuccess('Motel actualizado con éxito');
            setTimeout(() => {
                navigate('/moteles');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Error al actualizar el motel');
        }
    };

    return (
        <div className="container mt-4">
            <h2>Editar Motel</h2>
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
                    Guardar Información
                </Button>
            </Form>
        </div>
    );
};

export default EditMotel; 