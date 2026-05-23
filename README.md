# 📝 MERN Task Manager - Full Stack CRUD Application

A complete full-stack CRUD Task Manager built with **MongoDB**, **Express**, **React**, and **Node.js** (MERN).

## 📁 Project Structure

```
CRUD/
├── .env                          # Environment variables
├── .gitignore                    # Git ignore rules
├── package.json                  # Root-level scripts
│
├── server/                       # Backend (Express + MongoDB)
│   ├── index.js                  # Entry point, MongoDB connection & Express setup
│   ├── package.json              # Server dependencies
│   ├── models/
│   │   └── Task.js               # MongoDB Schema
│   ├── routes/
│   │   └── tasks.js              # API Routes
│   └── controllers/
│       └── taskController.js     # Business Logic
│
└── client/                       # Frontend (React + Vite)
    ├── index.html                # HTML template
    ├── package.json              # Client dependencies
    ├── vite.config.js            # Vite configuration
    └── src/
        ├── main.jsx              # React entry point
        ├── App.jsx               # Main app component
        ├── index.css             # Styling
        └── components/
            ├── TaskList.jsx      # Display all tasks
            ├── TaskForm.jsx      # Create/Edit tasks
            └── TaskItem.jsx      # Single task card
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14+)
- **MongoDB** (running locally or connection string)

### 1. Setup MongoDB

**Option A: Local MongoDB**
Ensure MongoDB is running:
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**
Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crud-task-manager
```

### 2. Update Environment Variables
Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/crud-task-manager
JWT_SECRET=your-secret-key-change-this-in-production
PORT=3000
CORS_ORIGIN=http://localhost:5173,https://your-frontend-domain.com
NODE_ENV=development
```

For the client, set `client/.env` when your frontend and backend are hosted on different domains:
```
VITE_API_URL=https://your-backend-domain.com/api
```

### 3. Install Dependencies (Already Done ✅)
All dependencies have been installed for:
- Root level: `concurrently`
- Server: `express`, `mongoose`, `cors`, `dotenv`
- Client: `react`, `react-dom`, `axios`, `vite`

### 4. Start the Application

From the root directory:
```bash
npm start
```

This runs both server and client concurrently:
- **Backend Server**: http://localhost:3000
- **Frontend Client**: http://localhost:5173

---

## 📚 API Endpoints

All endpoints are prefixed with `/api/tasks`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Example Requests

**Create Task:**
```json
POST /api/tasks
{
  "title": "Learn MERN",
  "description": "Build a full-stack app"
}
```

**Update Task:**
```json
PUT /api/tasks/123456789
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

---

## 🔄 Features Implemented

✅ **Create** - Add new tasks with title and description
✅ **Read** - Fetch and display all tasks
✅ **Update** - Edit existing tasks or mark as completed
✅ **Delete** - Remove tasks with confirmation
✅ **Toggle Completion** - Mark tasks as done/undone
✅ **Error Handling** - Display user-friendly error messages
✅ **Loading States** - Show loading indicator while fetching
✅ **Responsive Design** - Works on mobile and desktop
✅ **Automatic Sorting** - Tasks sorted by creation date (newest first)

---

## 🎨 Frontend Features

### Components

1. **App.jsx** - Main component managing state and API calls
2. **TaskForm.jsx** - Form for creating and editing tasks
3. **TaskList.jsx** - Container displaying all tasks
4. **TaskItem.jsx** - Individual task card with edit/delete buttons

### Styling
- Modern gradient background
- Smooth animations and transitions
- Mobile-responsive layout
- Dark mode friendly colors
- Hover effects on buttons

---

## 🛠️ Backend Features

### Controllers
All business logic in `taskController.js`:
- `getAllTasks()` - Fetch all tasks
- `getTaskById()` - Fetch single task
- `createTask()` - Create new task
- `updateTask()` - Update task
- `deleteTask()` - Delete task

### Error Handling
- Input validation
- MongoDB error handling
- Proper HTTP status codes
- Descriptive error messages

---

## 🧪 Testing the Application

1. **Open Browser**: Navigate to http://localhost:5173
2. **Create Task**: Fill the form and click "➕ Add Task"
3. **Edit Task**: Click "✏️ Edit" to modify
4. **Complete Task**: Click the checkbox to mark as done
5. **Delete Task**: Click "🗑️ Delete" with confirmation

---

## 📦 Available Scripts

**Root Level:**
```bash
npm start          # Run both server and client
npm run server     # Run only backend
npm run client     # Run only frontend
npm run build      # Build frontend for production
```

**Server:**
```bash
cd server
npm run dev        # Start with nodemon (auto-reload)
npm start          # Start normally
```

**Client:**
```bash
cd client
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

---

## 🔄 How It Works

1. **Frontend** (React) makes API requests using **Axios**
2. **Backend** (Express) receives requests and queries **MongoDB**
3. **MongoDB** stores all task data with timestamps
4. **Vite** dev server proxies API calls to backend (http://localhost:3000)

---

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running (`mongod`)
- Check `.env` for correct `MONGODB_URI`
- Verify MongoDB connection string

### "PORT 3000 already in use"
Change `PORT` in `.env` or kill existing process

### "Cannot reach backend API"
- Ensure server is running on http://localhost:3000
- Check browser console for CORS errors
- Verify `VITE_API_URL` in `client/.env` or same-origin `/api` routing

### Production deployment tips
- Set `NODE_ENV=production` on the server
- Use a hosted MongoDB connection string such as MongoDB Atlas
- Set `CORS_ORIGIN` to your frontend domain
- Set `VITE_API_URL` to your backend domain if frontend and backend are separate
- Build the client before deploy with `npm run build`

### "Module not found errors"
```bash
# Reinstall dependencies
npm install
cd server && npm install
cd ../client && npm install
```

---

## 📝 Notes

- All tasks are stored in MongoDB with automatic timestamps
- Completed flag persists in database
- Frontend state syncs with backend on every action
- No authentication implemented (for simplicity)
- Vite proxies `/api/*` requests to backend automatically

---

## 🎓 Learning Resources

This project demonstrates:
- React hooks (useState, useEffect)
- Axios for HTTP requests
- Express.js routing and middleware
- Mongoose data modeling
- MongoDB CRUD operations
- Component composition
- State management
- Error handling
- RESTful API design

---

## 📄 License

MIT

---

**Happy Coding! 🎉**
