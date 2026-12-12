# Study Voyage

Study Voyage is a Pomodoro study timer with a space travel theme. You pick a planet, write your task on a boarding pass, and study while a rocket flies there. When it lands, you get a passport stamp and a short break.

Live site: https://study-voyage.vercel.app

## Project overview

Students often sit at a desk for hours, lose focus, and can't tell how much they actually studied. Study Voyage splits study time into short "flights" and keeps a record of each one for the day.

- Target users: university students who study alone, for example during exam season
- Course: Data Literacy Foundations, Assignment 4 (2026 Fall)

## Main features

| Feature | Description |
|---|---|
| Planet choice | Moon 25 min, Mars 45 min, Saturn 60 min |
| Boarding pass | Your name and your task (what you will study) |
| Flight timer | The rocket moves from Earth to the planet as time passes and shows the km left. Pause, skip, and abort buttons. |
| Break | Starts on its own after a flight: 5 min after Moon or Mars, 10 min after Saturn. Shows a random rest tip and plays a beep. |
| Space key | Pauses or resumes the timer during a flight |
| Passport | Today's minutes, number of missions, daily goal bar, one stamp per mission, minutes per task |
| Saving | Data stays in the browser's `localStorage`. No server or account. |

## Pages

1. Launch: choose a planet, then fill in the boarding pass
2. Flight: timer screen with the moving rocket
3. Passport: today's study record
4. Manual: how to use the site

## Tech stack

Plain HTML, CSS, and JavaScript with no framework. The fonts are DM Sans and Caveat from Google Fonts. The planets, rocket, and stars are drawn with SVG and CSS, so there are no image files. The site is deployed on Vercel.

## Files

```
study-voyage/
├── index.html   # page structure and SVG drawings
├── style.css    # night sky, paper card, boarding pass, flight screen, mobile layout
├── script.js    # pages, timer, rocket movement, localStorage, passport
└── README.md
```

## Run locally

1. Clone the repository:
   ```
   git clone https://github.com/choissu0406/study-voyage.git
   ```
2. Open `index.html` in a browser. Nothing needs to be installed.

## Deployment

Vercel, as a static site with no build step: https://study-voyage.vercel.app
