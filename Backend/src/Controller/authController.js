import jwt from 'jsonwebtoken';
import User from '../Model/user.js';
import bcrypt from 'bcryptjs';

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_KEY, { expiresIn: '1d' });
};

// Login (Works for both Admin and Employee; frontend redirects based on role)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

  const isMatch = await bcrypt.compare(password, user.password);

 if (!isMatch) {
  return res.status(401).json({ message: 'Invalid email or password' });
}


  const token = generateToken(user._id, user.role);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Optional: Run once to create your first Admin account, then delete or disable this route
export const registerFirstAdmin = async (req, res) => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin account already exists' });
    }

    const { name, email, password} = req.body;
    //hashing password
    const hashpassword=await bcrypt.hash(password,10)
    const admin = await User.create({ name, email, password:hashpassword, role: 'admin' });

    res.status(201).json({ success: true, message: 'Admin created', email: admin.email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};