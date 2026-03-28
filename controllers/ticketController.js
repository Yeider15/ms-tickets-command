const ticketService = require('../services/ticketService');
const { WhatsAppStrategy, SMSStrategy, EmailStrategy } = require('../strategies/notificacionStrategy');

const ticketController = {
  postTicket: async (req, res) => {
    try {
      const { titulo, descripcion, metodoNotificacion, destino, consentimiento_notificacion } = req.body;
      
      let estrategia;
      switch (metodoNotificacion) {
        case 'sms': estrategia = new SMSStrategy(); break;
        case 'email': estrategia = new EmailStrategy(); break;
        case 'whatsapp': estrategia = new WhatsAppStrategy(); break;
        default: estrategia = null; break;
      }

      const ticket = await ticketService.registrar(
        titulo, descripcion, estrategia, metodoNotificacion, destino, consentimiento_notificacion
      );
      res.status(201).json({ mensaje: "Ticket registrado con éxito", id: ticket.id });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
module.exports = ticketController;