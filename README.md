# SISPA – Backend y Frontend Simple

Este repositorio contiene un **CRUD funcional para la gestión de Aprendices**, con relaciones a **Programas** e **Instructores**.  
El backend está desarrollado en **Node.js + Express** y conectado a **MySQL**, y se consume desde un **frontend simple (HTML + JavaScript)**.

---

## 📁 Estructura del proyecto

app.js → Punto de entrada del servidor
config/db.js → Configuración de conexión a MySQL
controller/ → Controladores (Aprendices, Instructores, Faltas)
routes/ → Rutas del CRUD
services/dbService.js → Lógica de acceso a la base de datos
public/ → Frontend estático (HTML + JS)
.env → Variables de entorno

yaml
Copiar código

---

## 🔗 Endpoints principales

### Aprendices
- **GET** `/api/aprendices` → Obtener todos los aprendices
- **POST** `/api/aprendices` → Crear un aprendiz
- **PUT** `/api/aprendices/:id` → Actualizar un aprendiz
- **DELETE** `/api/aprendices/:id` → Eliminar un aprendiz

---

## 🛠️ Tecnologías usadas

- Node.js
- Express
- MySQL
- mysql2
- HTML + JavaScript (Fetch API)
- dotenv

---

## 🗄️ Base de datos

Base de datos utilizada: **sispa**

Tablas principales:
- programas
- instructores
- aprendices
- faltas
- alertas_desercion

Las tablas están relacionadas mediante **claves foráneas**.

---

## ⚙️ Variables de entorno

Crear un archivo **.env** en la raíz del proyecto:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=sispa
PORT=8000
▶️ Cómo ejecutar el proyecto
Clonar el repositorio:

bash
Copiar código
git clone https://github.com/lauraSofia123/Backend-Sispa.git
Entrar al proyecto:

bash
Copiar código
cd Backend-Sispa
Instalar dependencias:

bash
Copiar código
npm install
Ejecutar el servidor:

bash
Copiar código
npm run dev
o

bash
Copiar código
node app.js
🌐 URL del servidor
arduino
Copiar código
http://localhost:8000
