import Flag, { flagReasons } from '../models/Flag.js'
import Post from '../models/Post.js'
import User from '../models/User.js'
import AppError from '../utils/AppError.js'
import asyncHandler from '../utils/asyncHandler.js'
import { pick } from '../utils/fields.js'
import { text } from '../utils/text.js'

export const createFlag = asyncHandler(async (req, res) => {
  const reason = pick(req.body.reason, flagReasons, 'Choose a reason')
  const details = text(req.body.details).trim().slice(0, 500)
  let target = text(req.body.userId)
  let post = null
  let reply = null

  if (req.body.postId) {
    const found = await Post.findById(text(req.body.postId))
    if (!found) throw new AppError('Post not found', 404)
    post = found._id
    target = String(found.author)

    if (req.body.replyId) {
      const item = found.replies.id(text(req.body.replyId))
      if (!item) throw new AppError('Reply not found', 404)
      reply = item._id
      target = String(item.author)
    }
  }

  if (!target) throw new AppError('Nothing to report')
  if (target === req.user.id) throw new AppError('You cannot report yourself')
  if (!(await User.exists({ _id: target }))) throw new AppError('Member not found', 404)

  const same = { reporter: req.user._id, target, post, reply }
  if (await Flag.exists(same)) throw new AppError('You have already reported this', 409)

  await Flag.create({ ...same, reason, details })
  res.status(201).json({ reported: true })
})
