# Building-an-Application-Safety-Net-with-Error-Boundaries-in-React

## Author

Victoria Salomon

## Overview

This project demonstrates how to use **Error Boundaries** in React to prevent an entire application from crashing when a component throws an error.

In a normal React application, an uncaught rendering error can cause the entire component tree to fail and display a blank screen. An Error Boundary acts as a safety net by catching errors in a specific section of the application and displaying a friendly fallback user interface instead.

This project simulates a social media dashboard containing a weather widget. When the weather widget crashes, the Error Boundary catches the error and displays a fallback message while the rest of the application continues functioning normally.

---

## Learning Objectives

* Understand the purpose of Error Boundaries in React.
* Learn why Error Boundaries are implemented using Class Components.
* Use `getDerivedStateFromError()` to detect rendering errors.
* Use `componentDidCatch()` to log error information.
* Display a fallback UI when a component crashes.
* Improve application reliability and user experience.

---

## Technologies Used

* React
* Vite
* JavaScript (ES6)
* CSS

---

## Project Structure

```text
src/
│
├── components/
│   ├── ErrorBoundary.jsx
│   ├── GoodComponent.jsx
│   └── BuggyComponent.jsx
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## Component Descriptions

### ErrorBoundary.jsx

A Class Component that catches rendering errors occurring in its child components.

Features:

* Uses `getDerivedStateFromError()` to update component state when an error occurs.
* Uses `componentDidCatch()` to log error information to the browser console.
* Displays a fallback UI instead of allowing the application to crash.

### GoodComponent.jsx

Represents a normal dashboard component that continues functioning even when another component fails.

Displays:

```text
Dashboard Status
Everything is working correctly.
```

### BuggyComponent.jsx

Simulates a weather widget.

When the `crash` prop is set to `true`, the component intentionally throws a JavaScript error:

```javascript
throw new Error("Weather widget crashed!");
```

This allows testing of the Error Boundary functionality.

### App.jsx

The main application component.

Responsibilities:

* Displays the dashboard.
* Displays the weather widget.
* Provides a button that intentionally triggers a crash.
* Wraps the weather widget inside the Error Boundary.

---

## How the Application Works

### Normal Operation

When the application first loads:

* Dashboard Status is displayed.
* Weather Widget is displayed.
* No errors occur.

### Error Scenario

When the user clicks the **Crash Weather Widget** button:

1. The weather widget throws an error.
2. The Error Boundary catches the error.
3. The fallback UI is displayed.
4. The dashboard remains visible and functional.
5. Error information is logged to the browser console.

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/Paulinas123/error-boundary-lab.git
```

### Navigate to the Project Folder

```bash
cd error-boundary-lab
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

### Open in Browser

Open the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

---

## Test Cases

### Normal Test Cases

#### Test Case 1

Load the application.

Expected Result:

* Dashboard displays correctly.
* Weather widget displays correctly.

#### Test Case 2

Verify dashboard functionality.

Expected Result:

* Dashboard remains visible.

#### Test Case 3

Verify weather widget loads.

Expected Result:

* Weather information displays successfully.

### Edge Test Cases

#### Test Case 4

Click the Crash Weather Widget button.

Expected Result:

* Weather widget crashes.
* Error Boundary displays fallback UI.

#### Test Case 5

Verify application stability after crash.

Expected Result:

* Dashboard remains visible.
* Entire application does not crash.

#### Test Case 6

Open browser console after crash.

Expected Result:

* Error details are logged through `componentDidCatch()`.

---

## Expected Outcome

The project demonstrates that Error Boundaries improve application reliability by isolating component failures and preventing complete application crashes.

Instead of displaying a blank screen, users receive a clear message indicating that part of the application is temporarily unavailable while the rest of the interface continues functioning normally.

North Seattle College
