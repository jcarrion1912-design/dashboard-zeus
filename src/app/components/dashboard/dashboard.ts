import { ChangeDetectorRef, Component, Inject, NgZone, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Estudiante } from '../../model/estudiante';
import { Solicitud } from '../../model/solicitud';
import { ApiService } from '../../services/api.service';
import { isPlatformBrowser } from '@angular/common';

import { Auth, signOut } from '@angular/fire/auth';
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  estudiante: Estudiante | null = null;
  solicitudActiva: Solicitud | null = null;
  historial: Solicitud[] = [];
  loading = true;
  saving = false;
  message = '';
  error = '';

  private estudianteId = '';

  constructor(
    private readonly apiService: ApiService,
    private readonly ngZone: NgZone,
    private readonly cdr: ChangeDetectorRef,
    private readonly auth: Auth, 
    private readonly router: Router,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  async ngOnInit(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      this.loading = false;
      return;
    }

      
  const user = this.auth.currentUser;
  if (!user?.email) {
    this.error = 'No hay sesión activa.';
    this.loading = false;
    return;
  }
  const estudiante = await this.apiService.getEstudiantePorEmail(user.email);
  if (!estudiante) {
    this.error = 'No se encontró el estudiante.';
    this.loading = false;
    return;
  }
  this.estudianteId = estudiante.id!;
  
    this.ngZone.run(() => {
      void this.cargarDatos();
    });
  }

  async onFotoSeleccionada(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];

    if (!archivo || !this.estudiante?.id) {
      return;
    }

    try {
      this.saving = true;
      this.error = '';
      await this.apiService.subirFotoPerfil(this.estudiante.id, archivo);
      await this.cargarDatos();
      this.message = 'Foto de perfil actualizada.';
    } catch (error) {
      console.error(error);
      this.error = 'No se pudo actualizar la foto de perfil.';
    } finally {
      this.saving = false;
      input.value = '';
    }
  }

  async nuevaSolicitud(): Promise<void> {
    try {
      this.saving = true;
      this.error = '';
      await this.apiService.crearSolicitud(this.estudianteId);
      await this.cargarDatos();
      this.message = 'Solicitud creada correctamente.';
    } catch (error) {
      console.error(error);
      this.error = 'No se pudo crear la solicitud.';
    } finally {
      this.saving = false;
    }
  }

  private async cargarDatos(): Promise<void> {
    try {
      this.loading = true;
      this.error = '';
      this.message = '';
      this.estudiante = await this.apiService.getEstudiante(this.estudianteId);
      this.solicitudActiva = await this.apiService.getSolicitudActiva(this.estudianteId);
      this.historial = await this.apiService.getHistorial(this.estudianteId);
    } catch (error) {
      console.error(error);
      this.error = 'No se pudieron cargar los datos desde Firebase.';
      this.estudiante = null;
      this.solicitudActiva = null;
      this.historial = [];
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }
    
  
async cerrarSesion(): Promise<void> {
  
  this.ngZone.run(async () => {
    try {
      console.log('Cerrando sesión...');
      await signOut(this.auth);
      console.log('Sesión cerrada, redirigiendo...');
      await this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      this.error = 'No se pudo cerrar sesión.';
    }
  });
}
}
