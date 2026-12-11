# WanderWays Travel UI Kit

A modern, responsive and reusable UI component library for a travel website. WanderWays provides a consistent design system and reusable components built with HTML, CSS and JavaScript.

## Features

- **Design Tokens:** Centralized colors, spacing, typography, shadows and border-radius variables.
- **Tour Card:** Reusable travel card displaying destination, image, category and price with hover effects.
- **Filterable Tour Gallery:** Responsive CSS Grid gallery with instant destination and price filtering.
- **Booking Form:** Form with live JavaScript validation and user feedback.
- **Documentation Page:** Dedicated component documentation with live examples and usage notes.
- **Responsive Navigation:** Desktop sidebar and mobile hamburger navigation with active section highlighting.
- **Responsive Design:** Layout adapts to desktop, tablet and mobile screens.

## Project Structure

```text
wanderways-ui-kit/
│
├── index.html
├── docs.html
├── README.md
├── TEST-CHECKLIST.md
│
├── components/
│   ├── booking-form.html
│   ├── tour-card.html
│   └── tour-gallery.html
│
├── css/
│   ├── tokens.css
│   ├── tour-card.css
│   ├── tour-gallery.css
│   ├── booking-form.css
│   └── docs.css
│
├── js/
│   ├── tours.js
│   ├── filters.js
│   ├── validation.js
│   └── docs.js
│
└── images/
```

## How to Run Locally

1. Clone this repository to your computer.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` to view the main travel website.
4. Open `docs.html` to explore the component documentation.
5. Use the VS Code Live Server extension for the best local development experience.

No additional build tools or frameworks are required.

## Documentation

The documentation page (`docs.html`) includes:

- Design token previews and typography examples.
- A live tour card example.
- An interactive tour gallery with destination and price filters.
- A booking form with live validation.
- Usage notes for each component.
- Sidebar navigation with active section tracking and a responsive mobile menu.

## Testing Checklist

The following checks were performed in the browser.

### 1. Tour Gallery Filters

- [x] All destinations and prices display all six tours.
- [x] Destination filtering works correctly.
- [x] Price range filtering works correctly.
- [x] Combined filters return matching results.
- [x] Empty results display a helpful message.
- [x] Results count updates correctly.

### 2. Booking Form Validation

- [x] Empty form displays validation errors.
- [x] Invalid and short names are rejected.
- [x] Invalid email addresses are rejected.
- [x] Missing destinations are rejected.
- [x] Past travel dates are rejected.
- [x] Invalid guest counts are rejected.
- [x] Valid submission displays a success message.
- [x] Form resets after successful submission.

### 3. Keyboard Accessibility

- [x] Sidebar links are accessible using Tab.
- [x] Enter activates navigation links.
- [x] Gallery dropdowns are keyboard-operable.
- [x] Booking form fields are accessible using Tab.
- [x] Focus indicators are visible.
- [x] Form can be submitted using the keyboard.

### 4. Responsive Testing

- [x] Desktop layout tested.
- [x] Tablet layout tested.
- [x] Mobile layout tested.
- [x] No horizontal overflow or overlapping content.
- [x] Mobile navigation menu opens and closes correctly.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- CSS Grid
- Google Fonts
- Visual Studio Code
- Git and GitHub


## Live Demo
**Main Website:** https://Aliza551.github.io/wanderways-ui-kit/
**Component Documentation:** https://Aliza551.github.io/wanderways-ui-kit/docs.html

## Author

WanderWays Travel UI Kit — developed as part of the Ezitech internship tasks.
