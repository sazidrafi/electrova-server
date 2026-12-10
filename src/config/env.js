import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT || 8000,
  connection_string: process.env.MONGO_URI,
  expiresIn: process.env.JWT_EXPIRES_IN,
};
export default config;
