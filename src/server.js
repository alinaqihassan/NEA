// adapted from https://dev.to/moibra/best-practices-for-structuring-an-expressjs-project-148i
const app = require('./app');
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});