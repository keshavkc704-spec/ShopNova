# Everyday Shop — Animated Online Shopping Website

A beginner-friendly online shop starter built with Node.js, Express, HTML, CSS and JavaScript. It includes a dark neon look with motion effects and a demo shopping cart.

## Features

- Responsive homepage and product cards
- Animated hero illustration, orbit effects and glowing accents
- Scroll-reveal sections and product-card entrance animations
- Hover effects for product cards and buttons
- Product catalogue served by the Express backend
- Add to cart, adjust quantities and remove items
- Cart saved in the visitor's browser
- Demo checkout form with server-side price calculation
- Reduced-motion accessibility support

## Project structure

```text
online-shopping-website/
├── package.json
├── server.js
├── README.md
├── LICENSE
├── .gitignore
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Run locally

You need Node.js 20 or newer.

```bash
npm install
npm start
```

Then open http://localhost:3000 in your browser.

## Upload to GitHub

1. Create a new GitHub repository.
2. Upload the contents of this project folder, including `README.md` and `LICENSE`.
3. Commit the files.

If GitHub asks whether to initialize the repository with a README or choose a license during repository creation, leave those options unselected because these files are already included in this project ZIP.

## Deploy on Railway

1. Sign in at https://railway.com/.
2. Create a new project and choose **Deploy from GitHub Repo**.
3. Select this repository.
4. Railway should detect `package.json` and use the `npm start` command.
5. In the service settings, open **Networking** and generate a public domain.

The server listens on Railway's assigned `PORT` environment variable.

## Before accepting real customers

This is a learning/demo starter, not a production-ready store:

- Demo orders are not saved to a database.
- No real payment is processed.
- Add a database for products, orders and inventory.
- Integrate a trusted payment provider available in your country.
- Add authentication and secure admin controls.
- Add input validation, rate limiting, privacy and return policies, and secure order notifications.
- Replace sample products, prices, branding and contact information.

## License

This project is provided under the MIT License. See the `LICENSE` file.
