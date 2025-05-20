export class Notificacion {
  mensaje;
  usuario;
  reservaAsociada;
  fechaAlta;
  leida;
  fechaLeida;
  #id; // campo privado para el id

  constructor(mensaje, usuario, reservaAsociada) {
    this.mensaje = mensaje;
    this.usuario = usuario;
    this.reservaAsociada = reservaAsociada;
    this.fechaAlta = new Date();
    this.leida = false;
    this.fechaLeida = null;
  }

  // getter y setter para id
  get id() {
    return this.#id;
  }
  set id(value) {
    this.#id = value;
  }

  marcarComoLeida() {
    if (!this.leida) {
      this.fechaLeida = new Date();
      this.leida = true;
    } else {
      throw new Error("La notificacion ya fue leida");
    }
  }
}