```markdown
# EatWell Restaurant Website

A modern, responsive restaurant website built with Next.js and Tailwind CSS. This mock project showcases a beautiful culinary gallery, menu offerings, and reservation system.

## 🍽️ Project Overview

EatWell is a fictional restaurant website created as a portfolio project to demonstrate modern web development practices. The website features a visually appealing design with smooth animations, responsive layouts, and a user-friendly interface.

**Live Demo:** [Coming Soon]

## ✨ Features

- **Responsive Design** - Fully responsive layout that works seamlessly on mobile, tablet, and desktop devices
- **Smooth Animations** - Implemented with Framer Motion for engaging user experiences
- **Interactive Gallery** - Dynamic image gallery with grid layout and full-screen images on mobile
- **Menu Categories** - Organized menu sections (Breakfast, Lunch, Dinner) with pricing
- **Offer Cards** - Seasonal offers and promotions display
- **Contact Form** - Interactive contact form with validation (mock functionality)
- **Modern UI** - Clean, contemporary design with proper typography and spacing

## 🛠️ Tech Stack

- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Language:** JavaScript (JSX)
- **Development:** Node.js

## 📁 Project Structure

```
eatwell-restaurant/
├── public/
│   └── images/
│       ├── menu_1.jpg
│       ├── menu_2.jpg
│       ├── menu_3.jpg
│       ├── offer_1.jpg
│       ├── offer_2.jpg.webp
│       └── offer_3.jpg
├── src/
│   └── components/
│       ├── Gallery.jsx
│       ├── GalleryImages.jsx
│       ├── Header.jsx
│       ├── Footer.jsx
│       └── ...
├── styles/
│   └── globals.css
├── pages/
│   ├── index.jsx
│   ├── about.jsx
│   ├── menu.jsx
│   ├── gallery.jsx
│   └── contact.jsx
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/eatwell-restaurant.git
cd eatwell-restaurant
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to `http://localhost:3000` to see the application running.

### Building for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design Features

- **Mobile-first approach** with Tailwind CSS breakpoints
- **Gallery grid** adapts from 2 columns (mobile) to 3 columns (desktop)
- **Last gallery image** spans full width on mobile screens for visual impact
- **Navigation menu** collapses to hamburger menu on mobile devices
- **Flexible typography** scales appropriately across devices

## 🎨 Key Components

### Gallery Component
```jsx
- Responsive grid layout
- Dynamic image loading
- Framer Motion animations
- Full-width last image on mobile
```

### Menu Section
```jsx
- Tabbed interface (Breakfast, Lunch, Dinner)
- Price display
- Item descriptions
- Responsive card layout
```

### Contact Form
```jsx
- Input validation
- Form submission handling
- Mock functionality (portfolio purposes)
```

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS for styling with custom configurations in `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom theme extensions
    },
  },
  plugins: [],
}
```

## 📝 Mock Project Disclaimer

**Important:** This website is a mock/portfolio project created for learning purposes. It is not a real restaurant business. Features such as:
- Contact form submissions
- Reservation system
- Order placement

are simulated and do not process actual transactions or store user data.

## 👨‍💻 Author

**Tonderai Kawere**
- Portfolio: [Tonderai Kawere](https://tonde-portfolio.vercel.app/)
- GitHub: [@tonderaikawere](https://github.com/tonderaikawere)
- Email: tondekawere@gmail.com

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 Tonderai Kawere

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Template inspiration from modern restaurant websites
- Images used for demonstration purposes
- Icons provided by React Icons library
- Fonts and styling from Tailwind CSS

## 🚧 Future Improvements

- [ ] Add backend integration with a database
- [ ] Implement real reservation system
- [ ] Add user authentication
- [ ] Create admin dashboard for menu management
- [ ] Add online ordering functionality
- [ ] Implement dark mode toggle
- [ ] Add SEO optimization
- [ ] Improve accessibility features

## 📞 Contact

For questions or feedback about this project, please reach out:
- **Email:** tondekawere@gmail.com
- **Location:** Bulawayo, Zimbabwe

---

**Note:** This project is part of a portfolio showcasing Next.js and modern web development skills. All content is fictional and created for demonstration purposes only.
```

This README provides comprehensive documentation for your EatWell restaurant project, including:
- Project overview and features
- Tech stack details
- Installation instructions
- Component descriptions
- Responsive design notes
- License information
- Author credits
- Future improvement ideas