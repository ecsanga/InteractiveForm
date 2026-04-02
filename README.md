# Interactive Registration Form

A fully client-side interactive registration form built with HTML, CSS, and vanilla JavaScript. I designed and implemented this project as part of the CodeVeda Level 1 tasks to demonstrate real-time form validation, dynamic error handling, and modern UX practices without any external libraries or frameworks.

**Author:** Erick Sanga

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [File Structure](#file-structure)
- [Form Fields](#form-fields)
- [Validation Rules](#validation-rules)
- [How It Works](#how-it-works)
- [UX Interactions](#ux-interactions)
- [Styling](#styling)
- [How to Run](#how-to-run)
- [Screenshots](#screenshots)

---

## Overview

I created this interactive form to validate user input entirely on the client side using JavaScript. The form collects a user's full name, email address, phone number, and password. It validates every field in real time and on submission, displaying clear error messages without ever reloading the page. Upon successful submission, a confirmation overlay appears.

The entire project is built with pure HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies.

---

## Features

- **Real-time field validation** — Errors update as the user types and clears them
- **On-blur validation** — Fields validate immediately when the user moves focus away
- **Dynamic error messages** — Contextual messages appear below each invalid field
- **Password strength meter** — Visual bar and text indicator (Weak / Fair / Good / Strong)
- **Password requirements checklist** — Live checkmarks for each password rule
- **Password visibility toggle** — Eye icon to show/hide the password
- **Visual field states** — Green borders for valid fields, red borders with light red background for invalid fields
- **Input focus effects** — Icon color changes and focus ring on active fields
- **Form submission loading state** — Spinner animation on the submit button
- **Success confirmation overlay** — Animated checkmark with success message after valid submission
- **Reset and re-register** — "Register Another" button clears the form and returns to the initial state
- **Fully responsive** — Works on desktop, tablet, and mobile screens

---

## File Structure

```
InteractiveForm/
├── index.html    # Form markup and structure
├── styles.css    # All styling, animations, and responsive rules
└── script.js     # Validation logic, event handlers, and form behavior
```

I kept the project at three files with zero dependencies so it is easy to open, understand, and modify.

---

## Form Fields

| Field    | Type     | Placeholder                    | Autocomplete  |
|----------|----------|--------------------------------|---------------|
| Name     | `text`   | "Enter your full name"         | `name`        |
| Email    | `email`  | "Enter your email"             | `email`       |
| Phone    | `tel`    | "Enter your phone number"      | `tel`         |
| Password | `password` | "Create a strong password"   | `new-password`|

Each field has a left-aligned SVG icon and a dedicated error message container below it.

---

## Validation Rules

### Full Name
- Required (cannot be empty)
- Minimum 2 characters
- Only letters, spaces, hyphens, and apostrophes allowed

### Email Address
- Required
- Must match a valid email format (`user@domain.tld`)

### Phone Number
- Required
- Must contain between 10 and 15 digits (non-digit characters are stripped before counting)

### Password
- Required
- Minimum 8 characters
- At least one uppercase letter (`A-Z`)
- At least one lowercase letter (`a-z`)
- At least one digit (`0-9`)
- At least one special character (`!@#$%^&*` etc.)

Password strength is scored on a 5-point scale and mapped to four levels:
| Score | Level  | Bar Color |
|-------|--------|-----------|
| 0–1   | Weak   | Red       |
| 2     | Fair   | Orange    |
| 3     | Good   | Blue      |
| 4–5   | Strong | Green     |

---

## How It Works

### Initialization
When the page loads, `script.js` runs inside an IIFE (Immediately Invoked Function Expression) to avoid polluting the global scope. It grabs references to every form element and stores them in a `fields` object.

### Focus Event
When a user clicks or tabs into a field:
- Any existing error state (red border, error message) is cleared
- The input icon transitions to the primary color

### Input Event
As the user types:
- If the field was previously marked invalid, the validation runs again and updates the state in real time
- For the password field, the strength meter and requirements checklist update on every keystroke

### Blur Event
When a user leaves a field:
- The field's value is validated
- If the field has content and is invalid, the error message and red styling appear
- If valid, the field turns green

### Submit Event
When the user clicks "Create Account":
1. All four fields are validated simultaneously
2. If any field fails, its error is shown and focus moves to the first invalid field
3. If all fields pass, the submit button shows a loading spinner (1.5 second simulated delay)
4. After the delay, a success overlay with an animated checkmark slides in

### Reset
Clicking "Register Another" on the success overlay:
- Resets the form
- Removes all valid/invalid classes and error messages
- Hides the password strength meter
- Resets the password visibility toggle
- Hides the success overlay

---

## UX Interactions

I implemented several interaction patterns to improve the user experience:

1. **Focus/blur pattern** — Errors only appear after the user has interacted with a field (blur), not while they are still typing. This avoids showing premature errors.

2. **Progressive disclosure** — The password requirements list and strength meter only appear once the user starts typing in the password field.

3. **Visual feedback** — Three distinct visual states for each field:
   - Default: gray border
   - Valid: green border
   - Invalid: red border with a light red background

4. **First-error focus** — On failed submission, the cursor jumps to the first invalid field so the user can fix it immediately.

5. **Toggle visibility** — The password field has a show/hide toggle (eye icon) so users can verify what they typed.

---

## Styling

I used CSS custom properties (variables) for all colors, shadows, and radii so the theme can be changed from a single location. Key design decisions:

- **Card layout** — Centered card with rounded corners and a soft shadow on a light gray background
- **Icon inputs** — SVG icons positioned inside each input field on the left
- **Animated transitions** — Error messages fade and slide in; the strength bar animates width and color; the success icon scales in with a bounce
- **Responsive** — The password requirements switch from a two-column grid to a single column on narrow screens, and padding/font sizes adjust for mobile

---

## How to Run

1. Download or clone the project folder
2. Open `index.html` in any modern web browser
3. No server, no build step, no installs needed

That is it. The form runs entirely in the browser.

---

## Project Info

| Detail         | Value                           |
|----------------|---------------------------------|
| **Project**    | Interactive Form — CodeVeda Level 1, Task 2 |
| **Author**     | Erick Sanga                     |
| **Tech Stack** | HTML5, CSS3, Vanilla JavaScript |
| **Dependencies** | None                          |
| **Browser Support** | All modern browsers (Chrome, Firefox, Safari, Edge) |
