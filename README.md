# 🍬 C.A.N.D.Y. (Centralized Analysis Network for Data and Yields)

Hello! Welcome to C.A.N.D.Y., a smart medical ecosystem designed for patient management and real-time data analysis. 

## 📖 Project Description & Features
C.A.N.D.Y. works as a robust, two-sided platform:
1. **Patients (User Mode):** Individuals can securely register, manage their basic profile, and upload their personal and medical documents.
2. **Administrators:** They have an analytics Dashboard where they can:
   - Visualize dynamic charts regarding clinical activity and data uploads.
   - Audit hospital metrics directly from the database.
   - Review **Historical Weekly Reports** progressively grouped by date.
   - Natively export database metrics into spreadsheet formats (CSV) straight from the browser.

---

## 🏗️ Architecture & Folder Structure
To deeply understand the codebase, here is the structure we have defined:

*   **`src/app/`**: This is where pages and routes structured by the Next.js App Router live. It contains internal routing grouped by logic: `(auth)` for general login screens, and `(dashboard)` for the shielded admin (`admin/page.tsx`) and client (`user/page.tsx`) panels.
*   **`src/app/api/`**: The classic and fixed HTTP Endpoints, ideal for creating new authentication accounts and the static route to output exportable CSVs without React acting as an intermediary.
*   **`src/actions/`**: Here reside the Server Actions, exclusive backend code that interacts directly with Prisma but can be called from the Frontend without resorting to the typical REST protocol.
*   **`src/components/`**: Reusable visual fragments (UI). You will find the Registration form, the unified central Navigation Bar, Dynamic Tables (`WeeklyReports.tsx`), and Analysis Charts (`DashboardClient.tsx`).
*   **`prisma/schema.prisma`**: The pure PostgreSQL architecture establishing the *One-To-Many* relationship (One user can have many documents). 

---

## 🛠️ How to Setup and Run

Follow these steps to spin up the development environment from scratch on any computer:

1. **Install base JS dependencies:**
   Open a terminal pointing to the root folder:
   ```bash
   npm install
   ```

2. **Configure your Database Connection:**
   - There is a template file named `.env.example`. Create a new blank file and name it exactly: `.env`
   - Modify the "DATABASE_URL" variable by swapping the placeholder text with your local or web PostgreSQL credentials.

3. **Sync your tables to the SQL engine:**
   Push your Prisma schema directly to the database manager:
   ```bash
   npx prisma db push
   ```

4. **Start the Engine!**
   Begin developing in real-time:
   ```bash
   npm run dev
   ```
   *Go to your browser and enter [http://localhost:3000](http://localhost:3000)*

---

## 🔌 Fixed HTTP Endpoints (For Postman Testing)

If you need to test API communications to ensure it's performing at 100%, you can use these main routes:

1. **Register Users:**
   - HTTP Verb: `POST`
   - URL: `http://localhost:3000/api/auth/register`
   - Required Body Data (JSON): `{ "email": "candy@test.com", "password": "adminpassword123" }`

2. **User Login:**
   - HTTP Verb: `POST`
   - URL: `http://localhost:3000/api/auth/login`
   - Required Body Data (JSON): `{ "email": "candy@test.com", "password": "adminpassword123" }`

3. **Download CSV Metrics File:**
   - HTTP Verb: `GET`
   - URL: `http://localhost:3000/api/export/metrics`
   - *Note: Accessing this link directly from Google Chrome will force a native download that can be opened in your preferred spreadsheet reader.*
