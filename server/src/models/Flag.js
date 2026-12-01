import mongoose from 'mongoose'
import { datedOptions } from '../utils/schema.js'

export const flagReasons = ['spam', 'abuse', 'inappropriate', 'misleading', 'other']

const ref = { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }

const flagSchema = new mongoose.Schema(
  {
    reporter: ref,
    target: { ...ref, index: true },
    post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
    reply: { type: mongoose.Schema.Types.ObjectId },
    reason: { type: String, enum: flagReasons, required: true },
    details: { type: String, trim: true, maxlength: 500, default: '' },
    status: { type: String, default: 'Open' },
  },
  datedOptions
)

flagSchema.index({ reporter: 1, target: 1, post: 1, reply: 1 })

export default mongoose.model('Flag', flagSchema)
