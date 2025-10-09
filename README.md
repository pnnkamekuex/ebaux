# 🧠📘 EbauX --- Preparate para la EBAU

EbauX es una plataforma web diseñada para ayudar a estudiantes,
profesores y colaboradores a **preparar y gestionar recursos de la EBAU
(Evaluación del Bachillerato para el Acceso a la Universidad)** de forma
unificada, moderna y eficiente.

------------------------------------------------------------------------

## 🚀 Objetivo General

Ofrecer un entorno digital completo donde el alumnado pueda practicar
exámenes de años anteriores, crear simulacros personalizados y hacer
seguimiento de su progreso académico, mientras los docentes y
colaboradores gestionan contenido educativo y estadísticas.

------------------------------------------------------------------------

## 🧩 Funcionalidades Principales

### 👥 Sistema de Usuarios y Roles

EbauX cuenta con un sistema de inicio de sesión y registro con distintos
niveles de acceso: 
- **Administrador:** gestiona usuarios, contenido y estadísticas globales. 
- **Staff / Supervisor:** controla calidad de exámenes y solicitudes. 
- **Colaborador:** sube y revisa ejercicios por asignatura. 
- **Profesor:** gestiona grupos, asignaturas y exámenes personalizados. 
- **Alumno:** accede a material, genera simulacros y consulta su progreso.

------------------------------------------------------------------------

### 📘 Consulta de Exámenes

-   Búsqueda de exámenes por **universidad, asignatura y año**.
-   Visualización directa de enunciados y soluciones.
-   Descarga en PDF o visualización en pantalla.
-   Filtros por tipo de prueba (ordinaria/extraordinaria).

------------------------------------------------------------------------

### 🧮 Generador de Simulacros Personalizados

-   Selecciona asignaturas y años para crear un examen a medida.
-   Generación automática de ejercicios aleatorios de años anteriores.
-   Cronómetro y sistema de autocorrección.
-   Guardado de resultados para análisis de rendimiento.

------------------------------------------------------------------------

### 📊 Estadísticas y Seguimiento

-   Historial de resultados personales.
-   Media por asignatura y comparativas por comunidad autónoma.
-   Panel de progreso general con gráficos dinámicos.
-   Módulo de **orientación académica**: permite registrar las carreras
    a las que aspira el alumno, ordenarlas por preferencia y vincularlas
    a universidades específicas.

------------------------------------------------------------------------

### 🧠 Sistema de Registro Inteligente

Formulario de registro dividido en tres pasos: 
1. **Datos personales:** nombre, correo, contraseña, aceptación de políticas. 
2. **Rol dinámico:** campos adaptados según el tipo de usuario (estudiante, profesor o colaborador). 
3. **Aspiraciones académicas:** selección de carreras universitarias y preferencias.

------------------------------------------------------------------------

### 🛠️ Paneles Personalizados

Cada tipo de usuario dispone de su propio **dashboard**: 
- Alumno → exámenes, simulacros, progreso. 
- Profesor → grupos, calificaciones, exámenes generados. 
- Colaborador → revisión de ejercicios y material. 
- Admin → gestión global y estadísticas.

------------------------------------------------------------------------

### 🔐 Seguridad y Backend

-   Backend desarrollado en **Next.js + MongoDB (Mongoose)**.
-   Hash de contraseñas con **bcrypt**.
-   Validaciones exhaustivas por rol en el registro.
-   Roles gestionados mediante control de acceso en el servidor.

------------------------------------------------------------------------

### 💅 Interfaz y Estilo

-   Diseño responsive con **TailwindCSS**.
-   Animaciones suaves con **Framer Motion**.
-   Fondos dinámicos con degradados radiales.
-   Paleta cromática principal: **indigo, sky y fuchsia.**

------------------------------------------------------------------------

## ⚙️ Tecnologías Utilizadas

  Capa                   Tecnología
  ---------------------- -----------------------------------------------------------
  Frontend               Next.js 14, React, TypeScript, TailwindCSS, Framer Motion
  Backend                Node.js, MongoDB (Mongoose)
  Hosting                Vercel
  Control de versiones   Git + GitHub
  Autenticación          Next.js API Routes + bcrypt

------------------------------------------------------------------------

## 🌱 Futuras Mejoras

-   Módulo de chat y tutorías en tiempo real.
-   Integración con IA para generación automática de ejercicios.
-   Sistema de insignias y recompensas.
-   Exportación avanzada de resultados.

------------------------------------------------------------------------

## 📄 Licencia

© 2025 EbauX. Todos los derechos reservados. Proyecto desarrollado por
**PNNKamek** con fines educativos y académicos.
