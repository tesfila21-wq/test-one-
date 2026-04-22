import express from 'express';
import { dbActions } from '../mockStore.ts';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.ts';

const router = express.Router();

// Public: Get all events
router.get('/', async (req, res) => {
  try {
    const events = await dbActions.event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching events' });
  }
});

// Admin: Create event
router.post('/', authenticate, authorize(['admin']), async (req: AuthRequest, res) => {
  try {
    const event = await dbActions.event.create({ ...req.body, organizer: req.user?.id });
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: 'Error creating event' });
  }
});

// Admin: Update event
router.put('/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const event = await dbActions.event.findByIdAndUpdate(req.params.id, req.body);
    res.json(event);
  } catch (error) {
    res.status(400).json({ message: 'Error updating event' });
  }
});

// Admin: Delete event
router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    await dbActions.event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting event' });
  }
});

export default router;
