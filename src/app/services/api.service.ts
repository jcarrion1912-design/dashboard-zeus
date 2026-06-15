import { Injectable } from '@angular/core';
import {
  Firestore,
  doc, getDoc, collection,
  query, where, getDocs,
  addDoc, updateDoc
} from '@angular/fire/firestore';

import { Estudiante } from '../model/estudiante';
import { Solicitud } from '../model/solicitud';
import { Asesor } from '../model/asesor';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(
    private firestore: Firestore
  ) {}

  // =====================
  // ESTUDIANTES
  // =====================

  async getEstudiante(id: string): Promise<Estudiante | null> {
    const docRef = doc(this.firestore, 'estudiantes', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as Estudiante;
    }
    return null;
  }

  // =====================
  // SOLICITUDES
  // =====================

  async getSolicitudActiva(estudianteId: string): Promise<Solicitud | null> {
    const col = collection(this.firestore, 'solicitudes');
    const q = query(col, where('estudianteId', '==', estudianteId));
    const snap = await getDocs(q);
    const solicitudes = snap.docs
      .map(d => ({
        id: d.id,
        ...d.data(),
        fechaCreacion: d.data()['fechaCreacion']?.toDate()
      } as Solicitud))
      .filter(s => s.estado === 'pendiente' || s.estado === 'en_atencion')
      .sort((a, b) => {
        const aTime = a.fechaCreacion instanceof Date ? a.fechaCreacion.getTime() : 0;
        const bTime = b.fechaCreacion instanceof Date ? b.fechaCreacion.getTime() : 0;
        return bTime - aTime;
      });

    return solicitudes[0] ?? null;
  }

  async getHistorial(estudianteId: string): Promise<Solicitud[]> {
    const col = collection(this.firestore, 'solicitudes');
    const q = query(col, where('estudianteId', '==', estudianteId));
    const snap = await getDocs(q);
    return snap.docs
      .map(d => ({
        id: d.id,
        ...d.data(),
        fechaCreacion: d.data()['fechaCreacion']?.toDate()
      } as Solicitud))
      .sort((a, b) => {
        const aTime = a.fechaCreacion instanceof Date ? a.fechaCreacion.getTime() : 0;
        const bTime = b.fechaCreacion instanceof Date ? b.fechaCreacion.getTime() : 0;
        return bTime - aTime;
      });
  }

  async crearSolicitud(estudianteId: string): Promise<void> {
    const col = collection(this.firestore, 'solicitudes');
    await addDoc(col, {
      estudianteId,
      estado: 'pendiente',
      fechaCreacion: new Date(),
      asesorId: null,
      asesorNombre: null,
      tiempoEstimado: null
    });
  }

  async actualizarEstado(
    solicitudId: string,
    estado: 'pendiente' | 'en_atencion' | 'resuelto'
  ): Promise<void> {
    const docRef = doc(this.firestore, 'solicitudes', solicitudId);
    await updateDoc(docRef, { estado });
  }

  // =====================
  // ASESORES
  // =====================

  async getAsesores(): Promise<Asesor[]> {
    const col = collection(this.firestore, 'asesores');
    const snap = await getDocs(col);
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Asesor));
  }

  async asignarAsesor(solicitudId: string, asesor: Asesor): Promise<void> {
    const docRef = doc(this.firestore, 'solicitudes', solicitudId);
    await updateDoc(docRef, {
      asesorId: asesor.id,
      asesorNombre: asesor.nombre,
      estado: 'en_atencion'
    });
  }

  // =====================
  // FOTO DE PERFIL
  // =====================

  async subirFotoPerfil(estudianteId: string, archivo: File): Promise<void> {
  // Convertir y comprimir imagen a Base64
  const base64 = await this.comprimirImagen(archivo, 150, 150);
  
  // Guardar directo en Firestore
  const docRef = doc(this.firestore, 'estudiantes', estudianteId);
  await updateDoc(docRef, { fotoUrl: base64 });
}

private comprimirImagen(archivo: File, ancho: number, alto: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const img = new Image();
      img.src = e.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = ancho;
        canvas.height = alto;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, ancho, alto);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
    reader.readAsDataURL(archivo);
  });
}



  async getEstudiantePorEmail(email: string): Promise<Estudiante | null> {
  const col = collection(this.firestore, 'estudiantes');
  const q = query(col, where('email', '==', email));
  const snap = await getDocs(q);
  if (!snap.empty) {
    const d = snap.docs[0];
    return { id: d.id, ...d.data() } as Estudiante;
  }
  return null;
}
}
