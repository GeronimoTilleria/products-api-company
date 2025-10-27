import Joi from 'joi';

export const productSchema = Joi.object({
  name: Joi.string().required().messages({
    'string.empty': 'El nombre es obligatorio',
    'any.required': 'El nombre es obligatorio',
  }),
  category: Joi.string().required().messages({
    'string.empty': 'La categoria es obligatoria',
    'any.required': 'La categoria es obligatoria',
  }),
  price: Joi.number().required().messages({
    'number.base': 'El precio debe ser un número',
    'any.required': 'El precio es obligatorio',
  }),
  imgURL: Joi.string().uri().optional().messages({
    'string.uri': 'La URL de la imagen no es válida',
  }),
});

export const productUpdateSchema = Joi.object({
  name: Joi.string().messages({
    'string.base': 'El nombre debe ser texto',
  }),
  category: Joi.string().messages({
    'string.base': 'La categoría debe ser texto',
  }),
  price: Joi.number().messages({
    'number.base': 'El precio debe ser un número',
  }),
  imgURL: Joi.string().uri().messages({
    'string.uri': 'La URL debe ser válida',
  }),
}).min(1); // Asegura que al menos haya un campo
