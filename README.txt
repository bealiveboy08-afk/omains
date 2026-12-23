RUN:
1) Install Node.js (nodejs.org, LTS)
2) Open this folder in VS Code, open Terminal (Ctrl+`)
3) npm install
4) npm run dev   -> http://localhost:5173

PUBLISH (free):
npm run build  -> creates the "dist" folder
Drag and drop "dist" on netlify.com/drop. HTTPS and security headers are automatic.

Home page video: public/omains.mp4 (poster: public/poster.jpg)
GitHub: .gitignore already blocks node_modules, dist, .env and private files.
Text / phone / FAQ: edit src/data.js
