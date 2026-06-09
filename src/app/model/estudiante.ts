export interface Estudiante {
  id: string;
  nombre: string;
  carrera: string;
  ciclo: number;
  fotoUrl?: string;
  email?: string;
  telefono?: string;
  fechaRegistro?: Date;
}