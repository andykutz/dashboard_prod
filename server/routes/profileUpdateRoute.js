/* import multer from 'multer'
import path from 'path'
import express from 'express'
import { connectToDatabase } from '../lib/db.js'
import jwt from 'jsonwebtoken'


const router = express.Router()

// configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/profile') // folder where files will be stored
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  },
})

const upload = multer({ storage })

// update profile
router.put('/', verifyToken, upload.single('profile_pic'), async (req, res) => {
  try {
    const db = await connectToDatabase()
    const { username, email } = req.body
    let profilePicUrl = null

    if (req.file) {
      profilePicUrl = `/uploads/profile/${req.file.filename}` // severable URL
    }

    await db.query(
      'UPDATE users SET username = ?, email = ?, profile_pic = ? WHERE id = ?',
      [username, email, profilePicUrl, req.userId]
    )

    return res.status(200).json({ message: 'Profile updated successfully' })
  } catch (err) {
    console.error('Error updating profile:', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// get profile
router.get('/', verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query(
      'SELECT id, username, email, profile_pic FROM users WHERE id = ?',
      [req.userId]
    )

    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: "User not found" })
    }

    
    return res.status(200).json({ user: rows[0] })
  } catch (err) {
    console.error('Error fetching profile:', err)
    return res.status(500).json({ message: "Server error" })
  }
})

export default router
 */

import multer from 'multer'
import path from 'path'
import express from 'express'
import { connectToDatabase } from '../lib/db.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

// === Middleware to verify token ===
export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader) {
      return res.status(403).json({ message: 'No token provided' })
    }

    const parts = authHeader.split(' ')
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(400).json({ message: 'Invalid Authorization header format' })
    }

    const token = parts[1]
    const decoded = jwt.verify(token, process.env.JWT_KEY)
    req.userId = decoded.id
    next()
  } catch (err) {
    console.error('Token verification error:', err)
    return res.status(401).json({ message: 'Unauthorized: invalid or expired token' })
  }
}

// === Multer setup for profile pictures ===
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/profile')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  },
})

const upload = multer({ storage })

// === Update profile ===
router.put('/', verifyToken, upload.single('profile_pic'), async (req, res) => {
  try {
    const db = await connectToDatabase()
    const { username, email } = req.body
    let profilePicUrl = null

    if (req.file) {
      profilePicUrl = `/uploads/profile/${req.file.filename}` // URL accessible via server
    }
 else {
      // Keep the old profile picture if no new one is uploaded
      const [rows] = await db.query('SELECT profile_pic FROM users WHERE id = ?', [req.userId])
      profilePicUrl = rows[0].profile_pic
 }

    await db.query(
      'UPDATE users SET username = ?, email = ?, profile_pic = ? WHERE id = ?',
      [username, email, profilePicUrl, req.userId]
    )

    return res.status(200).json({ message: 'Profile updated successfully' })
  } catch (err) {
    console.error('Error updating profile:', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// === Get profile ===
router.get('/', verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query(
      'SELECT id, username, email, profile_pic FROM users WHERE id = ?',
      [req.userId]
    )

    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: 'User not found' })
    }

    return res.status(200).json({ user: rows[0] })
  } catch (err) {
    console.error('Error fetching profile:', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

export default router
