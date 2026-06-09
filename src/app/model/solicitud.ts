export interface Solicitud {
  id: string;
  estudianteId: string;
  asesorId?: string;
  asesorNombre?: string;
  estado: 'pendiente' | 'en_atencion' | 'resuelto';
  fechaCreacion: Date;
  fechaAtencion?: Date;
  tiempoEstimado?: number;
  descripcion?: string;
}