import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Do not expose server/runtime metadata files as static assets
app.use((req, res, next) => {
  if (
    /^\/(server\.js|package(-lock)?\.json|metadata\.json|node_modules(\/|$)|\.)/.test(
      req.path
    )
  ) {
    return res.status(404).send('Not found');
  }
  return next();
});

app.use(
  express.static(__dirname, {
    extensions: ['html'],
    dotfiles: 'ignore',
  })
);

app.listen(PORT, HOST, () => {
  console.log(`Shim Shimma static server listening on http://${HOST}:${PORT}`);
});
