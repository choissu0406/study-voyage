# 🚀 Study Voyage

A space-travel Pomodoro timer for students.
Pick a planet, fill in your boarding pass, and focus while your rocket flies.
When you arrive, you get a passport stamp and a short rest.

**Live site:** https://study-voyage.vercel.app

## Project Overview
Many students sit at their desk for hours but lose focus and do not know how much they really studied.
Study Voyage turns each focus session into a short "flight", so starting is easy and progress is easy to see.

- **Target users:** university students who study alone (exam season, assignments)
- **Course:** Data Literacy Foundations, Assignment 4 (2026 Fall)

## Main Features
| Feature | Description |
|---|---|
| Choose a planet | Moon = 25 min, Mars = 45 min, Saturn = 60 min |
| Boarding pass | Write your name and your mission (what you will study) |
| Flight timer | The rocket moves from Earth to the planet as time passes. Shows km left. Pause / skip / abort. |
| Auto rest | After arriving, a rest starts at the space station (5 min after Moon or Mars, 10 min after Saturn). A random rest tip is shown. Beep sound. |
| Space key | Press Space to pause or resume during a flight |
| Passport (stats) | Today's flight minutes, missions, daily goal gauge, one stamp per mission, time by mission |
| Saving | Browser `localStorage`. No server or account needed. |

## Pages
1. **Launch** – choose planet → boarding pass
2. **Flight** – timer screen with the moving rocket
3. **Passport** – today's study record
4. **Manual** – how to use

## Tech Stack
HTML, CSS, JavaScript (no framework). Google Fonts (DM Sans, Caveat). Deployed on Vercel.
All drawings (planets, rocket, stars) are made with SVG and CSS. No image files.

## File Structure
```
study-voyage/
├── index.html   # page structure + SVG drawings
├── style.css    # night sky, paper card, boarding pass, flight screen, mobile
├── script.js    # pages, timer, rocket movement, localStorage, passport
└── README.md
```

## How to Run Locally
1. Clone this repository:
   ```
   git clone https://github.com/choissu0406/study-voyage.git
   ```
2. Open `index.html` in a web browser (Chrome, Edge, Safari).

No installation is needed.

## Deployment
Deployed with Vercel (static site, no build step): https://study-voyage.vercel.app
