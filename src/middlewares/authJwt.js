import jwt from 'jsonwebtoken';
import config from '@/config';
import User from '@/models/User';
import { errorResponseAlt } from '@/utils/response';

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers['x-access-token'];

    if (!token) {
      return errorResponseAlt(res, {
        message: 'No token provided',
        statusCode: 403,
      });
    }

    // Verificamos y decodificamos el token
    const decoded = jwt.verify(token, config.SECRET);
    req.userId = decoded.id;

    // Buscamos al usuario y omitimos la contraseña
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return errorResponseAlt(res, {
        message: 'User not found',
        statusCode: 404,
      });
    }

    next();
  } catch (error) {
    console.error('Error verifying token:', error);

    if (error.name === 'TokenExpiredError') {
      return errorResponseAlt(res, {
        message: 'Expired token',
        statusCode: 401,
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return errorResponseAlt(res, {
        message: 'Invalid token',
        statusCode: 401,
      });
    }

    return errorResponseAlt(res, {
      message: 'Error authenticating token',
      statusCode: 500,
      error,
    });
  }
};

export const isModerator = async (req, res, next) => {};

export const isAdmin = async (req, res, next) => {};
