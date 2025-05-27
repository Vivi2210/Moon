import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const MotelList = () => {
    const navigate = useNavigate();
    const [moteles, setMoteles] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const fetchMoteles = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/moteles/buscar?termino=${searchTerm}`);
            setMoteles(response.data);
        } catch (err) {
            setError('Error al cargar los moteles');
        }
    };

    useEffect(() => {
        fetchMoteles();
    }, [searchTerm]);

    const handleDelete = async (id) => {
        if (window.confirm('¿Está seguro de que desea eliminar este motel?')) {
            try {
                await axios.delete(`http://localhost:8080/api/moteles/eliminar/${id}`);
                setSuccess('Motel eliminado con éxito');
                fetchMoteles();
            } catch (err) {
                setError(err.response?.data?.message || 'Error al eliminar el motel');
            }
        }
    };

    const handleEdit = (id) => {
        navigate(`/moteles/editar/${id}`);
    };

    return (
        <div className="container mt-4">
            <h2>Gestión de Moteles</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form.Group className="mb-3">
                <Form.Label>Buscar Motel</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Ingrese el nombre del motel"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </Form.Group>

            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Ciudad</th>
                        <th>Dirección</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {moteles.map(motel => (
                        <tr key={motel.id}>
                            <td>{motel.nombre}</td>
                            <td>{motel.ciudad}</td>
                            <td>{motel.direccion}</td>
                            <td>{motel.telefono}</td>
                            <td>
                                <Button
                                    variant="warning"
                                    className="me-2"
                                    onClick={() => handleEdit(motel.id)}
                                >
                                    Editar
                                </Button>
                                <Button
                                    variant="danger"
                                    onClick={() => handleDelete(motel.id)}
                                >
                                    Eliminar
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Button variant="primary" onClick={() => navigate('/moteles/registrar')}>
                Registrar Nuevo Motel
            </Button>
        </div>
    );
};

export default MotelList; 