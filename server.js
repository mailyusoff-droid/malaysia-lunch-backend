const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Malaysia Lunch API is running!',
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    message: 'lunchonline.cafe backend is ready!',
    timestamp: new Date().toISOString()
  });
});

// Test company data
app.get('/api/companies', (req, res) => {
  res.json({
    "Company A - Tech Solutions": {
      departments: {
        "HR Department": {
          contact: "Sarah Manager",
          phone: "+60 12-345-6789"
        }
      }
    }
  });
});

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
