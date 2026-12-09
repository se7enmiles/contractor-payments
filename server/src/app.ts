import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { pool } from './db';
import { summarize, SUPPORTED_CURRENCIES, toUsd } from './currency';
import { validateContractor, validatePayment } from './validate';

export const app = express();
app.use(cors());
app.use(express.json());

type Handler = (req: Request, res: Response) => Promise<unknown>;
const wrap = (fn: Handler) => (req: Request, res: Response, next: NextFunction) =>
  fn(req, res).catch(next);

app.get('/api/currencies', (_req, res) => {
  res.json(SUPPORTED_CURRENCIES);
});

app.get('/api/contractors', wrap(async (_req, res) => {
  const { rows } = await pool.query('SELECT id, name, country, currency FROM contractors ORDER BY name');
  res.json(rows);
}));

app.post('/api/contractors', wrap(async (req, res) => {
  const v = validateContractor(req.body);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const { name, country, currency } = v.value;
  const { rows } = await pool.query(
    'INSERT INTO contractors (name, country, currency) VALUES ($1, $2, $3) RETURNING id, name, country, currency',
    [name, country, currency],
  );
  res.status(201).json(rows[0]);
}));

app.get('/api/payments', wrap(async (_req, res) => {
  const { rows } = await pool.query(`
    SELECT p.id, p.contractor_id AS "contractorId", c.name AS "contractorName",
           p.amount::float AS amount, p.currency, to_char(p.due_date, 'YYYY-MM-DD') AS "dueDate", p.status
    FROM payments p JOIN contractors c ON c.id = p.contractor_id
    ORDER BY p.due_date, p.id`);
  res.json(rows.map((r) => ({ ...r, amountUsd: toUsd(r.amount, r.currency) })));
}));

app.post('/api/payments', wrap(async (req, res) => {
  const v = validatePayment(req.body);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const { contractorId, amount, currency, dueDate } = v.value;
  const exists = await pool.query('SELECT 1 FROM contractors WHERE id = $1', [contractorId]);
  if (exists.rowCount === 0) return res.status(404).json({ error: 'Contractor not found' });
  const { rows } = await pool.query(
    'INSERT INTO payments (contractor_id, amount, currency, due_date) VALUES ($1, $2, $3, $4) RETURNING id',
    [contractorId, amount, currency, dueDate],
  );
  res.status(201).json(rows[0]);
}));

app.patch('/api/payments/:id/status', wrap(async (req, res) => {
  const status = req.body?.status;
  if (status !== 'pending' && status !== 'paid') return res.status(400).json({ error: 'Invalid status' });
  const { rowCount } = await pool.query('UPDATE payments SET status = $1 WHERE id = $2', [status, Number(req.params.id)]);
  if (rowCount === 0) return res.status(404).json({ error: 'Payment not found' });
  res.json({ id: Number(req.params.id), status });
}));

app.get('/api/summary', wrap(async (_req, res) => {
  const { rows } = await pool.query('SELECT amount::float AS amount, currency, status FROM payments');
  res.json(summarize(rows));
}));

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});
