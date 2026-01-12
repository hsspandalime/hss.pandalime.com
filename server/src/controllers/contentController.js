import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// --- GET ALL SUBJECTS ---
export const getSubjects = async (req, res) => {
  try {
    const subjects = await prisma.subject.findMany({
      include: { chapters: true }
    });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch subjects" });
  }
};

// --- GET SINGLE SUBJECT ---
export const getSubjectById = async (req, res) => {
  const { id } = req.params;
  try {
    const subject = await prisma.subject.findUnique({
      where: { id },
      include: { 
        chapters: {
          orderBy: { createdAt: 'asc' } 
        } 
      }
    });
    
    if (!subject) return res.status(404).json({ error: "Subject not found" });
    
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch subject" });
  }
};

// --- GET SINGLE CHAPTER ---
export const getChapterById = async (req, res) => {
  const { id } = req.params;
  try {
    const chapter = await prisma.chapter.findUnique({
      where: { id },
      include: { subject: true }
    });

    if (!chapter) return res.status(404).json({ error: "Chapter not found" });

    res.json(chapter);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch chapter" });
  }
};

// --- CREATE A CHAPTER ---
export const createChapter = async (req, res) => {
  // CRITICAL FIX: We must extract 'slidesUrl' here!
  const { title, subjectId, videoUrl, notesUrl, slidesUrl, isFree } = req.body;

  try {
    const chapter = await prisma.chapter.create({
      data: {
        title,
        subjectId,
        videoUrl,
        notesUrl,
        slidesUrl, // Now this variable actually exists
        isFree: isFree || false
      }
    });
    res.json({ message: "Chapter created successfully!", chapter });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create chapter" });
  }
};