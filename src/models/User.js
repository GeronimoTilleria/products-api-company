import bcrypt from 'bcryptjs';
import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    username: {
      type: String,
      unique: true,
    },
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    roles: [
      {
        ref: 'Role',
        type: Schema.Types.ObjectId,
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

userSchema.statics.encryptPassword = async (password) => {
  if (typeof password !== 'string' || password.trim() === '') {
    throw new Error('La contraseña proporcionada no es válida');
  }

  // Genera una sal (salt) con un factor de costo de 10
  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);

  // Hashea la contraseña con la sal generada
  const hashedPassword = await bcrypt.hash(password, salt);

  return hashedPassword;
};

userSchema.statics.comparePassword = async (password, receivedPassword) => {
  return await bcrypt.compare(password, receivedPassword);
};

export default model('User', userSchema);
