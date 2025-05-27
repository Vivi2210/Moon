// Función para cargar los moteles desde el backend
async function cargarMoteles() {
    try {
        const response = await fetch('http://localhost:8080/api/moteles', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Error al cargar los moteles');
        }

        const moteles = await response.json();
        mostrarMoteles(moteles);
    } catch (error) {
        console.error('Error:', error);
        alert('Error al cargar los moteles');
    }
}

// Función para mostrar los moteles en la interfaz
function mostrarMoteles(moteles) {
    const grid = document.querySelector('.grid');
    if (!grid) return;

    grid.innerHTML = '';

    moteles.forEach(motel => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${motel.imagen || 'https://via.placeholder.com/300x180'}" alt="${motel.nombre}">
            <div class="card-body">
                <div class="location">${motel.nombre}</div>
                <div class="price">${motel.direccion}</div>
                <div class="rating">
                    <i class="fas fa-phone"></i> ${motel.telefono}
                </div>
                <button onclick="verDetallesMotel(${motel.id})" class="login-btn">Ver Detalles</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Función para ver detalles de un motel específico
async function verDetallesMotel(id) {
    try {
        const response = await fetch(`http://localhost:8080/api/moteles/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Error al cargar los detalles del motel');
        }

        const motel = await response.json();
        mostrarDetallesMotel(motel);
    } catch (error) {
        console.error('Error:', error);
        alert('Error al cargar los detalles del motel');
    }
}

// Función para mostrar los detalles del motel en un modal
function mostrarDetallesMotel(motel) {
    const modal = document.getElementById('detallesModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <button class="modal-close" onclick="cerrarModal('detallesModal')">&times;</button>
        <h2>${motel.nombre}</h2>
        <p><strong>Dirección:</strong> ${motel.direccion}</p>
        <p><strong>Teléfono:</strong> ${motel.telefono}</p>
        <p><strong>Descripción:</strong> ${motel.descripcion || 'No disponible'}</p>
        <p><strong>Sitio Web:</strong> <a href="${motel.sitioWeb || '#'}" target="_blank">${motel.sitioWeb || 'No disponible'}</a></p>
    `;
    
    modal.style.display = 'flex';
}

// Funciones para manejar los modales
function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
    }
}

function cerrarModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Cargar los moteles cuando la página se carga
document.addEventListener('DOMContentLoaded', () => {
    cargarMoteles();
}); 