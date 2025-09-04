# Notes App Deployment Guide

This guide provides step-by-step instructions for deploying the Notes App, which consists of a Django backend and a React frontend.

## Backend Deployment (Render)

### 1. Prepare Your Backend for Deployment

- Make sure your code is committed to a Git repository (GitHub, GitLab, etc.)
- Ensure you have the following files in your backend directory:
  - `requirements.txt`
  - `Procfile`
  - `runtime.txt`

### 2. Create a Render Account and Set Up Web Service

1. Sign up for a [Render account](https://render.com/)
2. From the dashboard, click "New" and select "Web Service"
3. Connect your Git repository
4. Configure your web service:
   - **Name**: notes-app-backend (or your preferred name)
   - **Environment**: Python
   - **Build Command**: `pip install -r requirements.txt && python backend/manage.py collectstatic --noinput && python backend/manage.py migrate`
   - **Start Command**: `cd backend && gunicorn backend.wsgi --log-file -`

### 3. Configure Environment Variables

In the Render dashboard, add the following environment variables:

```
DEBUG=False
SECRET_KEY=your-secure-secret-key
ALLOWED_HOSTS=.render.com,your-frontend-domain.com
CORS_ALLOWED_ORIGINS=https://your-frontend-domain.com
```

If you want to use PostgreSQL (recommended for production):

1. Create a PostgreSQL database in Render
2. Add the `DATABASE_URL` environment variable (Render will automatically provide this if you create a database through their service)

### 4. Deploy Your Backend

1. Click "Create Web Service"
2. Wait for the deployment to complete
3. Your backend API will be available at `https://your-app-name.onrender.com`

### 5. Create a Superuser

After deployment, you can create a superuser using the Render shell:

1. Go to your web service in the Render dashboard
2. Click on "Shell"
3. Run: `cd backend && python manage.py createsuperuser`
4. Follow the prompts to create an admin user

## Frontend Deployment (Netlify)

### 1. Prepare Your Frontend for Deployment

- Update your production environment variables in `.env.production`:
  ```
  REACT_APP_API_BASE_URL=https://your-backend-app.onrender.com/api/
  ```

### 2. Create a Netlify Account and Deploy

1. Sign up for a [Netlify account](https://www.netlify.com/)
2. From the dashboard, click "Add new site" → "Import an existing project"
3. Connect your Git repository
4. Configure the build settings:
   - **Base directory**: `frontend` (if your repo contains both frontend and backend)
   - **Build command**: `npm run build`
   - **Publish directory**: `build`

### 3. Configure Environment Variables

In the Netlify dashboard, go to Site settings → Environment variables and add:

```
REACT_APP_API_BASE_URL=https://your-backend-app.onrender.com/api/
```

### 4. Deploy Your Frontend

1. Click "Deploy site"
2. Wait for the deployment to complete
3. Your frontend will be available at the Netlify URL provided (you can also set up a custom domain)

## Connecting Frontend to Backend in Production

1. Make sure your backend's `CORS_ALLOWED_ORIGINS` includes your frontend's domain
2. Ensure your frontend's `REACT_APP_API_BASE_URL` points to your backend API
3. Test the connection by logging in and creating notes

## Troubleshooting

### CORS Issues

If you encounter CORS errors:

1. Verify that your backend's `CORS_ALLOWED_ORIGINS` includes your frontend domain
2. Check that your frontend is using the correct API URL
3. Ensure the protocol (http/https) matches in your CORS configuration

### Authentication Issues

If authentication is not working:

1. Check browser console for any errors
2. Verify that the token is being stored correctly in localStorage
3. Ensure the token is being sent in the Authorization header

### Database Migrations

If you need to run migrations after deployment:

1. Go to your web service in the Render dashboard
2. Click on "Shell"
3. Run: `cd backend && python manage.py migrate`

## Local Development After Deployment

### Backend

```bash
cd backend
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm start
```

Remember to use the appropriate environment variables for local development.