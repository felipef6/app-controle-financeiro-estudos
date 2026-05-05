import '../src/config/env.js';
import { env } from '../src/config/env.js';
import { app } from './app.js'

app.listen(env.PORT);
