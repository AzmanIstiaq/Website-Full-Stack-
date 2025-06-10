import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source";
import cors from "cors";
import applicantRoutes from "./routes/applicant.routes";
import lecturerRoutes from "./routes/lecturer.routes";
import courseRoutes from "./routes/course.routes";
import applicationRoutes from "./routes/application.routes";
import commentRoutes from "./routes/comment.routes";
import authRoutes from "./routes/auth.routes";
import ratingRoutes from "./routes/rating.routes";

// this code is modeled using week8/activity1 Lab resource 'index.ts'

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());


app.use("/api", applicantRoutes);
app.use("/api", lecturerRoutes);
app.use("/api", courseRoutes);
app.use("/api", applicationRoutes);
app.use("/api", commentRoutes);
app.use("/api", authRoutes);
app.use("/api", ratingRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) =>
    console.log("Error during Data Source initialization:", error)
  );