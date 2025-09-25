import { MockWorkItemService } from '../services/MockWorkItemService';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const items = await MockWorkItemService.getAll();
      res.status(200).json(items);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  } else if (req.method === 'PATCH') {
    const { id, status } = req.body;
    try {
      await MockWorkItemService.updateStatus(id, status);
      res.status(200).json({ success: true });
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  } else {
    res.status(405).end();
  }
}
