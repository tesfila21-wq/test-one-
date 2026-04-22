import express from 'express';
import { dbActions } from '../mockStore.ts';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.ts';

const router = express.Router();

// User: Apply for event
router.post('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const existing = await dbActions.application.findOne({ userId: req.user?.id, eventId: req.body.eventId });
    if (existing) return res.status(400).json({ message: 'Already applied' });

    const application = await dbActions.application.create({ ...req.body, userId: req.user?.id });
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: 'Error submitting application' });
  }
});

// User: View own applications
router.get('/my', authenticate, async (req: AuthRequest, res) => {
  try {
    const applications = await dbActions.application.find({ userId: req.user?.id });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Admin: View all applications
router.get('/all', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const applications = await dbActions.application.find();
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Admin: Update status
router.patch('/:id/status', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const application = await dbActions.application.findByIdAndUpdate(req.params.id, { status: req.body.status });
    res.json(application);
  } catch (error) {
    res.status(400).json({ message: 'Error updating status' });
  }
});

export default router;
