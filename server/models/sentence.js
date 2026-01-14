import { Schema, model } from "mongoose";

const SentenceSchema = new Schema({
    en: { type: String, required: true },
    ru: { type: String, required: true },
    de: { type: String, required: true },
    pl: { type: String, required: true },
    difficulty: { type: Number, required: true }
});

export default model("Sentence", SentenceSchema);