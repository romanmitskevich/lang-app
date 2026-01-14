import { Schema, model } from "mongoose";

const TopicSchema = new Schema({
    order: { type: Number, required: true },
    topic: { type: Object, required: true }
});

export default model("Topic", TopicSchema);