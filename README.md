<div align="center">

# ✨ NovaSpark Digital

**A modern, high-converting landing page for a fictional software startup and digital agency.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-5b4bff?style=for-the-badge)](https://arnabm10.github.io/novaspark-business-landing-page/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-181717?style=flat&logo=github&logoColor=white)

[View Live Demo](https://arnabm10.github.io/novaspark-business-landing-page/) · [Report a Bug](https://github.com/ArnabM10/novaspark-business-landing-page/issues)

</div>

---

## 📖 Overview

NovaSpark Digital is a responsive, accessible, single-page business website built with **semantic HTML5, modern CSS3 and vanilla ES6+ JavaScript**. It uses no frameworks or external UI libraries, so it is lightweight, fast and easy to customize.

🔗 **Live site:** https://arnabm10.github.io/novaspark-business-landing-page/

## 🚀 Features

- **Sticky navigation** with a working JavaScript hamburger menu on mobile
- **Hero section** with a custom inline SVG dashboard illustration
- **Services grid** with four cards, icons and consistent hover effects
- **About and trust metrics** with animated count-up numbers
- **Contact form** with HTML5 validation plus custom JavaScript validation and a confirmation message
- **Fully responsive** layout, optimized below `768px` with touch-friendly 48px targets
- **Accessible** markup: ARIA attributes, visible focus states, live regions and reduced-motion support
- **Smooth scrolling** and a header shadow on scroll
- **SVG favicon** matching the brand

## 🛠️ Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Markup   | Semantic HTML5                          |
| Styling  | CSS3 (Flexbox, Grid, custom properties) |
| Behavior | Vanilla JavaScript (ES6+)               |
| Hosting  | GitHub Pages                            |

## 📁 Project Structure

```
novaspark-business-landing-page/
├── index.html        # Page markup
├── favicon.svg       # Site icon
├── css/
│   └── style.css     # Styles and design tokens
├── js/
│   └── script.js     # Menu, validation, animations
└── README.md
```

## 💻 Getting Started

No build step is required.

```bash
# Clone the repository
git clone https://github.com/ArnabM10/novaspark-business-landing-page.git

# Enter the project folder
cd novaspark-business-landing-page

# Open index.html in your browser, or serve it locally:
npx serve
```

## 🎨 Customization

All brand colors, spacing and sizes are CSS variables at the top of `css/style.css`:

```css
:root {
  --primary: #5b4bff;
  --accent: #ff7a3d;
  --radius: 14px;
}
```

To connect the contact form to a real backend, replace the placeholder comment in the submit handler in `js/script.js` with a `fetch()` call to your endpoint (or a form service such as Formspree).

## 🌐 Deployment

This site is deployed with **GitHub Pages**:

1. Push the code to the `main` branch.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, then choose `main` and `/ (root)`.
4. The site goes live at https://arnabm10.github.io/novaspark-business-landing-page/

## 👤 Author

**Arnab Manna**

## Contact

<p>
  <a href="mailto:arnabmanna221@gmail.com"><img src="https://img.shields.io/badge/-Gmail-D14836?style=flat-square&logo=gmail&logoColor=white" alt="Email"></a>
  <a href="https://www.linkedin.com/in/arnab-manna24/"><img src="https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://github.com/ArnabM10"><img src="https://img.shields.io/badge/-GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
</p>

---

<div align="center">
Made with ❤️ as a front-end showcase project.
</div>
