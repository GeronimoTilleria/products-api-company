import Product from '@/models/Product.js';
import { errorResponse, successResponse } from '@/utils/response.js';
import { productSchema, productUpdateSchema } from '@/validations/product.validation.js';

export const createProduct = async (req, res) => {
  try {
    const { error, value } = productSchema.validate(req.body, { abortEarly: false });

    if (error) {
      const validationErrors = error.details.map((err) => err.message);
      return errorResponse(res, 'Validación fallida', 400, validationErrors);
    }

    const newProduct = new Product(value);
    const productSaved = await newProduct.save();

    return successResponse(res, productSaved, 'Producto creado exitosamente', 201);
  } catch (error) {
    console.error('Error al crear producto:', error);
    return errorResponse(res);
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    return successResponse(res, products, 'Productos obtenidos correctamente');
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return errorResponse(res, 'Error al obtener productos');
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return errorResponse(res, 'Producto no encontrado', 404);
    return successResponse(res, product, 'Producto obtenido');
  } catch (error) {
    console.error('Error al obtener el producto:', error);
    return errorResponse(res, 'Error al obtener el producto', undefined, error);
  }
};

export const updateProductById = async (req, res) => {
  try {
    const { error, value } = productUpdateSchema.validate(req.body, { abortEarly: false });

    if (error) {
      const validationErrors = error.details.map((err) => err.message);
      return errorResponse(res, 'Validación fallida', 400, validationErrors);
    }

    const updatedProduct = await Product.findByIdAndUpdate(req.params.productId, value, {
      new: true,
    });

    if (!updatedProduct) {
      return errorResponse(res, 'Producto no encontrado', 404);
    }

    return successResponse(res, updatedProduct, 'Producto actualizado correctamente');
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    return errorResponse(res, 'Error al actualizar producto');
  }
};

export const deleteProductById = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.productId);
    console.log(deletedProduct);
    if (!deletedProduct) {
      return errorResponse(res, 'Producto no encontrado', 404);
    }

    return successResponse(res, deletedProduct, 'Producto eliminado correctamente');
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    return errorResponse(res, 'Error al eliminar producto', 500, error);
  }
};
