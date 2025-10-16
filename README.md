# Profile API with Cat Facts 🐱

A simple RESTful API that returns profile information along with dynamic cat facts. Built with Node.js and Express.

## Features

- **GET `/me` endpoint**  - Returns profile information with dynamic cat facts
- **API Integration** - Fetches random cat facts from Cat Facts API
- **Dynamic timestamp** - Real time UTC timestamp in ISO 8601 format
- **Error handling** - external API failures
- **CORS** - Cross origin resource sharing
- **Production** - Deployement on Render

## 🚀 Live Demo
The API is deployed on Render and available at:

`https://profile-api-6tan.onrender.com/me`

## Example Response:

```json
{
  "status": "success",
  "user": {
    "email": "your-email@example.com",
    "name": "Your Name",
    "stack": "Node.js"
  },
  "timestamp": "2025-10-16T14:30:45.123Z",
  "fact": "Cats can jump up to 6 times their height."
}
```

## GET /health
Health check endpoint to verify API status.

**Response:**
```json
{
  "status": "success",
  "message": "API is running",
  "timestamp": "2025-10-16T14:30:45.123Z"
}
```
## 🛠️ Technologies Used
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client for API requests
- **dotenv** - Environment variables management

## Local Development
**1\. Clone the repository**

```bash
git clone https://github.com/Ladii1/profile-api.git
cd profile-api
```
**2. Install dependencies**

```bash
npm install
```
**3. Set up environment variables**

Create a .env file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

**4. Update personal information**

Edit the `userProfile` object in `server.js` with your actual information:

```javascript
const userProfile = {
  email: "your-real-email@gmail.com",
  name: "Your Full Name", 
  stack: "Your Tech Stack"
};
```
**5. Start the development server**

```bash
npm start
```
The API will be available at `http://localhost:3000`

## 🔧 Project Structure
```text
profile-api/
├── server.js          # Main application file
├── package.json       # Dependencies and scripts
├── .env              # file
└── README.md         # Project documentation
```

## 📋 Dependencies
**Production Dependencies:**

`express`: ^4.18.2 - Web framework

`axios`: ^1.6.0 - HTTP client for API requests

`dotenv`: ^16.3.0 - Environment variables management

## 🔄 Development
**Running in Development Mode:**
```bash
npm start
```
## Project Features Implemented:
- ✅ RESTful API with Express.js
- ✅ External API integration (Cat Facts)
- ✅ Dynamic timestamp generation
- ✅ Error handling for external API failures
- ✅ CORS configuration
- ✅ Environment variables management
- ✅ Production deployment configuration
- ✅ Comprehensive documentation

**Note**: Remember to update the personal information in server.js with your actual details before deployment!
