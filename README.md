# 🌟 Sonali's Portfolio Website

A modern, professional portfolio website for Sonali - Accounts Manager, Tax Consultant & Business Advisor.

![Portfolio Preview](assets/preview.png)

## ✨ Features

- **Modern Design**: Clean, professional design with a dark theme
- **Smooth Animations**: GSAP-powered animations and scroll effects
- **Particle Background**: Interactive particle.js background
- **Responsive**: Fully responsive design for all devices
- **AOS Animations**: Animate On Scroll effects throughout the site
- **Typing Effect**: Dynamic typing animation in hero section
- **Counter Animation**: Animated statistics counters
- **Contact Form**: Professional contact form with validation
- **SEO Optimized**: Meta tags and semantic HTML for better SEO

## 🚀 Quick Start

### 1. Setup Image

**IMPORTANT**: You need to add Sonali's photo to the assets folder:

1. Save the professional photo as `sonali-photo.png` in the `assets` folder
2. The image should be:
   - Professional headshot or portrait
   - High resolution (at least 800x800px)
   - PNG format with transparent background (recommended) or JPG
   - File name: `sonali-photo.png`

### 2. Open the Website

Simply open `index.html` in your web browser:

```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

Or right-click on `index.html` and select "Open with" your preferred browser.

### 3. For Local Development

If you want to run a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
SonaPortfolio/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles and animations
├── script.js           # JavaScript and animations
├── assets/
│   └── sonali-photo.png   # ⚠️ ADD THIS FILE
├── README.md           # This file
└── .gitignore         # Git ignore file
```

## 🎨 Customization

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6C63FF;      /* Main brand color */
    --secondary-color: #FF6584;    /* Accent color */
    --accent-color: #4ECDC4;       /* Highlight color */
    /* ... more colors ... */
}
```

### Content

All content can be edited directly in `index.html`:

- **Hero Section**: Line 52-102
- **About Section**: Line 104-172
- **Services Section**: Line 174-310
- **Experience Section**: Line 312-390
- **Skills Section**: Line 392-488
- **Contact Section**: Line 490-570

### Contact Form

The contact form currently shows a success message without actually sending emails. To make it functional:

1. **Option 1 - Email Service (Recommended)**:
   - Use [Formspree](https://formspree.io/) - Free tier available
   - Use [EmailJS](https://www.emailjs.com/) - Free tier available
   - Replace the form submission code in `script.js` (line 387-430)

2. **Option 2 - Backend API**:
   - Create a backend endpoint to handle form submissions
   - Update the fetch URL in `script.js`

3. **Option 3 - Static Form**:
   - Use Netlify Forms (if hosting on Netlify)
   - Add `netlify` attribute to form tag

## 🌐 Deployment

### Option 1: GitHub Pages (Free)

1. Create a GitHub repository
2. Push your code
3. Go to Settings → Pages
4. Select main branch
5. Your site will be live at `https://yourusername.github.io/repo-name`

### Option 2: Netlify (Free)

1. Go to [Netlify](https://www.netlify.com/)
2. Drag and drop the project folder
3. Site goes live instantly
4. Get automatic HTTPS and CDN

### Option 3: Vercel (Free)

1. Go to [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Deploy with one click

### Option 4: Traditional Web Hosting

Upload all files to your web hosting via FTP:
- Upload all files to public_html or www folder
- Make sure `index.html` is in the root directory

## 📝 SEO Tips

1. **Update Meta Tags**: Edit meta tags in `index.html` with actual details
2. **Add Favicon**: Create and add a favicon.ico file
3. **Create Sitemap**: Generate and add sitemap.xml
4. **Google Analytics**: Add tracking code if needed
5. **Social Media Tags**: Update Open Graph and Twitter Card tags

## 🎯 Features Breakdown

### Animations Used:
- ✅ GSAP (GreenSock) - Advanced animations
- ✅ AOS (Animate On Scroll) - Scroll-triggered animations
- ✅ Particles.js - Interactive background
- ✅ Custom CSS animations - Floating, pulsing, typing effects
- ✅ Smooth scrolling - Native smooth scroll
- ✅ Counter animations - Number counting effect
- ✅ Typing effect - Dynamic text typing
- ✅ Parallax scrolling - Depth effect on scroll

### Sections:
1. **Hero** - Eye-catching introduction with typing effect
2. **About** - Professional summary and background
3. **Services** - 6 detailed service offerings
4. **Experience** - Work history timeline
5. **Education** - Academic achievements
6. **Skills** - Categorized skill sets
7. **Contact** - Contact information and form

## 🔧 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Mobile Responsive

The website is fully responsive and tested on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1440px+)

## 🐛 Troubleshooting

**Issue**: Animations not working
- **Solution**: Make sure you have internet connection for CDN libraries

**Issue**: Images not showing
- **Solution**: Check that `sonali-photo.png` is in the `assets` folder

**Issue**: Form not submitting
- **Solution**: This is expected; configure email service as per instructions above

## 📧 Contact Form Integration Examples

### Using Formspree:

1. Sign up at formspree.io
2. Get your form endpoint
3. Update the form in `index.html`:

```html
<form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Using EmailJS:

1. Sign up at emailjs.com
2. Create an email template
3. Replace the form submission code in `script.js`:

```javascript
emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
    .then(() => {
        // Success message
    });
```

## 🎨 Advanced Customization

### Add New Service:

Copy a service card in `index.html` and modify:
```html
<div class="service-card" data-aos="fade-up" data-aos-delay="700">
    <!-- Your new service content -->
</div>
```

### Change Fonts:

Edit the Google Fonts import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

### Add Social Media:

Add social links in the footer section of `index.html`.

## 📄 License

This portfolio website is created for Sonali. Feel free to modify and use it.

## 🙏 Credits

- **Design & Development**: Custom built
- **Animations**: GSAP, AOS, Particles.js
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Poppins, Playfair Display)

## 💡 Tips

1. Keep content updated regularly
2. Add testimonials from clients if available
3. Consider adding a blog section for thought leadership
4. Add portfolio/case studies section if applicable
5. Include certifications and awards
6. Add WhatsApp contact button for easier reach
7. Consider adding LinkedIn profile link

## 🚀 Performance

- Optimized images
- Minified CSS and JS (for production)
- Lazy loading for images
- Efficient animations
- CDN for libraries

---

Made with ❤️ for Sonali | Accounting Excellence
