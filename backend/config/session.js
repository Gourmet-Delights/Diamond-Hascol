import MongoStore from "connect-mongo";
import dotenv from "dotenv";
import session from "express-session";

dotenv.config();

const sessionConfig = {
  secret: process.env.SESSION_SECRET || "diamond-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 2 // 2 hours
  },
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI || "mongodb://localhost:27017/diamond",
    collectionName: "sessions"
  })
};

export default sessionConfig;

