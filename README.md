# Rinku-Pagos

## Descripción
Sistema web para la gestión de empleados, captura de movimientos y cálculo de pagos mensuales según reglas específicas en el archivo Ejercicio Tecnico ML.

## Estructura del proyecto

- **Cliente/**
  - `index.html`: Interfaz web con formularios para empleados, movimientos y consulta de pagos mensuales.
  - `main.js`: Lógica frontend para interactuar con la API, mostrar/ocultar formularios y consultar pagos.
  - `styles.css`: Estilos visuales para toda la aplicación.
- **Server/**
  - `src/app.js`: Configuración principal del servidor Express y rutas.
  - `src/db.js`: Conexión a la base de datos MySQL.
  - `src/controllers/empleados.controller.js`: Lógica para crear empleados.
  - `src/controllers/movimientos.controller.js`: Lógica para registrar movimientos y calcular pagos mensuales.
  - `src/routes/empleados.routes.js`: Rutas para empleados.
  - `src/routes/movimientos.routes.js`: Rutas para movimientos y pagos mensuales.

## Instalación y ejecución

1. Instala dependencias en el backend:
   ```sh
   cd Server
   npm install
   ```
2. Configura la base de datos MySQL y crea las tablas:
   ```sql
   CREATE TABLE empleados (
     id INT AUTO_INCREMENT PRIMARY KEY,
     nombre VARCHAR(100),
     numero INT,
     role ENUM('CHOFER','CARGADOR','AUXILIAR') NOT NULL
   );
   CREATE TABLE movimientos (
     id INT AUTO_INCREMENT PRIMARY KEY,
     fecha DATE NOT NULL,
     empleadoId INT NOT NULL,
     tipo ENUM('ENTRADA','SALIDA') NOT NULL,
     cantidad INT NOT NULL,
     FOREIGN KEY (empleadoId) REFERENCES empleados(id)
   );
   ```
3. Inicia el servidor backend:
   ```sh
   npm run dev
   ```
4. Abre el archivo `index.html` en tu navegador para usar el frontend.

## Funcionalidades

- **Empleados:**
  - Crear empleados con nombre, número y rol.
  - El formulario se muestra/oculta con el botón "Nuevo".
- **Movimientos:**
  - Registrar movimientos de tipo "ENTRADA" (entregas) y "SALIDA" (otros movimientos).
  - El formulario se muestra/oculta con el botón "Nuevo".
- **Pagos mensuales:**
  - Consultar pagos mensuales por empleado, calculados según:
    - Sueldo base: $30/hora × 8 horas × 6 días × 4 semanas
    - Bono por hora según rol
    - $5 por entrega (solo "ENTRADA")
    - Retención ISR 9% y 3% adicional si el sueldo > $10,000
    - Vales de despensa 4% sobre sueldo mensual
  - La información se puede expandir/ocultar con un botón.

## Notas técnicas
- El frontend usa JavaScript puro y CSS.
- El backend usa Node.js, Express y MySQL.
- El cálculo de pagos mensuales se realiza en el backend y se consulta vía API.
- Los movimientos de tipo "SALIDA" no afectan el pago, solo se registran.

