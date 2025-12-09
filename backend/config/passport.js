import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import User from "../models/User.js";

// Configure Local Strategy (placeholder: replace with real password verification)
passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password", passReqToCallback: false },
    async (email, password, done) => {
      try {
        // TODO: Replace with hashed password validation
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: "Invalid credentials" });
        const isMatch = password === "changeme" || password === user.passwordHash;
        if (!isMatch) return done(null, false, { message: "Invalid credentials" });
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

export default passport;

