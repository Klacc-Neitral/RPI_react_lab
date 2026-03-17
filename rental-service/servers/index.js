import express from 'express';
import * as dotenv from 'dotenv';
import sequelize from './config/database.js';
import cors from 'cors';
import router from './routes/index.js';
import errorMiddleware from './middleware/ErrorHandlingMiddleware.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { Offer } from './models/offer.js';
import { User }  from './models/user.js';
import { Review } from './models/review.js';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';




dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename);
app.use(cors());
app.use(express.json());
app.use('/static', express.static(path.resolve(__dirname,'static')));
app.use('/',router);
app.use(errorMiddleware);
const swaggerDocument = YAML.load('./docs/swagger.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/',(req, res)=> {
    res.status(200).json({message: 'Ага'})
});



const PORT = process.env.PORT || 5000;


const start = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        app.listen(PORT,() => console.log(`Сервер запущен на порте ${PORT}`));
    } catch(e) {
        console.log(e);
    }
};

start();
