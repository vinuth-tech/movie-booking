# CineBook — Movie Ticket Booking Demo

A responsive front-end movie ticket booking website built with **HTML, CSS and vanilla JavaScript**.

## Features
- Responsive layout for desktop, tablet and mobile
- Movie cards with genre filters and live search
- Select a date, showtime and cinema seats
- Automatic ticket price calculation
- Demo ticket confirmation with a generated booking ID
- Saves the last 10 sample bookings in browser localStorage
- No backend, real reservation or payment gateway

## Run locally
1. Download or clone this repository.
2. Open the `1-project` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.

## Publish to your existing GitHub repository
Open the VS Code terminal inside this project folder and run:

```bash
git init
git add .
git commit -m "Create CineBook movie booking demo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/1-project.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

If this folder is already connected to your GitHub repository, do not run `git remote add origin` again. Just run:

```bash
git add .
git commit -m "Update CineBook movie booking demo"
git push
```

## Important
This is a portfolio/learning demo. Seat availability, cinema details, ratings and ticket confirmation are sample data. It does not contact cinemas, reserve actual seats or process payments.

## Technologies
- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript (DOM, events, localStorage)
