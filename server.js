import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

app.use(express.json());

const PORT = process.env.PORT || 3000;

const userProfile = {
  email: "faruqawe201@gmail.com", 
  name: "Faruq Awe", 
  stack: "JavaScript, TypeScript, Python, SQL, GO, Node.js, Express, React, AWS, MongoDB, GitLab" 
};

function getCurrentTimestamp() {
  return new Date().toISOString();
}

async function fetchCatFact() {
  try {
    const response = await axios.get('https://catfact.ninja/fact', {
      timeout: 5000
    });
    return response.data.fact;
  } catch (error) {
    console.error('Error fetching cat fact:', error.message);
    return "Unable to fetch cat fact at this time.";
  }
}

app.get('/me', async (req, res) => {
  try {
    
    const catFact = await fetchCatFact();
    
    const response = {
      status: "success",
      user: userProfile,
      timestamp: getCurrentTimestamp(),
      fact: catFact
    };
    
    res.setHeader('Content-Type', 'application/json');
  
    res.status(200).json(response);
    
  } catch (error) {
    console.error('Error in /me endpoint:', error);
   
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      timestamp: getCurrentTimestamp()
    });
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API is running",
    timestamp: getCurrentTimestamp()
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
    timestamp: getCurrentTimestamp()
  });
});

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log(` Profile endpoint available at: http://localhost:${PORT}/me`);
  console.log(` Health check at: http://localhost:${PORT}/health`);
});