# React Props & Components Demo

A comprehensive React project demonstrating **Props** usage and component reusability through a contact card application. This project showcases how to pass data between components and create dynamic, reusable UI elements.

## 🚀 Features

- **Props Implementation**: Demonstrates passing data from parent to child components
- **Reusable Components**: Single component rendered multiple times with different data
- **Dynamic Content**: Contact cards with personalized information  
- **Modern Card Design**: Clean, professional contact card layout
- **Responsive Grid**: Flexible layout that adapts to screen size
- **Icon Integration**: Visual icons for phone and email information

## 📁 Project Structure

```
src/
├── components.jsx    # Reusable Contact component that accepts props
├── App.jsx          # Parent component that passes props to children
├── main.jsx         # Application entry point
└── index.css        # Styling for contact cards and layout
public/
├── cat.png          # Profile images for contacts
├── cat2.png
├── cat3.png
├── cat4.png
├── phone.png        # Phone icon
└── mail.png         # Email icon
```

## 🎯 Learning Objectives

This project teaches:
- **React Props**: How to pass data from parent to child components
- **Component Reusability**: Creating components that work with different data
- **Props Destructuring**: Accessing props data efficiently
- **Dynamic Rendering**: Using props to generate dynamic content
- **Component Communication**: Parent-child data flow patterns

## 🛠️ Technologies Used

- **React 19.1.1** - UI library for building user interfaces
- **Vite 7.1.8** - Fast build tool and development server
- **CSS3** - Modern styling with flexbox and grid
- **ES6+ JavaScript** - Modern JavaScript features

## 💻 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Components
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
   - View the contact cards with props-driven content

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Check code quality with ESLint

## 📚 Props Implementation Examples

### Parent Component (App.jsx)
```jsx
export default function App() {
  return (
    <div className="contacts">
      <Components 
        img="/cat.png"
        name="Mr. Taneja"
        contact="9876543210"
        email="mr.taneja@catnap.meow"
      />
      <Components 
        img="/cat2.png"
        name="Mr. Yadav"
        contact="9999999999"
        email="mr.yadav@catnap.meow"
      />
      {/* More components with different props */}
    </div>
  )
}
```

### Child Component (components.jsx)
```jsx
export default function Components(props) {
    return (
        <article className="contact-card">
            <img 
                src={props.img}
                alt={`Photo of ${props.name}`}
            />
            <h3>{props.name}</h3>
            <div className="info-group">
                <img src="/phone.png" alt="phone icon" />
                <p>{props.contact}</p>
            </div>
            <div className="info-group">
                <img src="/mail.png" alt="mail icon" />
                <p>{props.email}</p>
            </div>
        </article>
    )
}
```

## 🎨 Styling Features

- **Card-based Layout**: Professional contact card design
- **Flexbox Grid**: Responsive layout with `flex-wrap` and `gap`
- **Box Shadow**: Subtle shadows for depth and elevation
- **Border Radius**: Rounded corners for modern appearance
- **Icon Integration**: Visual indicators for contact methods
- **Responsive Design**: Adapts to different screen sizes

## 📝 Key Concepts Demonstrated

### 1. **Props Passing**
- How to pass data from parent to child components
- Using props to customize component content

### 2. **Component Reusability** 
- Single component definition used multiple times
- Different data creates unique instances

### 3. **Dynamic Content**
- Props values determine what gets rendered
- Template literals for dynamic alt text

### 4. **Component Organization**
- Separation of concerns between components
- Clean, maintainable code structure

## 🔄 Data Flow Pattern

```
App Component (Parent)
    ↓ (passes props)
Components Component (Child)
    ↓ (renders with props data)
Contact Card UI
```

## 🚀 Next Steps

After mastering props, explore:
- **State Management** - useState Hook
- **Event Handling** - onClick, onChange events  
- **Conditional Rendering** - Showing/hiding content
- **Lists and Keys** - Rendering arrays of data
- **Forms** - Controlled components and form handling

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📝 License

This project is part of a React learning series by Taneja's Development.

---

**Perfect for:** React beginners learning props, developers understanding component communication, students exploring reusable components
