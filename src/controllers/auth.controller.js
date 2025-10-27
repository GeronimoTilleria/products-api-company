import User from '@/models/User.js';
import jwt from 'jsonwebtoken';
import config from '@/config.js';
import {
  errorResponse,
  errorResponseAlt,
  successResponse,
  successResponseAlt,
} from '@/utils/response';
import Role from '@/models/Role';
import { existsByField } from '@/libs/validation';

export const signup = async (req, res) => {
  try {
    const { username, email, password, roles } = req.body;

    const existsByEmail = await existsByField(User, 'email', email);
    if (existsByEmail)
      return errorResponseAlt(res, { message: 'Email is already registered', statusCode: 400 });

    const existsByUsername = await existsByField(User, 'username', username);
    if (existsByUsername)
      return errorResponseAlt(res, { message: 'Username is already registered', statusCode: 400 });
    const hashedPassword = await User.encryptPassword(password);

    const newUser = new User({ username, email, password: hashedPassword });

    if (roles) {
      const foundRoles = await Role.find({ name: { $in: roles } });
      newUser.roles = foundRoles.map((role) => role._id);
    } else {
      const role = await Role.findOne({ name: 'user' });
      newUser.roles = [role._id];
    }

    const savedUser = await newUser.save();

    const token = jwt.sign({ id: savedUser._id }, config.SECRET, {
      expiresIn: 86400, // 24 hours
    });

    return successResponse(res, { user: newUser, token }, 'Usuario registrado');
  } catch (error) {
    console.error(error);
    return errorResponse(res, 'Error al registrar usuario', 500, error);
  }
};
export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userFound = await User.findOne({ email }).populate('roles');
    if (!userFound) return errorResponse(res, 'User not found', 400);

    const matchPassword = await User.comparePassword(password, userFound.password);
    if (!matchPassword) return errorResponse(res, 'Invalid password', 401, { token: null });
    const token = jwt.sign({ id: userFound._id }, config.SECRET, {
      expiresIn: 86400,
    });
    return successResponseAlt(res, {
      data: { userFound, token },
      message: 'User logging in',
      statusCode: 201,
    });
  } catch (error) {
    console.error('Error logging in: ', error);
    return errorResponseAlt(res, { message: 'Error logging in', errors: [error] });
  }
};
