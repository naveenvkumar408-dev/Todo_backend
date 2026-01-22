import express from 'express';
import { getAllTask,createTask,completed,unCompleted } from "../controllers/allTaskControllers.js";

const router = express.Router();

router.get('/',getAllTask);
router.post('/',createTask);
router.put('/:id/completed',completed);
router.put('/:id/uncompleted',unCompleted);

export default router;