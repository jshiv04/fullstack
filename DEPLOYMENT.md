# Deployment Guide for BFHL API

## Option 1: Deploy to Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free at vercel.com)

### Steps:
1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BFHL API for VIT"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/bfhl-api.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect it's a Node.js project
   - Click "Deploy"

3. **Your API will be live at:**
   ```
   https://your-project-name.vercel.app/bfhl
   ```

## Option 2: Deploy to Railway

### Prerequisites
- GitHub account
- Railway account (free tier available)

### Steps:
1. Push your code to GitHub (same as above)
2. Go to [railway.app](https://railway.app)
3. Sign up/Login with GitHub
4. Click "New Project" → "Deploy from GitHub repo"
5. Select your repository
6. Railway will automatically deploy your Node.js app

## Option 3: Deploy to Render

### Prerequisites
- GitHub account
- Render account (free tier available)

### Steps:
1. Push your code to GitHub (same as above)
2. Go to [render.com](https://render.com)
3. Sign up/Login with GitHub
4. Click "New" → "Web Service"
5. Connect your GitHub repository
6. Set build command: `npm install`
7. Set start command: `npm start`
8. Click "Create Web Service"

## Option 4: Deploy to Heroku

### Prerequisites
- GitHub account
- Heroku account (free tier discontinued, but still available)

### Steps:
1. Push your code to GitHub
2. Install Heroku CLI: `npm install -g heroku`
3. Login: `heroku login`
4. Create app: `heroku create your-app-name`
5. Deploy: `git push heroku main`

## Testing Your Deployed API

Once deployed, test your API with:

```bash
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

Or use online tools like:
- [Postman](https://postman.com)
- [Insomnia](https://insomnia.rest)
- [Hoppscotch](https://hoppscotch.io)

## Important Notes

1. **Update your details in server.js before deploying:**
   - Change `fullName` to your actual name
   - Update `email` to your email
   - Update `roll_number` to your roll number

2. **Environment Variables:**
   - The API will work with the default PORT (3000)
   - Vercel/Railway/Render will automatically set PORT environment variable

3. **CORS:**
   - The API includes CORS middleware for cross-origin requests
   - This allows testing from any domain

4. **Response Format:**
   - All numbers are returned as strings (as required)
   - Status code 200 for successful requests
   - Proper error handling for invalid inputs

## Troubleshooting

- **Port already in use:** The API will automatically use the PORT environment variable
- **Build errors:** Make sure all dependencies are in package.json
- **Deployment fails:** Check the deployment logs for specific error messages

## Final Submission

After deployment, submit your API endpoint URL in the form:
**Form Link:** https://forms.office.com/r/ZeVpUYp3zV

Your endpoint should be: `https://your-domain.com/bfhl`
