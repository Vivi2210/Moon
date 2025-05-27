import React, { useState, useEffect } from 'react';
import { 
    Container, 
    Grid, 
    Card, 
    CardContent, 
    Typography, 
    CardActions, 
    Button,
    CircularProgress,
    Alert
} from '@mui/material';
import { motelService, Motel } from '../services/motelService';

const MotelList: React.FC = () => {
    const [moteles, setMoteles] = useState<Motel[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadMoteles();
    }, []);

    const loadMoteles = async () => {
        try {
            const data = await motelService.getAllMoteles();
            setMoteles(data);
            setError(null);
        } catch (err) {
            setError('Error al cargar los moteles');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Container sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Container>
        );
    }

    if (error) {
        return (
            <Container sx={{ mt: 4 }}>
                <Alert severity="error">{error}</Alert>
            </Container>
        );
    }

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Moteles Disponibles
            </Typography>
            <Grid container spacing={3}>
                {moteles.map((motel) => (
                    <Grid item xs={12} sm={6} md={4} key={motel.id}>
                        <Card>
                            <CardContent>
                                <Typography variant="h5" component="h2">
                                    {motel.nombre}
                                </Typography>
                                <Typography color="textSecondary" gutterBottom>
                                    {motel.direccion}
                                </Typography>
                                <Typography variant="body2" component="p">
                                    Tel: {motel.telefono}
                                </Typography>
                                {motel.descripcion && (
                                    <Typography variant="body2" sx={{ mt: 1 }}>
                                        {motel.descripcion}
                                    </Typography>
                                )}
                            </CardContent>
                            <CardActions>
                                {motel.sitioWeb && (
                                    <Button 
                                        size="small" 
                                        href={motel.sitioWeb}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Visitar Sitio Web
                                    </Button>
                                )}
                                <Button size="small" color="primary">
                                    Ver Detalles
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default MotelList; 