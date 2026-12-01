import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ClienteService } from './cliente.service';

describe('ClienteService', () => {
  let service: ClienteService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ClienteService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve the registered clients from the local API', () => {
    service.listar().subscribe((clientes) => {
      expect(clientes).toEqual([{ id: 1, nome: 'João', email: 'joao@email.com' }]);
    });

    const request = http.expectOne('http://localhost:3001/usuarios');
    expect(request.request.method).toBe('GET');
    request.flush([{ id: 1, nome: 'João', email: 'joao@email.com' }]);
  });
});
