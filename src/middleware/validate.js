import { ZodError } from 'zod';

/**
 * validate(schema, target?)
 * target: 'body' | 'query' | 'params' — defaults to 'body'
 *
 * Usage:
 *   router.post('/foo', validate(MySchema), handler)
 *   router.get('/foo', validate(QuerySchema, 'query'), handler)
 */
export function validate(schema, target = 'body') {
  return (req, res, next) => {
    try {
      const parsed = schema.parse(req[target]);
      req[target] = parsed; // replace with coerced/stripped version
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return res.status(422).json({
          error: 'Validation failed',
          issues: err.errors.map((e) => ({
            path: e.path.join('.'),
            message: e.message,
          })),
        });
      }
      next(err);
    }
  };
}
