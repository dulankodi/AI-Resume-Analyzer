import { query } from '../db/index.js';

export const saveResumeAnalysis = async ({
    originalFileName,
    jobDescription,
    strengths,
    weaknesses,
    missingSkills,
    score
  }) => {
    const result = await query(
      `
      INSERT INTO resumes
        (original_file_name, job_description, strengths, weaknesses, missing_skills, score)
      VALUES
        ($1, $2, $3, $4, $5, $6)
      RETURNING *;
      `,
      [
        originalFileName,
        jobDescription,
        JSON.stringify(strengths),  
        JSON.stringify(weaknesses),
        JSON.stringify(missingSkills),
        score
      ]
    );
    return result.rows[0];
  };
  
  export const getResumeAnalysisById = async (id) => {
    const result = await query(
      `SELECT * FROM resumes WHERE id = $1;`,
      [id]
    );
    return result.rows[0] || null;
  };