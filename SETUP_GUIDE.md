# Quick Setup Guide

This guide will help you set up and run the Task Manager application in just a few steps.

## Prerequisites Checklist

Before you begin, ensure you have:

- [ ] Python 3.8+ installed (`python --version`)
- [ ] Node.js 14+ installed (`node --version`)
- [ ] PostgreSQL 12+ installed and running
- [ ] Git installed (for cloning the repository)
- [ ] OpenWeatherMap API key ([Get one free here](https://openweathermap.org/api))

## Quick Start (5 Minutes)

### Step 1: Clone and Navigate

```bash
git clone <your-repository-url>
cd fullstack-app
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file from example
cp .env.example .env

# Edit .env file with your configuration
# - Update DATABASE_PASSWORD with your PostgreSQL password
# - Update WEATHER_API_KEY with your OpenWeatherMap API key
# - Generate a SECRET_KEY (use: python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())")
```

### Step 3: Database Setup

```bash
# Option A: Using psql command line
psql -U postgres
CREATE DATABASE fullstack_db;
\q

# Option B: Using pgAdmin
# Open pgAdmin → Right-click Databases → Create → Database
# Name: fullstack_db

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create admin user (optional but recommended)
python manage.py createsuperuser
```

### Step 4: Start Backend Server

```bash
# Make sure you're still in the backend directory with venv activated
python manage.py runserver
```

You should see:
```
Starting development server at http://127.0.0.1:8000/
```

**Keep this terminal open!**

### Step 5: Frontend Setup (New Terminal)

```bash
# Open a new terminal window
cd fullstack-app/client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# No need to edit .env unless your backend is on a different port
```

### Step 6: Start Frontend Server

```bash
# Make sure you're in the client directory
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## Verification Checklist

After setup, verify everything works:

- [ ] Backend runs without errors at http://localhost:8000
- [ ] Frontend runs without errors at http://localhost:3000
- [ ] Can create a new task
- [ ] Can edit a task
- [ ] Can delete a task
- [ ] Can fetch weather data (requires API key)
- [ ] Charts display correctly
- [ ] Admin panel accessible at http://localhost:8000/admin

## Common Issues & Solutions

### Issue: "Module not found" error in Python

**Solution:**
```bash
# Make sure virtual environment is activated
# You should see (venv) in your terminal prompt

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate
```

### Issue: PostgreSQL connection error

**Solution:**
```bash
# Verify PostgreSQL is running
# Windows: Check Services
# macOS: brew services list
# Linux: sudo systemctl status postgresql

# Check your .env file settings match your PostgreSQL configuration
# Especially DATABASE_PASSWORD and DATABASE_PORT (usually 5432)
```

### Issue: "Port 8000 already in use"

**Solution:**
```bash
# Find and kill the process using port 8000
# Windows:
netstat -ano | findstr :8000
taskkill /PID <process_id> /F

# macOS/Linux:
lsof -ti:8000 | xargs kill -9

# Or use a different port:
python manage.py runserver 8001
```

### Issue: "Port 3000 already in use"

**Solution:**
```bash
# When prompted, type 'Y' to run on a different port
# Or kill the process:
# Windows:
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Issue: Weather API returns error

**Solution:**
- Verify your API key is correct in `backend/.env`
- Check you haven't exceeded free tier limits (60 calls/minute)
- Ensure you activated your API key (can take 10 minutes after signup)
- Try a simple city name like "London" or "Paris"

### Issue: CORS errors in browser console

**Solution:**
- Ensure backend is running on port 8000
- Check `backend/config/settings.py` has correct CORS settings
- Verify `django-cors-headers` is installed: `pip list | grep cors`

### Issue: No data showing in charts

**Solution:**
- Create some tasks first (at least 3-4)
- Refresh the page
- Check browser console for errors
- Verify backend API is accessible: http://localhost:8000/api/tasks/statistics/

## Development Workflow

### Normal Daily Use

**Terminal 1 - Backend:**
```bash
cd fullstack-app/backend
venv\Scripts\activate  # or source venv/bin/activate on macOS/Linux
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd fullstack-app/client
npm start
```

### Making Changes

**Backend changes:**
- Models: Run `python manage.py makemigrations` then `python manage.py migrate`
- Views/Serializers: Server auto-reloads
- Settings: Restart server

**Frontend changes:**
- React auto-reloads on save
- New dependencies: Restart `npm start`

### Database Reset (if needed)

```bash
# WARNING: This deletes all data!

# Drop and recreate database
psql -U postgres
DROP DATABASE fullstack_db;
CREATE DATABASE fullstack_db;
\q

# Re-run migrations
python manage.py migrate

# Recreate superuser
python manage.py createsuperuser
```

## Environment Variables Reference

### Backend (.env)

```env
DEBUG=True                          # Set to False in production
SECRET_KEY=your-secret-key         # Generate a secure random key
DATABASE_NAME=fullstack_db         # Your PostgreSQL database name
DATABASE_USER=postgres             # Your PostgreSQL username
DATABASE_PASSWORD=your-password    # Your PostgreSQL password
DATABASE_HOST=localhost            # Database host
DATABASE_PORT=5432                 # PostgreSQL default port
ALLOWED_HOSTS=localhost,127.0.0.1  # Comma-separated hosts
WEATHER_API_KEY=your-api-key       # OpenWeatherMap API key
```

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:8000/api  # Backend API URL
```

## Testing the Application

### Test CRUD Operations

1. Create a task with title "Test Task"
2. Set priority to "High"
3. Click "Create Task"
4. Verify task appears in the list
5. Click "Edit" and change status to "In Progress"
6. Click "Update Task"
7. Verify changes are saved
8. Click "Delete" and confirm task is removed

### Test Weather Integration

1. Scroll to "Weather Integration" section
2. Enter "London" in the city field
3. Click "Get Weather"
4. Verify weather card appears with:
   - City name
   - Temperature
   - Description
   - Humidity
   - Wind speed

### Test Data Visualization

1. Create at least 5 tasks with different statuses and priorities
2. Scroll to "Task Statistics" section
3. Verify:
   - Total tasks count is correct
   - Pie chart shows status distribution
   - Bar chart shows priority distribution

### Test API Directly (Optional)

```bash
# Get all tasks
curl http://localhost:8000/api/tasks/

# Create a task
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title":"API Test","priority":"medium","status":"pending"}'

# Get statistics
curl http://localhost:8000/api/tasks/statistics/
```

## Next Steps

1. **Explore Django Admin:**
   - Visit http://localhost:8000/admin
   - Login with superuser credentials
   - Manage tasks and weather logs

2. **Customize the Application:**
   - Change colors in `client/src/App.css`
   - Add new task fields in `backend/tasks/models.py`
   - Modify API endpoints in `backend/tasks/views.py`

3. **Prepare for Deployment:**
   - Follow deployment section in README.md
   - Set up production database
   - Configure domain and SSL

## Getting Help

If you encounter issues:

1. Check this guide's "Common Issues" section
2. Review the main README.md
3. Read DOCUMENTATION.md for technical details
4. Check browser console for frontend errors
5. Check terminal for backend errors
6. Verify all prerequisites are installed correctly

## Useful Commands Reference

```bash
# Backend
python manage.py runserver          # Start server
python manage.py makemigrations     # Create migrations
python manage.py migrate            # Apply migrations
python manage.py createsuperuser    # Create admin user
python manage.py shell              # Django shell
python manage.py collectstatic      # Collect static files

# Frontend
npm start                           # Start dev server
npm run build                       # Build for production
npm test                            # Run tests
npm install <package>               # Install new package

# Database
psql -U postgres                    # Connect to PostgreSQL
\l                                  # List databases
\c fullstack_db                     # Connect to database
\dt                                 # List tables
\q                                  # Quit psql
```

---

**Congratulations!** You should now have a fully functional Task Manager application running locally. Happy coding!
