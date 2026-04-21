const express = require('express');
const app = express();
const PORT = 3000;

// Ruta principal
// Datos del paciente
const curso = {
    nombreCurso: "Fundamentos web",
    duracion: "2 meses",
    instructor:"JUAN tipte",
    estado: "Activo"
};

// Ruta principal
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>HealthCarePlus</title>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: linear-gradient(135deg,#00E01E);
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
            }

            .card {
                background: white;
                padding: 30px;
                border-radius: 15px;
                width: 350px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                text-align: center;
            }

            h1 {
                font-size: 20px;
                color: #333;
                margin-bottom: 20px;
            }

            .info {
                text-align: left;
                margin-top: 15px;
            }

            .info p {
                margin: 8px 0;
                font-size: 15px;
            }

            .label {
                font-weight: bold;
                color: #555;
            }
        </style>
    </head>
    <body>

        <div class="card">
            <h1>Sistema de Registro de Cursos</h1>
            <p style="color: green;">Funcionando Correctamente</p>

            <div class="info">
                <p><span class="label">Nombre:</span> ${curso.nombreCurso}</p>
                <p><span class="label">Duracion:</span> ${curso.duracion}</p>
                <p><span class="label">Instructor:</span> ${curso.instructor}</p>
                <p><span class="label">Estado:</span> 
                    <span  style="color: green;">${curso.estado}</span>
                </p>
            </div>
        </div>

    </body>
    </html>
    `);
});
// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});