/**
 * Save and share solution routes.
 *
 * POST /api/solutions     saves the input and result, returning an ID.
 * GET /api/solutions/:id  returns the solution for that ID.
 *
 * Errors are returned as JSON with an appropriate HTTP status.
 */

import { Router } from 'express';
import { saveSolution, getSolution } from '../store.js';

const router = Router();

router.post('/', (req, res) => {
  const { input, result } = req.body ?? {};
  if (!input) {
    return res
            .status(400) // Bad Request: input is missing
      .json({ error: '"input" is required — save the solver input you want to share.' });
  }

  const id = saveSolution(input, result ?? null);
    res.status(201).json({ id, shareUrl: `/s/${id}` }); // 201 Created
});

router.get('/:id', (req, res) => {
  const solution = getSolution(req.params.id);
  if (!solution) {
    return res.status(404).json({ error: 'No saved solution with that id.' });
  }
  res.json(solution);
});

export default router;