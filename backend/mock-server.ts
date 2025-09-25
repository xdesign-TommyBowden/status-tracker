
import express = require('express');
import cors = require('cors');
import { MockWorkItemService } from './src/services/MockWorkItemService';
import { Request, Response } from 'express';

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/work-items', async (req: Request, res: Response) => {
  const items = await MockWorkItemService.getAll();
  res.json(items);
});

app.patch('/api/work-items', async (req: Request, res: Response) => {
  const { id, status } = req.body;
  await MockWorkItemService.updateStatus(id, status);
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Mock backend running at http://localhost:${port}`);
});
