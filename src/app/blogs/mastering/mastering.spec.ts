import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mastering } from './mastering';

describe('Mastering', () => {
  let component: Mastering;
  let fixture: ComponentFixture<Mastering>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mastering]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mastering);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
