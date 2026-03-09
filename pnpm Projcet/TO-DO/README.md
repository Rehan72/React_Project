# ✨ Beautiful To-Do List Application

A modern, feature-rich to-do list application built with React, Vite, and Tailwind CSS. Features API integration with FreeAPI for persistent cloud storage and beautiful styling for an excellent user experience.

## 🎨 Features

- **Modern UI Design**: Beautiful gradient backgrounds, glassmorphism effects, and smooth animations
- **Cloud Integration**: Powered by FreeAPI for persistent cloud storage
- **Add Tasks**: Simple and intuitive input field to add new tasks via API
- **Complete Tasks**: Click to mark tasks as completed with smooth animations
- **Delete Tasks**: Remove tasks with hover effects
- **Filter Tasks**: Filter by All, Active, or Completed tasks
- **Task Statistics**: Real-time count of active and completed tasks
- **Loading States**: Beautiful loading animations during API operations
- **Error Handling**: User-friendly error messages with retry functionality
- **Clear Completed**: Batch delete all completed tasks
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Accessibility**: Proper focus states and keyboard navigation

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd to-do
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🛠️ Technology Stack

- **React 19.2** - Latest React with cutting-edge features
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **FreeAPI** - Cloud API for persistent todo storage

## 🚀 React 19 Features Used

- **useOptimistic** - For instant UI updates with automatic rollback
- **useTransition** - For non-blocking updates and better UX
- **Modern State Management** - Efficient concurrent rendering
- **Improved Error Boundaries** - Better error handling patterns
- **Enhanced Automatic Batching** - Automatic performance optimizations

## 🔗 API Endpoints Used

- **GET** `/api/v1/todos` - Fetch all todos with optional filtering
- **GET** `/api/v1/todos/{id}` - Fetch single todo by ID
- **POST** `/api/v1/todos` - Create new todo
- **PATCH** `/api/v1/todos/toggle/status/{id}` - Toggle todo completion status
- **PATCH** `/api/v1/todos/{id}` - Update todo (title, description)
- **DELETE** `/api/v1/todos/{id}` - Delete todo by ID
- Query Parameters: `complete=true/false` for filtering

## 🎯 Usage

1. **Add a Task**: Type in the input field and press "Add" or hit Enter
2. **Mark Complete**: Click the circular checkbox to mark a task as completed
3. **Delete a Task**: Hover over a task and click the delete button (🗑️)
4. **Filter Tasks**: Use the filter buttons to show All, Active, or Completed tasks
5. **Clear Completed**: Click "Clear Completed" to remove all finished tasks

## 🎨 Enhanced Design Highlights

- **Premium Card Design**: Elevated cards with priority indicators and status dots
- **Glassmorphism Effects**: Semi-transparent cards with backdrop blur and enhanced depth
- **Advanced Animations**: Slide-in effects, bouncing checkmarks, and hover transformations
- **Rich Visual Hierarchy**: Enhanced typography with better spacing and contrast
- **Interactive Elements**: Hover states with scale transforms and enhanced shadows
- **Smart Status Indicators**: Color-coded priority bars and completion status
- **Professional Icons**: SVG icons for better scalability and consistency
- **Context-Aware Styling**: Different colors for completed, pending, and optimistic states
- **Responsive Design**: Optimized layouts for all screen sizes
- **Accessibility**: Enhanced focus states and proper contrast ratios

## 📱 Responsive Design

The application is fully responsive and works great on:
- Desktop computers
- Tablets
- Mobile phones

## 🔧 Customization

The styling is built with Tailwind CSS, making it easy to customize:

- **Colors**: Modify the gradient colors in the Tailwind classes
- **Spacing**: Adjust padding and margins using Tailwind utilities
- **Animations**: Customize transition durations and effects
- **Layout**: Modify the max-width and responsive classes

## 📦 Build for Production

To create a production build:

```bash
npm run build
# or
pnpm build
```

The built files will be in the `dist` directory.

## 🎭 Browser Support

This application works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Enjoy staying organized with style!** ✨
