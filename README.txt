STUDENT RESULT APP (CLEAN VERSION)

Steps to run:

1. Install dependencies (only once):

   npm install

2. Start the fake backend (JSON Server) in one terminal:

   npm run server

   This will start json-server on:
   http://localhost:3001/students

3. In another terminal, start the React app:

   npm start

4. Open the app in the browser:

   http://localhost:3000

Notes:
- Do NOT edit node_modules.
- If port 3001 is busy, you can change it in package.json (server script)
  and also update API_URL in src/services/studentService.js to the same port.
