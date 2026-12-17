# 🚗 MORENT — Car Rent App

A responsive car rental web app built with **Angular 22** and **Tailwind CSS 4**.
Browse cars, compare specs and rent the one you like — on desktop or mobile.

> 🚧 **Work in progress** — the layout and core UI components are in place; pages, routing and real car data are coming next.

---

### Tech stack
![Static Badge](https://img.shields.io/badge/Angular%2022-red?style=for-the-badge&logo=Angular)
![Static Badge](https://img.shields.io/badge/Typescript-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Static Badge](https://img.shields.io/badge/RxJS-%23B7178C?style=for-the-badge&logo=reactivex&logoColor=white)
![Static Badge](https://img.shields.io/badge/TailwindCss%204-%2306B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Static Badge](https://img.shields.io/badge/Vitest-%236E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Static Badge](https://img.shields.io/badge/Prettier-%23F7B93E?style=for-the-badge&logo=prettier&logoColor=white)

---

### ✨ Features
- 📱 **Responsive layout** — separate desktop and mobile header (switches at 768px), mobile-first footer
- 🧩 **Reusable components** — car card, button with `primary` / `secondary` variants, header and footer
- ⚡ **Modern Angular** — standalone components, signals, `input()` / `computed()`, new `@if` control flow
- 🎨 **Design system** — full color palette (primary, secondary, success, error, warning, information) as Tailwind `@theme` tokens

### 🛣️ Roadmap
- [ ] Home page with popular & recommended cars
- [ ] Car detail page
- [ ] Search and filters (type, capacity, price)
- [ ] Favorites ❤️
- [ ] Rental / checkout form
- [ ] Routing between pages

---

### 📁 Project structure
```
src/
├── app/
│   ├── shared/
│   │   ├── button/        # Reusable button (primary / secondary)
│   │   ├── card/          # Car card: name, type, fuel, transmission, seats, price
│   │   └── layout/
│   │       ├── header/    # Desktop + mobile header with search
│   │       └── footer/
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.css             # Tailwind import + color theme tokens
└── index.html
public/svgs/               # Icons (heart, notification, settings)
```

### 🚀 Getting started
```bash
# clone the repo
git clone https://github.com/mishoaltf4/car-rent.git
cd car-rent

# install dependencies
npm install

# start the dev server → http://localhost:4200
npm start
```

| Command | What it does |
| --- | --- |
| `npm start` | Run the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run watch` | Rebuild on every change (development) |
| `npm test` | Run unit tests with Vitest |

---

Made with ❤️ by [Bloodny](https://github.com/mishoaltf4)
