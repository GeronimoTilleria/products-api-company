/**
 * Verifica si ya existe un documento con un campo específico.
 *
 * @param {Model} model - El modelo de Mongoose (ej: User)
 * @param {string} field - El nombre del campo a verificar (ej: 'email')
 * @param {string} value - El valor del campo (ej: 'correo@ejemplo.com')
 * @returns {Promise<boolean>} - true si ya existe, false si no
 */

export const existsByField = async (model, field, value) => {
  const query = {};
  query[field] = value;

  const found = await model.findOne(query);
  return Boolean(found);
};
