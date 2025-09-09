const mongoose = require('mongoose'); const Schema = mongoose.Schema;
const pdfSchema = new Schema({ uuid: { type: String, unique: true, required: true }, filename: String, originalName: String, userId: { type: Schema.Types.ObjectId, ref: 'User' }, uploadedAt: { type: Date, default: Date.now } });
module.exports = mongoose.model('PDF', pdfSchema);
