# Awaaz Backend API

Backend API for Awaaz - Civic Engagement Platform

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string:

```
MONGO_URL=mongodb+srv://your-username:your-password@cluster.mongodb.net/awaaz
JWT_SECRET=your-super-secret-key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

4. Start the server:

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/send-otp` - Send OTP to phone
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/register` - Register new user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Bills

- `GET /api/bills` - Get all bills
- `GET /api/bills/:id` - Get single bill
- `POST /api/bills/:id/vote` - Vote on a bill
- `GET /api/bills/:id/my-vote` - Get user's vote
- `POST /api/bills` - Create bill (Admin)
- `PUT /api/bills/:id` - Update bill (Admin)
- `DELETE /api/bills/:id` - Delete bill (Admin)

### News

- `GET /api/news` - Get all news
- `GET /api/news/:id` - Get single news article
- `POST /api/news` - Create news (Admin)
- `PUT /api/news/:id` - Update news (Admin)
- `DELETE /api/news/:id` - Delete news (Admin)

### Alerts

- `GET /api/alerts` - Get all alerts
- `GET /api/alerts/:id` - Get single alert
- `POST /api/alerts` - Create alert (Admin)
- `PUT /api/alerts/:id` - Update alert (Admin)
- `DELETE /api/alerts/:id` - Delete alert (Admin)

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/profile/photo` - Upload profile photo
- `GET /api/users/voting-history` - Get voting history
- `PUT /api/users/preferences/notifications` - Update notifications
- `PUT /api/users/preferences/language` - Update language
- `DELETE /api/users/account` - Delete account

### Comments

- `GET /api/comments/bill/:billId` - Get comments for bill
- `POST /api/comments` - Add comment
- `POST /api/comments/:id/like` - Like/unlike comment
- `PUT /api/comments/:id` - Edit comment
- `DELETE /api/comments/:id` - Delete comment

## Deployment

### Render.com

1. Create new Web Service
2. Connect GitHub repo
3. Set environment variables
4. Build command: `npm install`
5. Start command: `npm start`

## License

MIT
