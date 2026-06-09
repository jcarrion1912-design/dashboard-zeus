export interface Asesor {
  id: string;
  nombre: string;
  email: string;
  disponible: boolean;
  solicitudesActivas: number;
  fotoUrl?: string;
  especialidad?: string;
}