import { Schema, model } from "mongoose";

const WordSchema = new Schema({
    en: { type: String, required: true },
    ru: { type: String, required: true },
    de: { type: String, required: true },
    pl: { type: String, required: true },
    topic: { type: Number, required: true },
    wordClass: { type: Number, required: true },
    difficulty: { type: Number, required: true }
});

export default model("Word", WordSchema);