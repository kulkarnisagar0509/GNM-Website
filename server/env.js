// Load environment variables before any module that reads process.env (mail.js
// builds the nodemailer transporter at import time). Imported first by index.js.
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });