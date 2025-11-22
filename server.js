const express = require('express');
const app = express();
const userRoutes = require('./router/userRouter'); // 

const port = 3003;


app.use(express.json());


app.use('/api', userRoutes);

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${3003}`);
});
