import crypto from 'crypto';
import User from '../Model/user.js';
import sendEmail from '../utils/sendEmails.js';
import bcrypt from 'bcryptjs';

export const addEmployee = async (req, res) => {
  try {
    const { name, email, department } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    // Generate a random 8-character temporary password
    const tempPassword = crypto.randomBytes(4).toString('hex');
   
    //hashing the password before saving in databse
    const hashpassword=await bcrypt.hash(password,10)

    // Create employee in MongoDB (password is hashed automatically by pre-save hook)
    const employee = await User.create({
      name,
      email,
      password:hashpassword,
      role: 'employee',
      department
    });

    // Send plain-text temporary password to the employee's Gmail
    await sendEmail({
      to: employee.email,
      subject: 'Your Staffing OS Account Credentials',
      html: `
        <h2>Welcome to the team, ${employee.name}!</h2>
        <p>Your employee account has been created by the administrator.</p>
        <p><strong>Login Email:</strong> ${employee.email}</p>
        <p><strong>Temporary Password:</strong> ${tempPassword}</p>
        <p>Please log in and change your password immediately.</p>
      `
    });

    res.status(201).json({
      success: true,
      message: `Employee created and credentials sent to ${employee.email}`,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};