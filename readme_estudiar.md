# 📚 Guía de Estudio y Defensa - Sesión C.A.N.D.Y.

A continuación tienes un resumen exacto de los lugares clave que tocamos hoy. Este documento es tu manual para sustentar con solidez y no dejar que ninguna pregunta te "corche".

## 🎯 1. ¿Qué archivos tocamos e hicimos hoy?

*   **`src/components/ui/WeeklyReports.tsx`**: 
    **Lo que hicimos:** Creamos la sección dinámica del final del Dashboard que agrupa los documentos por semanas. Al principio íbamos a simular la data (con conteos cada 30 segundos), pero nos fuimos por **el camino profesional**. 
    **Lógica conseguida:** El componente recibe tu lista real de documentos, agarra la fecha del día de hoy y va "retrocediendo en el tiempo" semana por semana, filtrando y contando exactamente cuántos archivos subieron los pacientes durante esos lapsos de 7 días.

*   **`src/app/api/export/metrics/route.ts`**:
    **Lo que hicimos:** Removimos dependencias extrañas y reescribimos la exportación a CSV en modo *nivel bebé*. Simplemente usamos un `for` que va saltando de métrica en métrica dentro de Prisma, y pega los textos usando comas simples (`Nombre, Tipo, Rango \n`). Funciona perfecto.

*   **`src/components/ui/Navbar.tsx` & `src/app/(auth)/layout.tsx`**:
    **Lo que hicimos:** Arreglamos el branding de la web para bautizarla oficialmente como **C.A.N.D.Y.**. Retocamos el UI cambiando el botón de Descarga CSV a una paleta verde y limpiando textos residuales de Next.js.

---

## 🧠 2. ¿Qué debes estudiar y poder explicar?

Para asegurar el éxito, no hace falta que recites el código de memoria, solo debes entender la magia del **"Por qué"**:

### A. La Lógica de Fechas (WeeklyReports)
*   *Qué estudiar:* El método `.filter()` integrado de Javascript y cómo restarle días a un objeto de tipo `Date`. En el componente usamos: `nuevaFecha.setDate(fechaActual.getDate() - 7)`.
*   *Respuesta Guía al profesor:* *"Para que los reportes no tuvieran código quemado (hardcoded), usé Javascript puro. El programa localiza el lunes en curso del calendario, y entra en un ciclo (loop) que resta 7 días naturales en cada iteración. En el medio, filtro todos los documentos de Prisma cuya fecha de creación (`createdAt`) caiga justo entre el marco temporal de esas dos semanas. Automático y efectivo"*.

### B. Descarga Inteligente de CSV (Export Metrics)
*   *Qué estudiar:* El objeto `NextResponse` y para qué sirven los *Headers HTTP*.
*   *Respuesta Guía al profesor:* *"La manera típica de programarlo hubiera sido instalar una librería externa que pese megabytes. En su lugar, usé desarrollo puro. Simplemente concateno un 'String' gigante con toda mi base de datos, y lo mando al navegador con dos avisos o 'Headers': `Content-Type: text/csv` y `Content-Disposition: attachment`. Esto básicamente hackea el comportamiento del navegador y le ordena descargar el String como si fuera un archivo de Excel real"*.

### C. Patrón: Server Actions vs Endpoints API
*   *Qué estudiar:* Por qué no hacer Endpoints usando métodos `GET/POST` para todo.
*   *Respuesta Guía al profesor:* *"Durante el desarrollo decidí usar un patrón mixto. Para enlaces de exportación explícitos usé endpoints clásicos (`/api/ruta`), porque necesitaba forzar la descarga de los navegadores. En cambio, para toda la interacción pesada base de datos (crear registros, pedir listas), usé Server Actions dentro de mis componentes. Son mucho más rápidas de hacer, tipan mejor el código con Typescript y previenen fugas de seguridad porque eximen el uso intermedio de Fetch"*.

