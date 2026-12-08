# 💻 Ankit Bhukar — Portfolio Website
Welcome to my personal portfolio website built with **React.js**, **Framer Motion**, and **modern UI design** principles.
It showcases my work, projects, skills, and journey as a developer passionate about **AI, ML, and Web Technologies**.

🌐 **Website:** [ankit-portfolio-iota-two.vercel.app](https://ankit-portfolio-iota-two.vercel.app)

## 🖼️ Screenshots

| Home | Resume | Contact |
| ---- | ------ | ------- |
| ![Home page](docs/screenshots/home.png) | ![Resume page](docs/screenshots/resume.png) | ![Contact page](docs/screenshots/contact.png) |

---

## 🚀 Features

* 🎨 **Modern UI/UX** with black-based aesthetic theme
* ⚡ Smooth **Framer Motion** animations
* 💼 **Projects, Resume, and Contact sections**
* 🧠 Tech-focused portfolio highlighting AI/ML projects
* 📨 Functional contact form powered by **EmailJS**
* 🧩 Responsive design for all screen sizes

---

## 🛠️ Tech Stack

| Category            | Tools / Libraries                        |
| ------------------- | ---------------------------------------- |
| **Frontend**        | React.js, HTML5, CSS3, JavaScript (ES6+) |
| **Build Tool**      | Vite                                     |
| **Routing**         | React Router                             |
| **Styling**         | Custom CSS                               |
| **Animation**       | Framer Motion                            |
| **Contact Form**    | EmailJS                                  |
| **Version Control** | Git & GitHub                             |
| **Deployment**      | Vercel                                   |

---

## ⚙️ Setup Instructions

To run this project locally:

```bash
# 1️⃣ Clone the repository
git clone https://github.com/AnkitBhukarr/Ankit_Portfolio.git

# 2️⃣ Navigate to project directory
cd Ankit_Portfolio

# 3️⃣ Install dependencies
npm install

# 4️⃣ Add your EmailJS keys for the contact form
cp .env.example .env   # then fill in the three values

# 5️⃣ Run development server
npm run dev
```

Now open [http://localhost:5173](http://localhost:5173) in your browser 🚀

To make a production build, run `npm run build` (output goes to `dist/`) and `npm run preview` to check it locally.

---

## 📬 Contact

If you’d like to collaborate or just say hi 👋, feel free to reach out!

* 📧 **Email:** [ankitbhukar815@gmail.com](mailto:ankitbhukar815@gmail.com)
* 💼 **LinkedIn:** [linkedin.com/in/ankit-bhukar-4525ab324/](https://www.linkedin.com/in/ankit-bhukar-4525ab324/)

---

## 🌟 Deployment

Deployed seamlessly on **Vercel** for continuous integration and fast CDN delivery.
Every push to the `main` branch triggers an automatic rebuild and deployment.

* The EmailJS keys (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`) are set in **Vercel → Project Settings → Environment Variables**, not committed to the repo.
* `vercel.json` sends every route to `index.html`, so pages like `/about` work when opened directly or refreshed.

---

### 🏁 License

This project is open source and available under the [MIT License](LICENSE).
Feel free to fork, use, and build upon it ⭐

---

> *“Showcasing my work and passion through technology 💻”*
