# JS Mini Apps

A small front-end project with one hub page and four separate JavaScript mini apps.

## Project Structure

- `index.html` - main hub page that links to every app
- `styles/shared.css` - shared light theme, buttons, cards, and layout tokens
- `styles/hub.css` - styling for the main landing page
- `counter/` - counter app
- `todo/` - to-do list app with local storage
- `quiz/` - quick multiple-choice quiz
- `calculator/` - calculator with digit pads and history

Each app folder contains its own:

- `index.html`
- `style.css`
- `script.js`

## Features

### Hub Page
- Clean landing page with cards for each app
- Light neutral color scheme with a single blue accent
- Simple, easy-to-navigate layout

### Counter
- Increase, decrease, and reset the number
- Step-size controls
- Recent action history

### To-Do List
- Add and remove tasks
- Mark tasks as completed
- Filter by all, active, and completed
- Saves tasks in `localStorage`

### Quiz
- Multiple-choice questions
- Progress and score display
- Restart button

### Calculator
- Proper on-screen digit pads for number entry
- Add, subtract, multiply, and divide
- Calculation history
- Clear and enter-to-calculate support

## How To Run

1. Open the `JS_MINI_APPS` folder in VS Code.
2. Open `index.html` in your browser.
3. Click any card to open an app.

You can also open each app directly by opening its own `index.html` file.

## Notes

- This project uses plain HTML, CSS, and JavaScript only.
- There are no build steps or external dependencies.
- The UI is designed with a soft light theme and avoids heavy mixed colors.
