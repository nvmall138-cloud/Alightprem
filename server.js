import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.json({
    name: "Alight Prem API",
    status: "ONLINE"
  });
});

app.get("/api/status", (req, res) => {
  res.status(200).json({
    ok: true,
    status: "ONLINE",
    service: "Alight Prem API"
  });
});

// This endpoint validates an email format only.
// It does not sign users in or activate any subscription.
app.post("/api/email", (req, res) => {
  const { email } = req.body ?? {};

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)
  ) {
    return res.status(400).json({
      ok: false,
      message: "Email tidak valid"
    });
  }

  return res.json({
    ok: true,
    message: "Format email valid"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Alight Prem API running on port ${PORT}`);
});
