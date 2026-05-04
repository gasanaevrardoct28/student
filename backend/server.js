const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/students", require("./routes/students"));
app.use("/teachers", require("./routes/teachers"));
app.use("/courses", require("./routes/courses"));
app.use("/grades", require("./routes/grades"));

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});