# My Team Sync 🚀

A modern, fast React application built using **Vite** that showcases how to effectively use **Props** and **Functional Components** to manage and display data.

## 📋 Features
- **Reusable Components:** Uses a dedicated `TeamMember` component for clean, modular code.
- **Dynamic Data Rendering:** Maps through a `teamData` array to automatically generate cards.
- **Props Management:** Demonstrates data flow from a parent component (`App`) to child components (`TeamMember`).
- **Fast Build Tooling:** Built with [Vite](vite.dev) for an optimized 2025 development experience.

## 🛠️ Technology Stack
- **React 19** (Frontend Library)
- **Vite** (Build Tool)
- **JavaScript/JSX**
- **CSS3** (Internal & Object-based styling)

## 💻 Code Structure
The project follows a standard React architecture:

- **App.jsx**: The parent component containing the team data and the `.map()` logic.
- **TeamMember.jsx**: The child component that receives data via `props` and renders the UI.

### Key Logic Example:
```javascript
// Data is passed as props to the child component
<TeamMember 
  key={member.id}
  name={member.name}
  role={member.role}
/>
