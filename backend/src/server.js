import express from 'express';
import path from 'path';
import {ENV} from './config/env.js';

const app = express();

const _dirname = path.resolve();

// Make app ready for deployment
if (ENV.NODE_ENV === 'production') {
  app.use(express.static(path.join(_dirname, '../admin/dist')))

  app.get('/{*any}', (req, res) => {
    res.sendFile(path.join(_dirname, '../admin/dist/index.html'));
  });
}


app.listen(ENV.PORT, () => {
  console.log('Server is running on port 3000.');
});

app.get('/api/health', (req, res) => {
  res.status(200).json({message:"success."});
});