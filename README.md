# WanderWays Travel UI Kit

A reusable, modern UI kit for the WanderWays travel product. This kit provides a unified design language using CSS design tokens to ensure consistency across future pages.

## Features
- **Design Tokens:** Centralised color, spacing, typography, and shadow variables in `tokens.css`.
- **Tour Card Component:** A fully responsive, reusable tour card with hover states.
- **Filterable Gallery:** A dynamic tour gallery using CSS Grid that filters instantly by destination and price via JavaScript.
- **Booking Form:** A fully accessible form with live JavaScript validation for name, email, date, and guests.
- **Responsive Demo Page:** A layout displaying the gallery and form that adapts to mobile and desktop.

## How to run locally
1. Clone this repository to your local machine.
2. Open the project folder in VS Code.
3. Locate the `index.html` file.
4. Open it in any web browser (or use the "Live Server" extension in VS Code) to view the demo page.

## Project Structure
- `index.html` - The main demo page rendering the gallery and booking form.
- `components/` - Reusable HTML snippets for the tour card, gallery, and form.
- `js/` - JavaScript files handling data (`tours.js`), filtering (`filters.js`), and validation (`validation.js`).
- `css/tokens.css` - The design tokens.
- `css/` - Component-specific stylesheets (cards, gallery, form).