# Arjun's Kitchen 🌿🍛

Official website for **Arjun's Kitchen**, an authentic Kerala culinary residency in Manchester, UK, founded and led by **Chef Arjun**, **Chef Anand**, and **Chef Shafeek**.

## ✨ Features

- **Interactive Scroll-Driven Hero:** Features an uncropped, tilted (`-30deg`) Kerala Sadhya banana leaf that smoothly glides down, zooms out, and docks into the *Traditional Kerala Sadhya* menu card as visitors scroll.
- **Filterable Menu ("Our Specials"):** Displays GBP (£) pricing and uncropped dish photography across categories (*All Dishes*, *Sadhya & Mains*, *Parotta & Starters*, and *Biryani & Curries*).
- **Chef Team Spotlight:** Highlights Head Chef Arjun and co-founders Chef Anand and Shafeek Bro during the restaurant's UK pop-up residency ahead of its permanent flagship launch.
- **Smart Table Reservation System:**
  - Enforces advance bookings (at least 1 day prior).
  - Restricts reservations to operating hours (**03:00 PM – 10:00 PM**).
  - Validates UK/international phone numbers (digits and optional `+` only).
  - Includes a dedicated field for dietary restrictions and special remarks.
  - Delivers reservations directly to the kitchen inbox via **Web3Forms** without exposing email addresses in the source code.
- **Fully Responsive:** Adapts seamlessly across desktop, tablet, and mobile screens.

## 📁 Project Structure

```text
├── index.html          # Main semantic HTML5 structure and reservation form
├── style.css           # Custom styling, responsive grid layouts, and z-index layering
├── script.js           # Scroll-linked banana leaf animation, menu filtering, and Web3Forms validation
├── sadhya0.png         # Hero & signature Kerala Sadhya banana leaf image
├── porottaBeef.png     # Malabar Parotta & Beef Roast photo
├── pazhamPori.png      # Pazham Pori photo
├── butterChicken0.png  # Chef Arjun's Butter Chicken photo
├── Biriyani0.png       # Thalassery Chicken Dum Biryani photo
└── fishMolly.png       # Alleppey Fish Moilee photo
```

## 🛠️ Built With

- **HTML5** & **CSS3** (Custom properties, CSS Grid, Flexbox, hardware-accelerated `translate3d` transforms)
- **Vanilla JavaScript (ES6+)** (DOM manipulation, `requestAnimationFrame` / scroll interpolation, Fetch API)
- **Google Fonts** (*Playfair Display* & *Plus Jakarta Sans*)
- **Web3Forms API** (Serverless email notifications)
- **Netlify** (Continuous deployment from GitHub)

## 🚀 Updating the Website

1. Edit `index.html`, `style.css`, or `script.js` to update menu prices, opening hours, or residency location details.
2. Commit the changes to the `main` branch.
3. Netlify automatically rebuilds and publishes the live site within seconds.

---

