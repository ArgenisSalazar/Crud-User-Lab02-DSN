const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// Simulación de Base de Datos (Para que funcione al instante en Render)
let usuarios = [
    { id: 1, nombre: "Argenis Salazar", email: "argenis@gmail.com" },
    { id: 2, nombre: "Tecsup Alumno", email: "alumno@tecsup.edu.pe" }
];

// --- API ENDPOINTS ---
app.get('/api/usuarios', (req, res) => res.json(usuarios));

app.post('/api/usuarios', (req, res) => {
    const nuevo = { id: Date.now(), ...req.body };
    usuarios.push(nuevo);
    res.status(201).json(nuevo);
});

app.delete('/api/usuarios/:id', (req, res) => {
    usuarios = usuarios.filter(u => u.id != req.params.id);
    res.status(204).send();
});

// Servir el Frontend (HTML con diseño)
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CRUD Usuarios - Render</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    </head>
    <body class="bg-slate-50 min-h-screen p-4 md:p-8">
        <div class="max-w-4xl mx-auto">
            <div class="flex justify-between items-center mb-8">
                <h1 class="text-3xl font-bold text-slate-800">Gestión de Usuarios</h1>
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">Render Live</span>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                    <h2 class="text-lg font-semibold mb-4 text-slate-700">Nuevo Usuario</h2>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-slate-600">Nombre</label>
                            <input id="nombre" type="text" class="w-full mt-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-600">Email</label>
                            <input id="email" type="email" class="w-full mt-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                        </div>
                        <button onclick="crearUsuario()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition">
                            <i class="fa-solid fa-user-plus mr-2"></i> Agregar
                        </button>
                    </div>
                </div>

                <div class="md:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <table class="w-full text-left">
                        <thead class="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th class="px-6 py-4 text-sm font-semibold text-slate-600">Usuario</th>
                                <th class="px-6 py-4 text-sm font-semibold text-slate-600">Email</th>
                                <th class="px-6 py-4 text-sm font-semibold text-slate-600 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody id="lista-usuarios" class="divide-y divide-slate-100">
                            </tbody>
                    </table>
                </div>
            </div>
        </div>

        <script>
            async function cargarUsuarios() {
                const res = await fetch('/api/usuarios');
                const data = await res.json();
                const lista = document.getElementById('lista-usuarios');
                lista.innerHTML = data.map(u => \`
                    <tr class="hover:bg-slate-50 transition">
                        <td class="px-6 py-4 font-medium text-slate-700">\${u.nombre}</td>
                        <td class="px-6 py-4 text-slate-500">\${u.email}</td>
                        <td class="px-6 py-4 text-right">
                            <button onclick="eliminarUsuario(\${u.id})" class="text-red-500 hover:text-red-700 p-2">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                \`).join('');
            }

            async function crearUsuario() {
                const nombre = document.getElementById('nombre').value;
                const email = document.getElementById('email').value;
                if(!nombre || !email) return alert('Completa los campos');

                await fetch('/api/api/usuarios', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({ nombre, email })
                });
                document.getElementById('nombre').value = '';
                document.getElementById('email').value = '';
                cargarUsuarios();
            }

            async function eliminarUsuario(id) {
                await fetch('/api/usuarios/' + id, { method: 'DELETE' });
                cargarUsuarios();
            }

            cargarUsuarios();
        </script>
    </body>
    </html>
    `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor corriendo en puerto ' + PORT));