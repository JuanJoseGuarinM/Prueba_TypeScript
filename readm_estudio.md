# 📚 Estudio y Resumen: Módulo de Pacientes y Dashboard Admin (C.A.N.D.Y.)

Este documento es una guía paso a paso de lo que construimos hoy en C.A.N.D.Y. Está redactado para que cualquier desarrollador junior o estudiante pueda entender fácilmente cómo estructurar una aplicación en Next.js con Typescript y Prisma.

---

## 📂 Organización y Encarpetado (Buenas Prácticas)

Durante la revisión general analizamos la estructura del proyecto y dejamos las cosas en su lugar correcto:

- **`src/actions/`**: Aquí guardamos las **Server Actions** (`metricActions.ts` y `documentActions.ts`). Son funciones que corren directamente en el servidor y conectan nuestros formularios de la página a la base de datos sin necesidad de crear endpoints (`route.ts`).
- **`src/lib/`**: Aquí van configuraciones genéricas, utilidades o funciones pesadas puras, como `db.ts` (conexión de Prisma) y `jwt.ts` (tokens).
- **`src/app/(dashboard)/admin/page.tsx`**: El inicio del administrador. Aquí mostramos las gráficas. Ya no usamos rutas extras como `/admin/dashboard` para hacerlo más directo.
- **`src/app/(dashboard)/user/page.tsx`**: El inicio del paciente. Igual que el admin, le pusimos aquí la opción de subir sus análisis médicos sin enrutamiento escondido.
- **`src/types/`**: Mantuvimos todos los archivos para tipar correctamente nuestros modelos, respetando la regla sagrada de tu proyecto: **CERO ANY**.

---

## 🛒 1. Modelo `Document` (Subida de Exámenes)

**¿Dónde está?** `prisma/schema.prisma`

**¿Qué hicimos?** 
Añadimos la tabla `Document` a Prisma para registrar los exámenes y PDFs que suban los usuarios. 
Lo relacionamos directamente con la tabla de `User` (Usuarios) para que siempre sepamos qué paciente subió qué examen mediante el `userId`.

**El comando de oro:** 
Cada vez que modificas `schema.prisma`, debes decirle a la base de datos de Postgres que se actualice. El comando es:
```bash
npx prisma db push
```

---

## 📨 2. Server Action: Guardar Documentos y Seguridad

**¿Dónde está?** `src/actions/documentActions.ts`

**¿Qué hace?**
1. Recibe el archivo seleccionado desde el Frontend.
2. Lee silenciosamente qué usuario está logueado pidiéndole extraer el token desde las cookies de su navegador.
   *(Nota técnica: En versiones actuales de Next.js, `cookies()` es asíncrono, por eso usamos la palabra `await cookies()` siempre para evadir errores de lectura)*.
3. Guarda un registro de "Nuevo Documento" en la base de datos.
4. Finaliza avisando a la página de Administrador (`revalidatePath('/admin')`) de que recargue los datos por detrás para que las gráficas cambien en tiempo real.

---

## 📈 3. Dashboard del Admin (Lógica Súper Sencilla)

**¿Dónde está?** `src/app/(dashboard)/admin/page.tsx`

Hicimos una limpieza a fondo de la lógica de JavaScript para que el código parezca casi lenguaje humano, en vez de matemáticas o diccionarios raros.

Hicimos 4 consultas a Base de Datos (`Prisma`):
1. **Total Pacientes:** `prisma.user.count(...)`
2. **Total Documentos:** `prisma.document.count()`
3. **Datos de la Gráfica:** 
   - Armamos nuestra gráfica "en blanco" para los últimos 7 días con un bucle simple.
   - Buscamos en la base de datos todos los documentos y usamos un `.find()` y suma (`+ 1`) básico para agregarlos a las fechas. *¡Cero complicaciones algorítmicas, 100% intuitivo!*
4. **Tabla Final (Últimos 5 documentos):**
   - Usamos `.findMany({ take: 5, orderBy: { createdAt: 'desc' } })` que es una instrucción simple para decir *"Tráeme los 5 más recientes".*
   - Usamos un superpoder de Prisma llamado `include:` para pedir el `email` del usuario dueño de ese documento para mostrarlo lado a lado en la tabla.

`DashboardClient.tsx` se separó en un archivo solo porque usa `'use client'` para poder mostrar las gráficas animadas de la librería `Recharts`.

---

### ¡Conclusión y Regla de Oro Activa!
Todo el código fue analizado, sus tipados de TypeScript reparados, su estructura de carpetas unificada en `/actions` y cuenta con explicaciones interactivas (paso a paso) en el código.

---

## 🚀 4. Probar en Postman (Endpoints vs Server Actions)

Para que pruebes el sistema, es fundamental entender la diferencia entre las dos formas en las que nos conectamos a la base de datos:

### A. Módulos de Hoy (Documentos y Métricas): ¡No usan Postman! 🛑
Para estas funciones utilizamos **Server Actions** (`src/actions/`). Esta es una nueva técnica de Next.js que ejecuta código en el servidor directamente desde el evento de un botón (`onSubmit`), **sin crear una URL pública (API REST)**. 
- **¿Cómo se prueban?** Usando los formularios directamente en las pantallas de la aplicación C.A.N.D.Y. (`/admin` o `/user`).

### B. Los Endpoints Tradicionales (Autenticación): ¡Sí usan Postman! 🟢
La autenticación sí se fabricó con Endpoints tradicionales (API REST) dentro de `/api/`. Estos son los que puedes copiar y pegar en tu Postman para probarlos:

#### 1. Registrar un Usuario Nuevo
- **Método:** `POST`
- **URL:** `http://localhost:3000/api/auth/register`
- **Body (raw > JSON):**
  ```json
  {
    "email": "juan@candy.com",
    "password": "mi-contraseña-segura"
  }
  ```

#### 2. Iniciar Sesión (Login)
- **Método:** `POST`
- **URL:** `http://localhost:3000/api/auth/login`
- **Body (raw > JSON):**
  ```json
  {
    "email": "juan@candy.com",
    "password": "mi-contraseña-segura"
  }
  ```
- **Información extra experta:** Al darle a *Send*, en la pestaña "Cookies" de Postman notarás que te ha devuelto un `refreshToken` y un `accessToken`. ¡Esa es nuestra seguridad JWT funcionando!

¡Sigue programando así, de manera sencilla, y aprenderás el triple de rápido!
