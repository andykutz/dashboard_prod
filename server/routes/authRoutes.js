import express from 'express'
import {connectToDatabase} from '../lib/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post('/register', async (req, res) => {
    const {username, email, password} = req.body;
    try {
        const db = await connectToDatabase()
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
        if(rows.length > 0 ) {

            return res.status(409).json({message: "User already existed"});
        }
            const hashPassword = await bcrypt.hash(password, 10)
                await db.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
                    [username, email, hashPassword])

            return res.status(201).json({message:"User created successfully"});


    }catch(err) {
    console.error('Error in /register:', err)
    return res.status(500).json({ message: 'Server error' })
    }
})

router.post('/login', async (req, res) => {
    const {email, password} = req.body

    try {

        const db = await connectToDatabase()
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])

        if(rows.length === 0 ) {
            return res.status(404).json({message: "Invalid user"});
        }

        const user = rows[0]
        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch) {
            return res.status(401).json({message: "Wrong password"});
        }

        const token = jwt.sign({id: user.id}, process.env.JWT_KEY, {expiresIn: '1h'})
        return res.status(201).json({ token });

    }catch(err) {
        return res.status(500).json(err);
    }
})

/* const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers['authorization'].split(' ')[1];
        if(!token) {
            return res.status(403).json({message: "No token provided"})
        }
        //Verify token from env file
        const decoded = jwt.verify(token, process.env.JWT_KEY)
        req.userId = decoded.id;
        next()

    }catch(err) {
        return res.status(500).json({message: "server error verifying token"})
    }
} */

    const verifyToken = (req, res, next) => {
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
        return next()
    } catch (err) {
        console.error('Token verification error:', err)
        return res.status(401).json({ message: 'Unauthorized: invalid or expired token' })
    }
    }

router.get('/home', verifyToken, async (req, res) => {
    try {

        const db = await connectToDatabase()
        const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [req.userId])

        if(rows.length === 0 ) {
            return res.status(404).json({ message: "User not found" })
        } 

        return res.status(200).json({ user: rows[0] });
    }catch(err) {
        console.error('Error in /home route:', err)
        return res.status(500).json({ message: "Server error!!" })
    }
})


/* router.get('/checkToken', verifyToken, (req, res) => {
  try {
    return res.status(200).json({
      message: 'Token is valid',
      userId: req.userId
    });
  } catch (err) {
    console.error('Error in /checkToken:', err);
    return res.status(500).json({ message: 'Server error validating token' });
  }
});
 */

export default router;

