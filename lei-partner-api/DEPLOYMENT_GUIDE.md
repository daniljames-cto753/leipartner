# Deployment Guide for LEI Partner API

## Issues Fixed

### 1. **Dockerfile Configuration**
- ✅ Fixed missing build step in Dockerfile
- ✅ Changed start command from `npm start` to `npm run start:prod`
- ✅ Added proper build process before starting the application

### 2. **Error Handling Improvements**
- ✅ Enhanced error logging in GLEIF service
- ✅ Added comprehensive error handling in main.ts bootstrap
- ✅ Improved debugging information for production environment

### 3. **Environment Variables Required**

Make sure these environment variables are set in your Render.com deployment:

#### **Required Environment Variables:**
```bash
# Application Configuration
APP_MODE=Production
PORT=3000

# Database Configuration (if using database)
DB_HOST=your_database_host
DB_PORT=5432
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
DB_DATABASE=your_database_name

# Redis Configuration (if using Redis)
REDIS_URL=your_redis_url
# OR individual Redis settings
REDIS_HOST=your_redis_host
REDIS_PORT=6379
REDIS_USERNAME=your_redis_username
REDIS_PASSWORD=your_redis_password

# Frontend URLs (for CORS)
FRONT_URL=https://your-frontend-url.com
LOCAL_FRONT_URL=http://localhost:3000
ADMIN_URL=https://your-admin-url.com
```

## Deployment Steps

### 1. **Update Render.com Environment Variables**
1. Go to your Render.com dashboard
2. Select your service
3. Go to "Environment" tab
4. Add all required environment variables listed above

### 2. **Redeploy the Application**
1. Push your changes to the connected Git repository
2. Render will automatically trigger a new deployment
3. Monitor the deployment logs for any errors

### 3. **Verify Deployment**
1. Check the deployment logs for successful startup messages
2. Test the API endpoint: `https://lei-partner-api.onrender.com/v1/gleif/98450073703F59B5E047`
3. Look for any error messages in the logs

## Common Issues and Solutions

### **Issue 1: Database Connection Errors**
- **Symptom**: 500 error with database connection messages
- **Solution**: Ensure all database environment variables are correctly set
- **Check**: Verify database credentials and connection string

### **Issue 2: Redis Connection Errors**
- **Symptom**: 500 error with Redis connection messages
- **Solution**: Set REDIS_URL or individual Redis environment variables
- **Check**: Verify Redis service is accessible from Render

### **Issue 3: Missing Environment Variables**
- **Symptom**: Application fails to start
- **Solution**: Set all required environment variables in Render dashboard
- **Check**: Review startup logs for missing variable errors

### **Issue 4: Build Failures**
- **Symptom**: Deployment fails during build process
- **Solution**: Check package.json dependencies and build scripts
- **Check**: Verify all dependencies are compatible with Node.js 18

## Testing the Fix

After deployment, test the API:

```bash
# Test the working LEI
curl -X GET "https://lei-partner-api.onrender.com/v1/gleif/98450073703F59B5E047" \
  -H "Accept: application/json"

# Test with a different LEI
curl -X GET "https://lei-partner-api.onrender.com/v1/gleif/984500AS1FE3E398HF62" \
  -H "Accept: application/json"
```

## Monitoring

1. **Check Render Logs**: Monitor the application logs in Render dashboard
2. **Error Tracking**: Look for error messages in the enhanced logging
3. **Performance**: Monitor response times and memory usage

## Next Steps

1. Deploy the updated code to Render.com
2. Set all required environment variables
3. Test the API endpoints
4. Monitor logs for any remaining issues
5. If issues persist, check the specific error messages in the logs

The enhanced error logging will provide detailed information about any remaining issues, making it easier to debug and resolve them.
