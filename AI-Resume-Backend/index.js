// 1. Core Environment Configuration (Must be line 1 to prevent DB initialization crashes!)
import 'dotenv/config';

// 2. Third-Party Packages
import express from 'express';
import cors from 'cors';

// 3. Internal Application Modules 
import resumeRoutes from './routes/resumeRoutes.js';

// 4. Initialize Express Application
const app = express();
const PORT = process.env.PORT || 3000;

// 5. Middleware Stack
app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json());

// 6. Base & Utility Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is healthy' });
});

app.get('/', (req, res) => {
  res.json({ message: "Hello from resume analyzer" });
});

// 7. Domain Routing Architecture
app.use('/api/resumes', resumeRoutes);

// 8. Global Error Handlers (Always keep at the bottom of the routing stack)
app.use((err, req, res, next) => {
  console.error('Unhandled error: ', err);
  res.status(500).json({
    status: 'error',
    message: err.message || 'Internal Server Error'
  });
});

// 9. Server Initialization
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});