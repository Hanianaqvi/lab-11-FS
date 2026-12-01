
# Lab 11 - Developer Profiles

## Project Name
Developer Profiles

## Description
This is a React application that displays developer profiles.
It uses JSX, components, props, CSS Modules and responsive CSS Grid.

## How to Run

1. Install dependencies:
   npm install

2. Start development server:
   npm run dev

3. Build project:
   npm run build

4. Preview production build:
   npm run preview

## Component Tree

App
├── Header
├── ProfileList
│   └── ProfileCard
│       └── SkillList
└── Footer

## Reflection

### 1. Why does React use JSX?
JSX allows us to write HTML-like code inside JavaScript.
React converts JSX into JavaScript instructions.

### 2. Why must component names start with capital letters?
Capital letters help React identify custom components.
Lowercase names are treated as HTML elements.

### 3. What is the difference between props and variables?
Props are used to pass data from parent to child components.
Variables store values inside JavaScript.

### 4. Why do we use keys in map()?
Keys help React identify each list item.
They help React update lists efficiently.

### 5. CSS Modules vs Inline Styling
CSS Modules provide separate scoped styles for components.
Inline styling is written directly inside JSX elements.
