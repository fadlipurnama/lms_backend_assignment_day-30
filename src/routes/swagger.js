import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import spec from '../swagger/openapi.js';

const router = Router();

router.use('/api-docs', swaggerUi.serve);
router.get('/api-docs', swaggerUi.setup(spec, { customSiteTitle: 'LMS API Docs' }));

export default router;
