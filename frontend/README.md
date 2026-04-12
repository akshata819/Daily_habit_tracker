# Daily Habit Tracker - React Frontend

A modern, responsive React frontend for managing your daily tasks and habits.

## Features

- ✅ Create, read, update, and delete tasks
- 🎨 Beautiful gradient UI with smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔄 Real-time task status updates
- 🏷️ Filter tasks by status (All, Active, Completed)
- 📝 Add descriptions to your tasks
- ⚡ Built with React and Vite for fast development

## Prerequisites

- Node.js 16+ and npm
- Backend API running on `http://localhost:8000`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults are provided):
```bash
cp .env.example .env
```

Edit `.env` if your backend is running on a different address:
```
VITE_API_BASE_URL=http://localhost:8000
```

## Development

Start the development server with hot-reload:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx        # Create new tasks
│   │   ├── TodoForm.css
│   │   ├── TodoList.jsx        # Task list container
│   │   ├── TodoList.css
│   │   ├── TodoItem.jsx        # Individual task item
│   │   └── TodoItem.css
│   ├── api/
│   │   └── todoService.js      # Backend API calls
│   ├── App.jsx                 # Main application component
│   ├── App.css
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## API Integration

The frontend communicates with the backend via REST API endpoints:

- `GET /api/v1/todos` - Fetch all tasks
- `GET /api/v1/todos/{id}` - Fetch specific task
- `POST /api/v1/todos` - Create new task
- `PATCH /api/v1/todos/{id}` - Update task
- `DELETE /api/v1/todos/{id}` - Delete task

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and development server
- **Axios** - HTTP client for API requests
- **CSS3** - Styling with gradients and animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend connection error
Make sure your backend API is running and accessible at `http://localhost:8000`

### Port already in use
If port 3000 is already taken, modify the port in `vite.config.js`:
```javascript
server: {
  port: 3001,  // Change to your preferred port
}
```

## License

MIT
