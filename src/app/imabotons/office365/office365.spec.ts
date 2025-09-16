import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Office365 } from './office365';

describe('Office365', () => {
  let component: Office365;
  let fixture: ComponentFixture<Office365>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Office365]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Office365);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
