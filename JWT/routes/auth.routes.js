import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model';
import verifyToken from '../middleware/auth.middleware';

const router=express.Router();

const SECRET_KEY = 'your_super_secret_key';

router.post('/register' , async(req , res) => {
    const {username,password} = req.body;
    try{
        const user=new User({username, password});
        await user.save();
        res.sendStatus(201).json({msg : 'User registered successfully!'});
    } catch(error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Username already exists.' });
        }
        res.status(500).json({ message: 'Error registering user.' });
    }
});

router.post('/login', async (req , res) => {
    const {username,password} = req.body;
    try {
        const user=new User.findOne({username});
        if (!user) {
            return res.sendStatus(403).json({msg :  'Invalid credentials.' });
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if (!isMatch) {
            return res.sendStatus(403).json({msg : 'Invalid credentials.'});
        }
        const payload={username: user.username};

        const token=jwt.sign(payload,SECRET_KEY,{expiresIn : '1h'});
        res.sendStatus(200).json({token});
    } catch (error) {
        res.sendStatus(500).json({msg : 'Internal Server Error'});
    }
});

router.get('/profile' , verifyToken ,(req, res) => {
    res.json({msg : `Welcome ${req.user.username}! This is a Proteced Route `});
})
export default router;