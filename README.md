# React

## Overview
React is a popular JavaScript library for building user interfaces, particularly web applications. Created by Facebook (now Meta), React has revolutionized how developers think about building interactive UIs.

## Key Principles

### 1. Declarative Programming
React is a declarative language meaning we can write our code to simply describe what needs to be done and allow the language to handle the details on how it needs to be done. Instead of manipulating the DOM directly, you describe what the UI should look like for any given state.

### 2. Component-Based Architecture
React is composable meaning that we can put small pieces together to make something larger or greater than the individual pieces themselves. Everything in React is a component - reusable, self-contained pieces of code that return JSX (JavaScript XML).

### 3. Virtual DOM
React uses a virtual representation of the DOM in memory, which allows it to efficiently update only the parts of the actual DOM that have changed, resulting in better performance.

### 4. Unidirectional Data Flow
Data flows in one direction - from parent components to child components through props, making the application predictable and easier to debug.

## Core Concepts

- **JSX**: A syntax extension that allows you to write HTML-like code in JavaScript
- **Components**: Reusable UI building blocks (function or class-based)
- **Props**: Data passed from parent to child components
- **State**: Internal component data that can change over time
- **Hooks**: Functions that let you use state and lifecycle features in functional components

## Why React?
- **Popularity**: Large community and ecosystem
- **Performance**: Efficient virtual DOM updates
- **Flexibility**: Can be used for web, mobile (React Native), and desktop apps
- **Developer Experience**: Great tooling and debugging capabilities
- **Job Market**: High demand for React developers

## React Components
It is a function that returns react elements. React element is the react version of an html element.

## Fragment
Fragments provide a way to group multiple elements returned by a component without adding an extra node to the DOM. It can be used by just using empty angulary brackets ("< > </>").