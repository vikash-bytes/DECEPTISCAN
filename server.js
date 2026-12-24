import express from 'express';
import { fileURLToPath } from 'node:url';
import { analyze } from './analyze.js';

const app = express();
app.use(express.json({limit: '64kb'}));
app.post('/api/analyze', (req, res) => {
  try {
    const {text, preselected, hardToDecline} = req.body ?? {};
    res.json({findings: analyze(text, {preselected, hardToDecline})});
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    res.status(400).json({error: error.message});
  }
});
app.use(express.static(fileURLToPath(new URL('./dist/', import.meta.url))));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  res.status(error.status || 500).json({error: 'Could not read the submitted data.'});
});
app.listen(Number(process.env.PORT || 3001), process.env.HOST || '127.0.0.1');
