const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

const archaeologyRoute = require("./server/routes/archaeologyRoute");
const civilizationDataRoute =
    require("./server/routes/civilizationDataRoute");

app.use("/api/archaeology", archaeologyRoute);
app.use(
    "/api/civilizations",
    civilizationDataRoute
);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`
🏺 AI Archaeologist Server Running
🌍 PORT: ${PORT}
    `);
});