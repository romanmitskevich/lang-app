import { Schema, model } from "mongoose";

const UserSchema = new Schema({
    email: { type: String, unique: true, required: true },
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    isActivated: { type: Boolean, default: false },
    activationLink: { type: String },
    score: { type: Number, default: 0 },
    words: { type: Array, default: [] },
    role: { type: Number, default: 0 },
    banned: { type: Boolean, default: false },
    siteLang: { type: String, default: "en" },
    learnLang: { type: String, default: "ru" }
});

export default model("User", UserSchema);