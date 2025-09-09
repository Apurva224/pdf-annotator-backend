const mongoose = require('mongoose'); const Schema = mongoose.Schema;
const highlightSchema = new Schema({ pdfUuid: { type: String, required: true }, userId: { type: Schema.Types.ObjectId, ref: 'User' }, pageNumber: Number, text: String, bbox: Object, createdAt: { type: Date, default: Date.now } });
module.exports = mongoose.model('Highlight', highlightSchema);
