const express = require('express');
const cors = require('cors');
const { MockWorkItemService } = require('./src/services/MockWorkItemService'); // Will require JS output if compiled, or use ts-node

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/work-items', async (req, res) => {
  const items = await MockWorkItemService.getAll();
  res.json(items);
});

app.patch('/api/work-items', async (req, res) => {
  const { id, status } = req.body;
  await MockWorkItemService.updateStatus(id, status);
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Mock backend running at http://localhost:${port}`);
});
