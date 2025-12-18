# Task Manager - Full Stack Application

A full-stack web application built with Django (Backend) and React (Frontend) featuring CRUD operations, third-party API integration, and data visualization.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete tasks with REST APIs
- **Third-party API Integration**: OpenWeatherMap API integration to fetch and store weather data
- **Data Visualization**: Interactive charts displaying task statistics using Chart.js
- **PostgreSQL Database**: Robust database for storing tasks and weather logs
- **Modern UI**: Responsive React frontend with a clean, professional design
- **REST API**: Well-structured Django REST Framework APIs

## Tech Stack

### Backend
- Python 3.x
- Django 5.0.1
- Django REST Framework
- PostgreSQL
- python-decouple (environment variables)
- requests (API integration)

### Frontend
- React 18.2
- Axios (HTTP client)
- Chart.js & react-chartjs-2 (data visualization)
- CSS3 (styling)

## Project Structure

```
fullstack-app/
├── backend/
│   ├── config/              # Django project settings
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── tasks/               # Main application
│   │   ├── models.py        # Task and WeatherLog models
│   │   ├── serializers.py   # DRF serializers
│   │   ├── views.py         # API viewsets
│   │   ├── urls.py          # API routes
│   │   └── admin.py         # Admin configuration
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskList.js
│   │   │   ├── WeatherSection.js
│   │   │   └── DataVisualization.js
│   │   ├── services/        # API service
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## Prerequisites

- Python 3.8 or higher
- Node.js 14 or higher
- PostgreSQL 12 or higher
- OpenWeatherMap API key (free tier available at https://openweathermap.org/api)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd fullstack-app
```

### 2. Backend Setup

#### Create Virtual Environment

```bash
cd backend
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

#### Install Dependencies

```bash
pip install -r requirements.txt
```

#### Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
DEBUG=True
SECRET_KEY=your-secret-key-here
DATABASE_NAME=fullstack_db
DATABASE_USER=postgres
DATABASE_PASSWORD=your-password
DATABASE_HOST=localhost
DATABASE_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
WEATHER_API_KEY=your-openweathermap-api-key
```

#### Setup PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE fullstack_db;

# Exit PostgreSQL
\q
```

#### Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

#### Create Superuser (Optional)

```bash
python manage.py createsuperuser
```

#### Start Backend Server

```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000`

### 3. Frontend Setup

#### Install Dependencies

```bash
cd ../client
npm install
```

#### Configure Environment Variables

Create a `.env` file in the `client` directory:

```bash
cp .env.example .env
```

Edit `.env`:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

#### Start Frontend Development Server

```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Tasks

- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create a new task
- `GET /api/tasks/{id}/` - Retrieve a specific task
- `PUT /api/tasks/{id}/` - Update a task
- `DELETE /api/tasks/{id}/` - Delete a task
- `GET /api/tasks/statistics/` - Get task statistics for visualization

### Weather

- `GET /api/weather/` - List all weather logs
- `POST /api/weather/fetch_weather/` - Fetch weather data from OpenWeatherMap API
- `GET /api/weather/latest/` - Get latest 10 weather logs

## Usage

### Creating a Task

1. Fill in the task form on the left side
2. Enter title (required), description, priority, status, and due date
3. Click "Create Task"

### Editing a Task

1. Click "Edit" button on any task
2. Modify the fields in the form
3. Click "Update Task"

### Deleting a Task

1. Click "Delete" button on any task
2. Task will be removed immediately

### Fetching Weather Data

1. Scroll to the "Weather Integration" section
2. Enter a city name
3. Click "Get Weather"
4. Weather data will be fetched from OpenWeatherMap and displayed

### Viewing Statistics

The application automatically displays:
- Total tasks count
- Tasks created in the last 7 days
- Tasks by status (Pie chart)
- Tasks by priority (Bar chart)

## Testing the API

You can test the API using tools like Postman or curl:

```bash
# Get all tasks
curl http://localhost:8000/api/tasks/

# Create a task
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Task", "priority": "high", "status": "pending"}'

# Get task statistics
curl http://localhost:8000/api/tasks/statistics/

# Fetch weather data
curl -X POST http://localhost:8000/api/weather/fetch_weather/ \
  -H "Content-Type: application/json" \
  -d '{"city": "London"}'
```

## Django Admin Panel

Access the Django admin panel at `http://localhost:8000/admin`

Use the superuser credentials you created to login and manage:
- Tasks
- Weather logs
- User accounts

## Deployment

### Backend Deployment

1. Set `DEBUG=False` in production
2. Update `ALLOWED_HOSTS` with your domain
3. Collect static files: `python manage.py collectstatic`
4. Use a production WSGI server like Gunicorn
5. Set up PostgreSQL on your production server
6. Configure environment variables securely

### Frontend Deployment

1. Build the production bundle: `npm run build`
2. Update `REACT_APP_API_URL` to your production API URL
3. Serve the `build` folder using a web server (Nginx, Vercel, Netlify, etc.)

## Troubleshooting

### CORS Issues

If you encounter CORS errors, ensure:
- `django-cors-headers` is installed
- CORS settings in `settings.py` include your frontend URL
- The frontend is making requests to the correct backend URL

### Database Connection Issues

- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure the database exists

### Weather API Not Working

- Verify your OpenWeatherMap API key is correct
- Check if the API key is properly set in `.env`
- Ensure you haven't exceeded the free tier limits

## Future Enhancements

- User authentication and authorization
- Task categories and tags
- File attachments for tasks
- Email notifications
- Real-time updates with WebSockets
- Advanced filtering and search
- Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the MIT License.

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Note**: This application was created as a demo task for the Full Stack Developer position at Social Booster Media.
