const express = require("express");
const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } = require("./routes/admin");
const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());

app.use("/user", userRouter);
app.use("/course", courseRouter);
app.use("/admin", adminRouter);

// Route Handlers

app.listen(PORT, () => console.log(`Server started on PORT:${PORT}`));
