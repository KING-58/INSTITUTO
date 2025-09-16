import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Imabotons } from './imabotons';

describe('Imabotons', () => {
  let component: Imabotons;
  let fixture: ComponentFixture<Imabotons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Imabotons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Imabotons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
