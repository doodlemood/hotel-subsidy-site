import { appendIntakeRow } from '../lib/google-sheets.js';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default async function handler(req, res) {
  Object.entries(CORS_HEADERS).forEach(([key, value]) => res.setHeader(key, value));

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    if (!payload?.name || !payload?.phone || !payload?.email) {
      return res.status(400).json({ ok: false, error: 'Missing required contact fields.' });
    }

    await appendIntakeRow(payload);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Intake API error:', err);
    return res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to save inquiry.',
    });
  }
}
