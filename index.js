const express = require('express');
const ticketController = require('./controllers/ticketController');
const app = express();

app.use(express.json());
app.post('/api/tickets', ticketController.postTicket);

app.listen(3001, () => console.log('MS Command activo en puerto 3001'));