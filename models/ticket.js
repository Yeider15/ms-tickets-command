class Ticket {
    constructor(titulo, descripcion, metodoNotificacion, destino, consentimiento_notificacion) {
        if (!titulo) throw new Error("El título no puede estar vacío");
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.metodoNotificacion = metodoNotificacion;
        this.destino = destino;
        this.consentimiento = consentimiento_notificacion || false;
    }
}
module.exports = Ticket;