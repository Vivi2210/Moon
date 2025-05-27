import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export interface Motel {
    id: number;
    nombre: string;
    direccion: string;
    telefono: string;
    latitud: number;
    longitud: number;
    descripcion: string;
    sitioWeb: string;
    proveedorId: number;
}

export const motelService = {
    getAllMoteles: async (): Promise<Motel[]> => {
        const response = await axios.get(`${API_URL}/moteles`);
        return response.data;
    },

    getMotelByNombre: async (nombre: string): Promise<Motel> => {
        const response = await axios.get(`${API_URL}/moteles/${nombre}`);
        return response.data;
    },

    getMotelesCercanos: async (latitud: number, longitud: number, radioKm: number): Promise<Motel[]> => {
        const response = await axios.get(
            `${API_URL}/moteles/cercanos?latitud=${latitud}&longitud=${longitud}&radioKm=${radioKm}`
        );
        return response.data;
    },

    createMotel: async (motel: Motel, email: string): Promise<Motel> => {
        const response = await axios.post(`${API_URL}/moteles?email=${email}`, motel);
        return response.data;
    },

    updateMotel: async (id: number, motel: Motel, email: string): Promise<void> => {
        await axios.put(`${API_URL}/moteles/${id}?email=${email}`, motel);
    }
}; 