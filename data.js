/**
 * @file data.js
 * @description Módulo centralizado para la gestión de persistencia en db.json.
 * Proporciona métodos seguros de lectura y escritura para evitar la pérdida de integridad de datos.
 */

const fs = require('fs');
const path = require('path');

// Definimos la ruta absoluta al archivo db.json. 
// __dirname garantiza que siempre apunte a la carpeta raíz del proyecto.
const DB_PATH = path.join(__dirname, 'db.json');

/**
 * leerDB
 * @description Extrae la información actual del archivo JSON.
 * @returns {Object} Un objeto con las colecciones de usuarios, alumnos, materias y calificaciones.
 */
const leerDB = () => {
    try {
        // Verificamos si el archivo existe antes de intentar leerlo
        if (!fs.existsSync(DB_PATH)) {
            // Si no existe, creamos la estructura inicial para que el sistema no falle
            const estructuraInicial = {
                usuarios: [],
                alumnos: [],
                materias: [],
                calificaciones: []
            };
            fs.writeFileSync(DB_PATH, JSON.stringify(estructuraInicial, null, 2), 'utf-8');
            return estructuraInicial;
        }

        const data = fs.readFileSync(DB_PATH, 'utf-8');
        
        // Validamos que el archivo no esté vacío
        if (!data.trim()) {
            return { usuarios: [], alumnos: [], materias: [], calificaciones: [] };
        }

        return JSON.parse(data);
    } catch (error) {
        console.error("❌ ERROR CRÍTICO AL LEER DB.JSON:", error.message);
        // Devolvemos una estructura vacía para que el servidor pueda seguir corriendo
        return { usuarios: [], alumnos: [], materias: [], calificaciones: [] };
    }
};

/**
 * guardarDB
 * @description Serializa y escribe el objeto de datos en el archivo JSON.
 * @param {Object} data - El objeto completo de la base de datos a persistir.
 */
const guardarDB = (data) => {
    try {
        // Usamos JSON.stringify con indentación de 2 espacios para que sea legible por humanos
        const jsonString = JSON.stringify(data, null, 2);
        fs.writeFileSync(DB_PATH, jsonString, 'utf-8');
    } catch (error) {
        console.error("❌ ERROR CRÍTICO AL GUARDAR EN DB.JSON:", error.message);
    }
};

// Exportamos las funciones para que puedan ser utilizadas por cualquier ruta del sistema
module.exports = {
    leerDB,
    guardarDB
};