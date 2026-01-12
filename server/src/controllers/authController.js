import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

// --- 1. SEND OTP ---
export const sendOtp = async (req, res) => {
  const { phone } = req.body;

  if (!phone || phone.length < 10) {
    return res.status(400).json({ error: "Invalid phone number" });
  }

  // Generate a random 6-digit code
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Set expiry (5 minutes from now)
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  try {
    // Save or Update OTP in Database
    await prisma.otp.upsert({
      where: { phone },
      update: { code: otpCode, expiresAt },
      create: { phone, code: otpCode, expiresAt },
    });

    // --- MOCK SMS (LOG TO CONSOLE) ---
    console.log(`\n🔑 MOCK SMS FOR ${phone}: [ ${otpCode} ]\n`);
    // ---------------------------------

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send OTP" });
  }
};

// --- 2. VERIFY OTP ---
export const verifyOtp = async (req, res) => {
  const { phone, code } = req.body;

  try {
    // Check if OTP exists and is valid
    const otpRecord = await prisma.otp.findUnique({ where: { phone } });

    if (!otpRecord) {
      return res.status(400).json({ error: "OTP not found. Request a new one." });
    }

    if (otpRecord.code !== code) {
      return res.status(400).json({ error: "Invalid OTP" });
    }

    if (new Date() > otpRecord.expiresAt) {
      return res.status(400).json({ error: "OTP expired" });
    }

    // OTP IS VALID! Now clean it up
    await prisma.otp.delete({ where: { phone } });

    // Find or Create User
    let user = await prisma.user.findUnique({ where: { phone } });

    if (!user) {
      // First time user? Create them!
      user = await prisma.user.create({
        data: { phone, role: "STUDENT" }
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { userId: user.id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '30d' }
    );

    res.json({ 
      message: "Login Successful", 
      token, 
      user: { id: user.id, phone: user.phone, role: user.role, isPremium: user.isPremium } 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Verification failed" });
  }
};