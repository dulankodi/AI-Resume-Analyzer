// controllers/resumeController.js
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import { PDFParse } from 'pdf-parse'; // Import the native ESM constructor
import { analyzeResumeWithAI } from '../services/aiService.js';
import { saveResumeAnalysis, getResumeAnalysisById } from '../repositories/resumeRepository.js';


export const uploadAndAnalyzeResume = async (req, res, next) => {
  try {
    const { jobDescription } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ status: 'error', message: 'Please upload a resume PDF file.' });
    }
    if (!jobDescription) {
      return res.status(400).json({ status: 'error', message: 'jobDescription field is required.' });
    }

    const filePath = req.file.path;
    const dataBuffer = fs.readFileSync(filePath);

    // Parse text from PDF
    const parser = new PDFParse({ data: dataBuffer });
    const pdfData = await parser.getText();
    const extractedResumeText = pdfData.text;
    await parser.destroy(); 

    // Run Gemini engine pipeline
    const aiResult = await analyzeResumeWithAI(extractedResumeText, jobDescription);
    const { strengths, weaknesses, missingSkills, score } = aiResult;

    // Save transaction directly inside PostgreSQL
    const savedRecord = await saveResumeAnalysis({
      originalFileName: req.file.originalname,
      jobDescription,
      strengths,
      weaknesses,
      missingSkills,
      score
    });

    // Cleanup disk file upload cache
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Return successful execution bundle alongside database row tracking references!
    return res.json({
      status: 'success',
      data: {
        id: savedRecord.id,
        fileName: savedRecord.original_file_name,
        analysis: {
          strengths,
          weaknesses,
          missingSkills,
          score
        },
        createdAt: savedRecord.created_at
      }
    });

  } catch (err) {
    console.error('Unified Pipeline Error:', err);
    next(err);
  }
};

// 3. New endpoint fetching older historical scans
export const getResumeAnalysis = async (req, res, next) => {
  try {
    const { id } = req.params;
    const record = await getResumeAnalysisById(id);

    if (!record) {
      return res.status(404).json({
        status: 'error',
        message: `Analysis profile record with ID ${id} could not be found.`
      });
    }

    return res.json({
      status: 'success',
      data: {
        id: record.id,
        originalFileName: record.original_file_name,
        jobDescription: record.job_description,
        analysis: {
          strengths: record.strengths,
          weaknesses: record.weaknesses,
          missingSkills: record.missing_skills,
          score: record.score
        },
        createdAt: record.created_at
      }
    });
  } catch (err) {
    next(err);
  }
};