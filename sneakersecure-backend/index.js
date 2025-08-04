const express = require("express");
const cors = require("cors");
const routes = require("./routes/routes"); // Adjust if your routes file is elsewhere

const app = express();

app.use(cors());            // Enable CORS so frontend can call backend
app.use(express.json());    // Parse JSON bodies

// Use all routes under /api path prefix
app.use("/api", routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
