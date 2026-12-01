import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';

import { Cadastar } from './cadastar';

describe('Cadastar', () => {
  let component: Cadastar;
  let fixture: ComponentFixture<Cadastar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cadastar],
      providers: [
        provideRouter([]),
        { provide: ClienteService, useValue: {} },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cadastar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
