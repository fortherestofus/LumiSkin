# LumiSkin - Organic Beauty Landing Page

![LumiSkin Aesthetic](https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1600&auto=format&fit=crop)

LumiSkin is a conceptual, ultra-premium landing page built for an organic, luxury soap and cosmetics brand. The project focuses heavily on modern web design aesthetics, featuring "scrollytelling," cinematic glassmorphism, fluid typography, and bespoke photorealistic imagery.

### 🔗 Live Production Site

[**Experience LumiSkin on Netlify**](http://deft-pasca-8eec5e.netlify.app)

---

## 🛠 Features & Architecture

### 1. The Technology Stack

- **Framework**: React 19 + Vite (Fast, optimized build tooling)
- **Styling**: Tailwind CSS v3 (Utility-first, highly customized configuration)
- **Animations**: GSAP (GreenSock Animation Platform) + ScrollTrigger

### 2. Design System & Aesthetics

- **Color Palette**: A curated selection of organic pastels (`pastel-ivory`, `pastel-obsidian`, `pastel-aloe`, `pastel-peach`, `pastel-lavender`, `pastel-sage`) that evoke a sense of calm and luxury.
- **Glassmorphism**: Custom CSS `.glass-card` and `.glass-island` components (using layered `backdrop-blur` and low-opacity white/black backgrounds) to create a premium, frosted-glass interface over high-end imagery.
- **Typography**:
  - _Display_: Playfair Display (Elegant, classic serif for major headings)
  - _Primary_: Plus Jakarta Sans (Clean, modern geometric sans)
  - _Mono_: IBM Plex Mono (Technical framing and step numbers)

### 3. Core Interactions (The "Scrollytelling" Hero)

The Hero section ditches standard carousels for an immersive, scroll-driven video experience:

- Sequential crossfading of three distinct aesthetic videos.
- Precise timing logic: Products (like _Aurora Petal_ and _Jade Mist_) dynamically slide into view exactly at the 4-second mark of their respective videos, syncing flawlessly with the visual narrative.

### 4. Custom AI-Generated Imagery

To match the ultra-premium aesthetic without relying purely on stock photos, bespoke photorealistic images were generated using Google's Nano Banana models:

- **Protocol Section**: Custom images for Botanical Research, Sculptural Molding, and Eco-Luxe Delivery.
- **Artifacts Section**: Macro-photography generation for Eco-Conscious Molds and 24h Hydration.
- **Hero Products**: Luxury artisan soap renderings acting as the actual interactive products in the Hero space.

---

## 🚀 Running the Project Locally

If you'd like to run this landing page on your local machine:

1. **Clone the repository:**

   ```bash
   git clone https://github.com/fortherestofus/LumiSkin.git
   cd LumiSkin
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the Vite development server:**

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173/` (or the port provided in your terminal).

---

## 📦 Build for Production

To create a production-ready bundle (which automatically outputs static assets into the `dist` folder):

```bash
npm run build
```

_Designed and engineered with a focus on high-fidelity visual storytelling._
