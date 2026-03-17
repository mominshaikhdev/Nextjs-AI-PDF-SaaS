import { model, Schema, models } from "mongoose";

const BookSegmentSchema = new Schema(
  {
    clerkId: { type: String, required: true },
    bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true, index: true },
    content: { type: String, required: true },
    segmentIndex: { type: Number, required: true, index: true },
    pageNumber: { type: Number, index: true },
    wordCount: { type: Number, required: true },
  },
  { timestamps: true }
);

// Indexes
BookSegmentSchema.index({ bookId: 1, segmentIndex: 1 }, { unique: true });
BookSegmentSchema.index({ bookId: 1, pageNumber: 1 });
BookSegmentSchema.index({ bookId: 1, content: "text" });

// Model
const BookSegment = models.BookSegment || model("BookSegment", BookSegmentSchema);

export default BookSegment;
