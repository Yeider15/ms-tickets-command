const db = require('../db/database');

const ticketRepository = {
    crear: async (ticketModel) => {
        const [nuevo] = await db('tickets').insert({
            titulo: ticketModel.titulo,
            descripcion: ticketModel.descripcion,
            metodo_notificacion: ticketModel.metodoNotificacion,
            destino: ticketModel.destino,
            consentimiento_notificacion: ticketModel.consentimiento
        }).returning('*');
        return nuevo;
    }
};
module.exports = ticketRepository;