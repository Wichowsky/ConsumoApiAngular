import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Boton2 } from './boton2';

describe('Boton2', () => {
  let component: Boton2;
  let fixture: ComponentFixture<Boton2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Boton2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Boton2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
