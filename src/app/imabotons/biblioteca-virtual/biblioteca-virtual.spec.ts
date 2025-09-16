import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BibliotecaVirtual } from './biblioteca-virtual';

describe('BibliotecaVirtual', () => {
  let component: BibliotecaVirtual;
  let fixture: ComponentFixture<BibliotecaVirtual>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BibliotecaVirtual]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BibliotecaVirtual);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
