# Research Paper Management System

A full-stack web application for managing research papers with analytics and visualization features.

## Features

### 1. Authentication
- Sign Up / Sign In functionality
- JWT-based authentication
- Session persistence

### 2. Add Research Papers
- Paper Title (text field)
- First Author Name (text field)
- Research Domain: Computer Science, Biology, Physics, Chemistry, Mathematics, Social Sciences
- Reading Stage: Abstract Read, Introduction Done, Methodology Done, Results Analyzed, Fully Read, Notes Completed
- Citation Count (number)
- Impact Score: High Impact, Medium Impact, Low Impact, Unknown
- Date Added (automatically captured)

### 3. View Paper Library
- Display all papers in a card-based layout
- Edit and delete functionality for each paper
- Multiple filters:
  - Reading Stage (multiple selection)
  - Research Domain (multiple selection)
  - Impact Score (multiple selection)
  - Date Added: This Week, This Month, Last 3 Months, All time

### 4. Reading Analytics
- **Funnel Chart**: Shows paper count at each reading stage
- **Scatter Plot**: Citation count on x-axis, papers grouped by impact score
- **Stacked Bar Chart**: Papers by domain and reading stage
- **Summary Statistics**:
  - Total papers
  - Papers by reading stage
  - Average citations per domain
  - Completion rate (Fully Read / Total)

## Tech Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- Vanilla JavaScript
- HTML5 & CSS3
- Chart.js for data visualization
- Responsive design

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. **Clone or extract the project**
   ```bash
   cd research-paper-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure MongoDB**
   
   Option A: Local MongoDB
   - Install MongoDB on your machine
   - The app will connect to `mongodb://localhost:27017/research-papers` by default

   Option B: MongoDB Atlas (Cloud)
   - Create a free account at https://www.mongodb.com/cloud/atlas
   - Create a new cluster
   - Get your connection string
   - Update the `.env` file with your connection string:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/research-papers
     ```

4. **Update environment variables**
   
   Edit the `.env` file:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   PORT=5000
   ```

5. **Start the application**
   ```bash
   npm start
   ```

   For development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Access the application**
   
   Open your browser and go to:
   ```
   http://localhost:5000
   ```

## Deployment Options

### Option 1: Vercel (Recommended for Frontend + API)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Create a `vercel.json` file in the project root:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "server.js"
       }
     ]
   }
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variables in Vercel dashboard:
   - MONGODB_URI
   - JWT_SECRET

### Option 2: Netlify (Frontend) + Separate Backend

1. **Backend on Railway/Render:**
   - Push code to GitHub
   - Connect your repository to Railway or Render
   - Add environment variables

2. **Frontend on Netlify:**
   - Update `API_URL` in `public/app.js` to your backend URL
   - Deploy the `public` folder to Netlify

### Option 3: Heroku

1. Install Heroku CLI

2. Create a `Procfile`:
   ```
   web: node server.js
   ```

3. Deploy:
   ```bash
   heroku create your-app-name
   git push heroku main
   heroku config:set MONGODB_URI=your_connection_string
   heroku config:set JWT_SECRET=your_secret
   ```

### Option 4: Railway

1. Push code to GitHub
2. Go to https://railway.app
3. Create new project from GitHub repository
4. Add environment variables:
   - MONGODB_URI
   - JWT_SECRET
5. Deploy automatically

## Database Setup

The application will automatically create the necessary collections in MongoDB when you start using it. No manual database setup is required.

### Collections Created:
- `users` - Stores user accounts
- `papers` - Stores research papers

## Usage Guide

### Getting Started

1. **Sign Up**: Create a new account with your email and password
2. **Sign In**: Log in to access the application

### Adding Papers

1. Click on "Add Paper" in the navigation
2. Fill in all required fields:
   - Paper title
   - First author name
   - Research domain
   - Reading stage
   - Citation count
   - Impact score
3. Click "Add Paper" to save

### Managing Papers

1. Go to "Paper Library"
2. Use filters to find specific papers:
   - Select multiple reading stages
   - Select multiple domains
   - Select multiple impact scores
   - Filter by date added
3. Click "Apply Filters" to see results
4. Edit or delete papers using the buttons on each card

### Viewing Analytics

1. Click on "Analytics" in the navigation
2. View summary statistics at the top
3. Explore different charts:
   - Funnel chart shows progression through reading stages
   - Scatter plot shows relationship between citations and impact
   - Stacked bar chart shows domain distribution across stages

## API Endpoints

### Authentication
- `POST /api/signup` - Create new user account
- `POST /api/signin` - Login to existing account

### Papers (Protected - Requires JWT Token)
- `GET /api/papers` - Get all papers (with optional filters)
- `POST /api/papers` - Add new paper
- `PUT /api/papers/:id` - Update existing paper
- `DELETE /api/papers/:id` - Delete paper

### Analytics (Protected)
- `GET /api/analytics` - Get analytics data

## Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for secure authentication
- Protected API routes
- User data isolation (users can only see their own papers)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (local) or connection string is correct (cloud)
- Check network connectivity
- Verify database credentials

### Port Already in Use
- Change the PORT in `.env` file
- Or stop the process using port 5000

### Charts Not Displaying
- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Clear browser cache

## Future Enhancements

- Export data to CSV/PDF
- Advanced search functionality
- Tags and categories
- Collaborative features
- Mobile app
- Integration with research databases

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the console logs
3. Verify all dependencies are installed
4. Ensure MongoDB is properly configured

## License

This project is open source and available for educational purposes.

--- 

**Built with ❤️ for researchers and academics**
