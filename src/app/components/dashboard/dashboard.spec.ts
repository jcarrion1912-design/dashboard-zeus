import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  const apiServiceMock = {
    getEstudiante: vi.fn().mockResolvedValue({
      id: 'i20240',
      nombre: 'Juan Pérez García',
      carrera: 'Ingeniería de Sistemas',
      ciclo: 4,
      fotoUrl: 'https://i.pravatar.cc/150?img=8'
    }),
    getSolicitudActiva: vi.fn().mockResolvedValue(null),
    getHistorial: vi.fn().mockResolvedValue([]),
    crearSolicitud: vi.fn().mockResolvedValue(undefined),
    subirFotoPerfil: vi.fn().mockResolvedValue(undefined)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent, CommonModule],
      providers: [{ provide: ApiService, useValue: apiServiceMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
