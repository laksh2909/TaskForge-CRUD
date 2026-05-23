import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '30d' });
};

const GUEST_EMAIL_DOMAIN = 'taskforge.com';

const createGuestIdentity = (deviceId) => {
  const safeHash = crypto.createHash('sha256').update(String(deviceId)).digest('hex').slice(0, 12);

  return {
    username: `guest-${safeHash}`,
    email: `guest-${safeHash}@${GUEST_EMAIL_DOMAIN}`
  };
};

const ensureGuestUser = async (deviceId) => {
  const existingGuest = await User.findOne({ guestDeviceId: deviceId });

  if (existingGuest) {
    return existingGuest;
  }

  const { username, email } = createGuestIdentity(deviceId);

  return User.create({
    username,
    email,
    password: crypto.randomBytes(24).toString('hex'),
    isGuest: true,
    guestDeviceId: deviceId
  });
};

// GUEST SESSION
export const guest = async (req, res) => {
  try {
    const requestedDeviceId = req.query.deviceId || req.body?.deviceId || req.headers['x-guest-device-id'];
    const deviceId = requestedDeviceId || crypto.randomUUID();
    const guestUser = await ensureGuestUser(deviceId);
    const token = generateToken(guestUser._id);

    res.status(200).json({
      message: 'Guest session ready',
      user: {
        id: guestUser._id,
        username: guestUser.username,
        email: guestUser.email,
        isGuest: guestUser.isGuest,
        guestDeviceId: guestUser.guestDeviceId
      },
      token,
      guestDeviceId: guestUser.guestDeviceId
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating guest session', error: error.message });
  }
};

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    const authToken = req.headers.authorization?.split(' ')[1];
    let guestUser = null;

    if (authToken) {
      try {
        const decoded = jwt.verify(authToken, JWT_SECRET);
        guestUser = await User.findById(decoded.userId).select('+password');
      } catch (error) {
        guestUser = null;
      }
    }

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    if (guestUser?.isGuest) {
      const existingUser = await User.findOne({
        $or: [{ email }, { username }],
        _id: { $ne: guestUser._id }
      });

      if (existingUser) {
        return res.status(400).json({
          message: existingUser.email === email ? 'Email already registered' : 'Username already taken'
        });
      }

      guestUser.username = username;
      guestUser.email = email;
      guestUser.password = password;
      guestUser.isGuest = false;
      guestUser.guestDeviceId = undefined;

      await guestUser.save();

      const upgradedToken = generateToken(guestUser._id);

      return res.status(200).json({
        message: 'Guest account upgraded successfully',
        user: {
          id: guestUser._id,
          username: guestUser.username,
          email: guestUser.email,
          isGuest: guestUser.isGuest,
          guestDeviceId: guestUser.guestDeviceId
        },
        token: upgradedToken
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: existingUser.email === email ? 'Email already registered' : 'Username already taken'
      });
    }

    // Create new user
    const newUser = new User({
      username,
      email,
      password
    });

    await newUser.save();

    // Generate token
    const token = generateToken(newUser._id);

    res.status(201).json({
      message: 'Signup successful',
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
      },
      token
    });
  } catch (error) {
    res.status(500).json({ message: 'Error during signup', error: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user by email and select password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await user.matchPassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      },
      token
    });
  } catch (error) {
    res.status(500).json({ message: 'Error during login', error: error.message });
  }
};

// GET Current User (protected route example)
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        isGuest: user.isGuest,
        guestDeviceId: user.guestDeviceId
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user', error: error.message });
  }
};
