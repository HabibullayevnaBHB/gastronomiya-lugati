import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/sectionModel.js'

const router = express.Router()

router.post('/login', async (req, res) => {
	const { username, password } = req.body
	const user = await User.findOne({ username, password })
	if (!user) return res.status(401).json({ message: 'Invalid credentials' })

	const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET)
	res.json({ token })
})

router.post('/register', async (req, res) => {
	const newUser = await User.create(req.body)
	res.json(newUser)
})

export default router
