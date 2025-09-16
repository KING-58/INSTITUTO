import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoletaNotas } from './boleta-notas';

describe('BoletaNotas', () => {
  let component: BoletaNotas;
  let fixture: ComponentFixture<BoletaNotas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoletaNotas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BoletaNotas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
