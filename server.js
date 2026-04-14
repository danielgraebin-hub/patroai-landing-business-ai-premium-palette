
const express = require('express');
const path = require('path');
const app = express();
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));
app.get('/', (_req, res) => res.redirect('/pt/'));
app.listen(process.env.PORT || 3000, () => {
  console.log('PatroAI landing running');
});
