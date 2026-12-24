# ACS Viitorul Variaș - VARIANTA EXACTĂ, pentru VS Code

Aceasta este EXACT varianta originală de pe site, nu o copie simplificată.
Același App.tsx, același index.css, aceleași poze, același design.

Singura diferență: salvarea mesajelor / înscrierilor merge acum în browser (localStorage),
ca să meargă și pe Vercel, fără serverul de aici.

## Cum îl pornești în VS Code
1. Descarcă ZIP-ul și dă Extract. ATENȚIE: extrage conținutul DIRECT în folderul unde vrei proiectul,
   ca să ai package.json direct în folder, nu folder în folder.
2. Deschide folderul în VS Code (folderul unde vezi package.json).
3. Terminal în VS Code:
   npm.cmd install
   npm.cmd run dev
   (folosește npm.cmd, nu npm, dacă PowerShell blochează scripturile)
4. Deschide http://localhost:5173

## Cum îl pui pe GitHub + Vercel
1. GitHub: repo nou, urci TOATE fișierele și folderele (package.json, vite.config.ts, tailwind.config.js, index.html, src/, etc.)
2. Vercel: Add New -> Project -> alegi repo-ul
   Framework: Vite, Build: npm run build, Output: dist, Deploy

## Cum îl pui pe Google
1. Cumperi domeniu, ex. viitorulvarias.ro
2. Vercel -> Settings -> Domains -> adaugi domeniul
3. search.google.com/search-console -> adaugi domeniul -> ceri indexare
