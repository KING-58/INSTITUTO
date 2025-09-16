import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesosAcademicos } from './procesos-academicos';

describe('ProcesosAcademicos', () => {
  let component: ProcesosAcademicos;
  let fixture: ComponentFixture<ProcesosAcademicos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcesosAcademicos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcesosAcademicos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
