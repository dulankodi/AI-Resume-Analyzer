// routes/resumeRoutes.js
import express from 'express';
import { uploadAndAnalyzeResume, getResumeAnalysis } from '../controllers/resumeController.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// 1. Post context file uploading parsing and DB execution pipeline
router.post('/upload-and-analyze', upload.single('resume'), uploadAndAnalyzeResume);

// 2. Fetch specific evaluation metrics back using historical ID parameters
router.get('/:id', getResumeAnalysis);

export default router;