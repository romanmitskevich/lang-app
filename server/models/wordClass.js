import { Schema, model } from "mongoose";

const WordClassSchema = new Schema({
    order: { type: Number, required: true },
    wordClass: { type: Object, required: true }
});

export default model("WordClass", WordClassSchema);