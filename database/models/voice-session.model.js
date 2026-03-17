import { model, Schema, models } from "mongoose";

const VoiceSessionSchema = new Schema(
  {
    clerkId: { type: String, required: true, index: true },
    bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
    startedAt: { type: Date, required: true, default: Date.now },
    endedAt: { type: Date },
    durationSeconds: { type: Number, default: 0, required: true },
    billingPeriodStart: { type: Date, required: true, index: true },
  },
  { timestamps: true }
);

// Indexes
VoiceSessionSchema.index({ clerkId: 1, billingPeriodStart: 1 });

// Model
const VoiceSession =
  models.VoiceSession || model("VoiceSession", VoiceSessionSchema);

export default VoiceSession;
