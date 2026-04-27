# 🍬 C.A.N.D.Y. - Ecosistema Médico Inteligente

¡Bienvenido a **C.A.N.D.Y.**! Un ecosistema médico de vanguardia diseñado para la gestión de pacientes, análisis de datos e integración con Inteligencia Artificial. Este proyecto proporciona un entorno seguro y eficiente tanto para administradores médicos como para pacientes.

---

## 🚀 Descripción del Proyecto

**C.A.N.D.Y.** (Centralized Analysis Network for Data and Yields) es una plataforma integral que permite la recopilación de documentos médicos, visualización de métricas en tiempo real y gestión de roles. La arquitectura está preparada para escalar y eventualmente conectar rutinas de Inteligencia Artificial para el análisis profundo de los datos hospitalarios.

---

## 🏗️ Arquitectura del Proyecto

El proyecto está construido sobre Next.js (App Router) y sigue una estructura modular y segura:

*   📂 **`src/app/`**: Contiene todas las páginas, enrutamiento y protección de rutas (Admin / User / Auth).
*   📂 **`src/actions/`**: *(Anteriormente `src/lib/actions`)* Aquí reside la **Lógica de Servidor (Server Actions)**. Centraliza las llamadas a la base de datos de manera segura sin exponer endpoints innecesarios.
*   📂 **`src/components/`**: Componentes reutilizables de React (UI y Formularios).
*   📂 **`prisma/schema.prisma`**: La única fuente de verdad para la base de datos. Define los modelos (`User`, `Document`, `Metric`) y sus relaciones.

---

## ✨ Funcionalidades Clave

*   🔐 **Autenticación y Autorización:** Sistema robusto basado en roles (`ADMIN` y `USER`).
*   📊 **Dashboard Interactivo:** Gráficas dinámicas implementadas con **Recharts**, que reflejan datos reales consultados directamente de la base de datos.
*   ⚙️ **CRUD de Métricas:** Interfaz diseñada para que el administrador pueda crear, leer, actualizar y gestionar métricas hospitalarias configurables.
*   📄 **Gestión de Documentos:** Sistema de subida segura donde los pacientes (`USER`) pueden cargar sus archivos.
*   📥 **Exportación Profesional (CSV):** Descarga instantánea de reportes y métricas usando una API nativa que aprovecha los Headers HTTP.

---

## 🛠️ Tecnologías Usadas

*   **Framework Core:** Next.js 14+ (App Router)
*   **Lenguaje:** TypeScript (Tipado estricto)
*   **Base de Datos & ORM:** PostgreSQL + Prisma ORM
*   **Estilos:** Tailwind CSS (Diseño responsive y moderno)
*   **Visualización de Datos:** Recharts

---

## 💻 Instrucciones de Instalación

Sigue estos pasos para arrancar el proyecto en tu entorno local:

1. **Clonar el repositorio y entrar al directorio:**
   ```bash
   git clone <url-del-repo>
   cd pruebaTS
   ```

2. **Instalar las dependencias:**
   ```bash
   npm install
   ```

3. **Configurar las variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto y añade tu cadena de conexión a PostgreSQL:
   ```env
   DATABASE_URL="postgresql://usuario:password@localhost:5432/candy_db?schema=public"
   ```

4. **Sincronizar la Base de Datos:**
   Envía el esquema a tu base de datos:
   ```bash
   npx prisma db push
   ```

5. **Iniciar el Servidor de Desarrollo:**
   ```bash
   npm run dev
   ```

6. **Explorar el proyecto:**
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador. Puedes revisar la base de datos con:
   ```bash
   npx prisma studio
   ```

---
