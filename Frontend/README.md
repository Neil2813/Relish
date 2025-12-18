# Relish Frontend - The User Interface

This folder contains the **Frontend** code for the Relish website. This is the part that users interact with on their phones or laptops.

## 🎨 Tech Stack (The Tools We Used)
We used modern, industry-standard tools to build this:
*   **Vite**: A super-fast tool to run the website.
*   **React**: The core library for building the pages (Home, Menu, Lodge, etc.).
*   **TypeScript**: Adds safety coverage to our code, preventing common errors.
*   **Tailwind CSS**: Used for styling—making things look good with colors, spacing, and layouts.
*   **Shadcn/UI**: A collection of beautiful, pre-made components (like Tabs, Cards, Inputs).
*   **Framer Motion**: The magic behind the smooth animations (fading in, sliding up).

## 📱 Features You Can See
1.  **Dynamic Menu Page**:
    *   Tabs for Veg/Non-Veg.
    *   Search bar to find dishes instantly.
    *   Highlights for "Chef's Special" and "Spicy" items.
    *   **New**: PDF Download button.
2.  **Lodge & Contact Forms**:
    *   Forms that take user input (Name, Phone, Dates).
    *   **Smart Integration**: These forms send data directly to a Google Sheet (via Google Apps Script), so the owner can view enquiries like an Excel sheet!
3.  **Tourist Attractions**:
    *   Lists local spots.
    *   **Get Directions**: A smart link that opens Google Maps with the destination pre-filled.

## 🛠️ How to Run This (For Developers)
1.  Open this folder in a terminal.
2.  Run `npm install` (downloads the tools).
3.  Run `npm run dev` (starts the website).
4.  Open the link shown (usually `http://localhost:5173`) in your browser.

## 📝 Configuration
*   **Menu Data**: Found in `relish_menu.json`. Edit this file to change prices or dish names.
*   **Tourist Data**: Found in `tourist_attraction.json`.
*   **Google Script URL**: Found in `src/pages/Contact.tsx` and `src/pages/Lodge.tsx`. This needs to be replaced with your actual Google Script deployment URL.
