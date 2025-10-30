import { Router, Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import { getDb } from '../db/mongo';
import { accountPayloadSchema } from '../schemas/accountPayloadSchema';
import { accountSchema } from '../schemas/accountSchema';
import { validate } from '../middleware/validate';

const router = Router();

// Create
router.post(
  '/accounts',
  validate(accountPayloadSchema),
  async (req: Request, res: Response) => {
    // Don't allow updatedAt in create payload
    if ('updatedAt' in req.body) {
      return res.status(400).json({
        errors: [{ message: 'updatedAt should not be provided when creating.' }],
      });
    }
    const now = new Date();
    const doc = {
      ...req.body,
      createdAt: now,
      updatedAt: now,
    };
    // Validate final doc
    const parsed = accountSchema.safeParse(doc);
    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.errors });
    }
    const db = await getDb();
    const result = await db.collection('accounts').insertOne(parsed.data);
    return res.status(201).json(parsed.data);
  }
);

// Update
router.put(
  '/accounts/:id',
  validate(accountPayloadSchema),
  async (req: Request, res: Response) => {
    // Don't allow createdAt in update payload
    if ('createdAt' in req.body) {
      return res.status(400).json({
        errors: [{ message: 'createdAt should not be provided when updating.' }],
      });
    }
    const now = new Date();
    const db = await getDb();
    const id = req.params.id;
    // Fetch existing
    const existing = await db.collection('accounts').findOne({ _id: new ObjectId(id) });
    if (!existing) {
      return res.status(404).json({ message: 'Account not found' });
    }
    const updated = {
      ...existing,
      ...req.body,
      updatedAt: now,
    };
    // Validate updated doc
    const parsed = accountSchema.safeParse(updated);
    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.errors });
    }
    await db.collection('accounts').updateOne(
      { _id: new ObjectId(id) },
      { $set: { name: req.body.name, scope: req.body.scope, updatedAt: now } }
    );
    return res.status(200).json(parsed.data);
  }
);

// Get Stats
router.get('/accounts/stats', async (req: Request, res: Response) => {
  const db = await getDb();
  const pipeline = [
    {
      $group: {
        _id: '$scope',
        count: { $sum: 1 },
      },
    },
  ];
  const counts = await db.collection('accounts').aggregate(pipeline).toArray();
  const stats = {
    accounts: 0,
    prospects: 0,
    children: 0,
  };
  for (const stat of counts) {
    if (stat._id === 'account') stats.accounts = stat.count;
    if (stat._id === 'prospect') stats.prospects = stat.count;
    if (stat._id === 'child') stats.children = stat.count;
  }
  return res.json(stats);
});

export default router;
