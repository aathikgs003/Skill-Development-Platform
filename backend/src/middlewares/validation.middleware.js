import ApiError from '../utils/apiError.js';

const pickSource = (req, source) => {
  if (source === 'body') return req.body;
  if (source === 'query') return req.query;
  if (source === 'params') return req.params;
  return req.body;
};

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    try {
      if (!schema) return next();

      const data = pickSource(req, source);
      const { error, value } = schema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
        allowUnknown: false,
      });

      if (error) {
        const errors = error.details.map((d) => ({
          field: d.path.join('.'),
          message: d.message.replace(/['"]/g, ''),
        }));
        return next(new ApiError(422, 'Validation failed', errors));
      }

      // Replace the source with the cleaned value
      if (source === 'body') req.body = value;
      if (source === 'query') req.query = value;
      if (source === 'params') req.params = value;

      return next();
    } catch (err) {
      return next(err);
    }
  };
};

export default validate;