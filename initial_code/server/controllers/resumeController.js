import { parseResume } from "../utils/resumeParser.js";
import { extractKeywords } from "../utils/keywordExtractor.js";
import { calculateATSScore } from "../utils/atsScore.js";
import { analyzeWithGemini } from "../utils/aiAnalyzer.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const uint8Array = new Uint8Array(req.file.buffer);
    const text = await parseResume(uint8Array);

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        message: "Failed to extract text from resume",
      });
    }

    return res.json({
      success: true,
      preview: text.substring(0, 500),
      text,
    });
  } catch (error) {
    console.error("Upload Resume Error:", error);
    return res.status(500).json({ error: "Resume upload failed" });
  }
};

export const analayzeResume = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (
      typeof resumeText !== "string" ||
      typeof jobDescription !== "string" ||
      !resumeText.trim() ||
      !jobDescription.trim()
    ) {
      return res.status(400).json({
        error: "Resume text and job description are required",
      });
    }

    const jdKeyword = extractKeywords(jobDescription);
    const resumeKeywords = extractKeywords(resumeText);
    const score = calculateATSScore(jdKeyword, resumeKeywords);
    const suggestions = await analyzeWithGemini(
      resumeText,
      jobDescription
    );

    return res.json({
      success: true,
      score,
      suggestions,
    });
  } catch (error) {
    console.error("Analyze Resume Error:", error);
    return res.status(500).json({ error: "Resume analysis failed" });
  }
};
