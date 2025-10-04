# React Basics - Static Page Creation

A beginner-friendly React project demonstrating fundamental concepts including JSX, components, and static page layout. This project creates a "ReactFacts" page showcasing basic React knowledge.

## 🚀 Features

- **Component-based Architecture**: Organized code using Header, MainContent, and Footer components
- **Modern CSS Styling**: Dark theme with custom styling and flexbox layout  
- **Background Graphics**: Subtle React logo background effect
- **Responsive Design**: Mobile-friendly layout with proper viewport handling
- **Static Content**: Perfect introduction to React without complex state management

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx      # Navigation header with React logo
│   ├── MainContent.jsx # Main content area with React facts
│   └── Footer.jsx      # Copyright footer
├── App.jsx            # Main app component
├── main.jsx          # Application entry point
└── index.css         # Global styles and layout
```

## 🎯 Learning Objectives

This project teaches:
- **JSX Syntax**: Writing HTML-like syntax in JavaScript
- **Component Creation**: Building reusable functional components
- **Component Import/Export**: Organizing code across multiple files
- **CSS-in-React**: Styling React components effectively
- **Project Structure**: Best practices for organizing React applications

## 🛠️ Technologies Used

- **React 19.1.1** - UI library for building user interfaces
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with flexbox and custom properties
- **ES6+ JavaScript** - Modern JavaScript features

## 💻 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ReactBasics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173/`
   - The React Facts page should load automatically

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Check code quality with ESLint

## 🎨 Styling Features

- **Dark Theme**: Modern dark color scheme (#27292c background)
- **React Logo Background**: Subtle half-visible logo effect
- **Sticky Footer**: Footer always positioned at page bottom
- **Responsive Layout**: Adapts to different screen sizes
- **Custom Typography**: Clean, readable font styling

## 📚 What You'll Learn

### Component Structure
```jsx
// Example component from this project
export default function Header() {
  return (
    <header>
      <nav>
        <img src="/react.svg" alt="React logo" />
        <span>ReactFacts</span>
      </nav>
    </header>
  )
}
```

### Key Concepts Demonstrated
1. **Functional Components** - Modern React component pattern
2. **JSX** - JavaScript XML for describing UI
3. **Component Composition** - Building apps from smaller pieces
4. **Static Assets** - Using images and icons in React
5. **CSS Integration** - Styling React applications

## 🚀 Next Steps

After mastering this project, consider exploring:
- React Props (see the Components folder example)
- React State and Hooks
- Event handling in React
- API integration
- Routing with React Router

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📝 License

This project is part of a React learning series by Taneja's Development.

---

**Perfect for:** React beginners, students learning JSX, developers new to component-based architecture+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
