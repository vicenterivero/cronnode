const axios = require('axios');

// Configuración
const URL = 'http://localhost:3999/send-message';
const INTERVALO_MS = 500; // 0.5 segundos

const payload = {
    "number": "9982362070",
    "message": "test3",
    "mediaUrl": "https://cdn.pixabay.com/photo/2023/08/24/00/58/horse-8209533_1280.jpg"
};

let contador = 0;

/**
 * Función que realiza el envío
 */
const enviarMensaje = async () => {
    contador++;
    const idLocal = contador;
    
    console.log(`[${idLocal}] Enviando petición...`);

    try {
        const response = await axios.post(URL, payload, {
            headers: {
                'Content-Type': 'application/json',
                // Si tu API requiere el token JWT que configuramos antes, añádelo aquí:
                'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoidmljZW50ZXJpdmVyb2RleGEiLCJpYXQiOjE3NjkxMDM3NzF9.x6ekWK166oy_0Vjp2Cr2LJFCEIShN_rZFNlRR67-L0o'
            }
        });
        
        console.log(`[${idLocal}] ✅ Éxito:`, response.data.message || response.statusText);
    } catch (error) {
        console.error(`[${idLocal}] ❌ Error:`, error.response ? error.response.status : error.message);
    }
};

// Iniciar el ciclo infinito cada 500ms
console.log(`Iniciando envío masivo a ${URL} cada ${INTERVALO_MS}ms...`);
setInterval(enviarMensaje, INTERVALO_MS);