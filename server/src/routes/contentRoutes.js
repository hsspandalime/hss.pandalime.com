import express from 'express';
import { getSubjects, createChapter, getSubjectById, getChapterById } from '../controllers/contentController.js';

const router = express.Router();

router.get('/subjects', getSubjects); // Public: anyone can see subjects
router.post('/chapters', createChapter); // Admin only (we will secure this later)
router.get('/subjects/:id', getSubjectById); // Public: anyone can see a subject and its chapters
router.get('/chapters/:id', getChapterById);

export default router;