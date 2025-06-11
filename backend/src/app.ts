import express from "express";
import applicantRoutes from "./routes/applicant.routes";
import lecturerRoutes from "./routes/lecturer.routes";
import courseRoutes from "./routes/course.routes";
import applicationRoutes from "./routes/application.routes";
import commentRoutes from "./routes/comment.routes";
import authRoutes from "./routes/auth.routes";
import ratingRoutes from "./routes/rating.routes";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", applicantRoutes);
app.use("/api", lecturerRoutes);
app.use("/api", courseRoutes);
app.use("/api", applicationRoutes);
app.use("/api", commentRoutes);
app.use("/api", authRoutes);
app.use("/api", ratingRoutes);

export default app;