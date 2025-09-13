import 'dotenv/config'; // automatically loads .env
import app from './app.js'; // include .ts extension

const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
