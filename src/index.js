import app from './gateway/server.js';
import { PORT } from './config/env.js';

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});