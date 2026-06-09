import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Estudiante } from '../../model/estudiante';
import { Solicitud } from '../../model/solicitud';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  estudiante: Estudiante = {
    id: 'i20240',
    nombre: 'Juan Pérez García',
    carrera: 'Ingeniería de Sistemas',
    ciclo: 4,
    fotoUrl: 'https://i.pravatar.cc/150?img=8'
  };

  solicitudActiva: Solicitud = {
    id: '001',
    estudianteId: 'i20240',
    asesorNombre: 'Prof. García',
    estado: 'en_atencion',
    fechaCreacion: new Date(),
    tiempoEstimado: 15
  };

  historial: Solicitud[] = [
    { id: '001', estudianteId: 'i20240', asesorNombre: 'Prof. García', estado: 'en_atencion', fechaCreacion: new Date() },
    { id: '002', estudianteId: 'i20240', asesorNombre: 'Prof. López', estado: 'resuelto', fechaCreacion: new Date('2026-06-01') },
    { id: '003', estudianteId: 'i20240', asesorNombre: 'Prof. Torres', estado: 'resuelto', fechaCreacion: new Date('2026-05-20') }
  ];

  ngOnInit(): void {}

  onFotoSeleccionada(event: Event): void {}

  nuevaSolicitud(): void {
    alert('Nueva solicitud creada');
  }
}