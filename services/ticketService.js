const Ticket = require("../models/ticket");
const ticketRepository = require("../repositories/ticketRepository");

const ticketService = {
  registrar: async (titulo, descripcion, estrategia, metodo, destino, consentimiento) => {
    const nuevoTicket = new Ticket(titulo, descripcion, metodo, destino, consentimiento);
    const ticketGuardado = await ticketRepository.crear(nuevoTicket);

    if (estrategia && destino && consentimiento) {
      estrategia.enviar(destino);
    } else {
      console.log(`[ÉTICA] Notificación omitida para ticket ${ticketGuardado.id}. Sin consentimiento o datos.`);
    }

    return ticketGuardado;
  }
};
module.exports = ticketService;