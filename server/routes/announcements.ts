import express from 'express';
import { dbActions } from '../mockStore.ts';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.ts';

const router = express.Router();

// Public: Get all announcements
router.get('/', async (req, res) => {
  try {
    const announcements = await dbActions.announcement.find();
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching announcements' });
  }
});

// Admin: Create announcement
router.post('/', authenticate, authorize(['admin']), async (req: AuthRequest, res) => {
  try {
    const announcement = await dbActions.announcement.create({ ...req.body, author: req.user?.id });
    res.status(201).json(announcement);
  } catch (error) {
    res.status(400).json({ message: 'Error creating announcement' });
  }
});

// Admin: Delete announcement
router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    await dbActions.announcement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting announcement' });
  }
});

export default router;