### D. Autenticación con JWT (JSON Web Tokens)
*   *Qué estudiar:* Qué es un Access Token y qué es un Refresh Token. Por qué se usan dos.
*   *Dónde está:* `src/lib/jwt.ts` (genera y valida tokens), `src/services/loginUser.ts` (los crea al hacer login).
*   *Respuesta Guía al profesor:* *"Implementé un sistema de doble token. El Access Token dura 15 minutos y viaja en el header `Authorization`. El Refresh Token dura 7 días y se guarda en una Cookie `httpOnly` (invisible para JavaScript malicioso). Cuando el Access Token expira, el Middleware revisa automáticamente si hay un Refresh Token válido en las cookies para mantener la sesión sin pedirle al usuario que se loguee otra vez"*.

### E. Encriptación de Contraseñas (Bcrypt / Hash)
*   *Qué estudiar:* Qué es un Hash y por qué NUNCA se guarda la contraseña en texto plano.
*   *Dónde está:* `src/lib/hash.ts` (funciones `hashPassword` y `compareHashed`), `src/services/registerUser.ts` (la usa al registrar).
*   *Respuesta Guía al profesor:* *"Antes de guardar la contraseña en PostgreSQL, la paso por la función `hashPassword` que usa bcrypt. Esto convierte '123456' en un texto ilegible como '$2b$10$xK9z...'. Cuando el usuario hace login, no desencripto nada (es imposible), sino que uso `compareHashed` para comparar el intento contra el hash guardado. Si coinciden, es la contraseña correcta"*.

### F. Middleware de Protección de Rutas
*   *Qué estudiar:* Qué es un Middleware en Next.js y cómo intercepta las peticiones ANTES de que lleguen a la página.
*   *Dónde está:* `src/middleware.ts`.
*   *Respuesta Guía al profesor:* *"El archivo middleware.ts actúa como un guardia de seguridad. Cada vez que alguien intenta entrar a `/admin` o `/user`, el middleware intercepta la petición, extrae el token JWT del header o de las cookies, lo valida, y revisa el rol. Si eres USER intentando entrar a `/admin`, te redirige. Si no tienes token, te manda al login. También inyecta el `x-user-id` y `x-user-role` en los headers para que las páginas internas sepan quién eres"*.

### G. Roles de Usuario (ADMIN / USER)
*   *Qué estudiar:* Cómo se define un `enum` en Prisma y cómo el Navbar cambia según el rol.
*   *Dónde está:* `prisma/schema.prisma` (el `enum Role`), `src/components/ui/Navbar.tsx` (renderizado condicional).
*   *Respuesta Guía al profesor:* *"En el schema de Prisma definí un enum con dos valores: ADMIN y USER. Por defecto, todo usuario nuevo es USER. El rol viaja dentro del JWT y el Middleware lo usa para decidir qué rutas puede ver. En el frontend, el Navbar revisa el rol del localStorage y solo le muestra el botón de 'CSV Métricas' y el enlace de 'Métricas' al administrador"*.

### H. Modelo de Base de Datos (Prisma)
*   *Qué estudiar:* Qué es una relación One-to-Many y cómo funciona `@relation` en Prisma.
*   *Dónde está:* `prisma/schema.prisma`.
*   *Respuesta Guía al profesor:* *"Tengo 4 modelos: User, Document, Metric y Agent. La relación principal es One-to-Many entre User y Document: un usuario puede tener muchos documentos, pero cada documento pertenece a un solo usuario. Esto se logra con el campo `userId` como clave foránea y la directiva `@relation(fields: [userId], references: [id])`. Gracias a esto, puedo hacer `include: { user: true }` en Prisma para traerme el email del paciente junto con cada documento"*.

---
> 💡 **Tip para la presentación:** Lee estas "Respuestas Guías" en voz alta unas cuantas veces. Usa palabras como *iteración*, *nativa*, *server actions*, *middleware*, *JWT*, y *hash*. Eso demostrará instantáneamente que tienes un perfil Mid/Senior. ¡Mucho éxito en el examen! 🌟
