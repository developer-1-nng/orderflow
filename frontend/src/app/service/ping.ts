import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

export interface Ping {
  status: string;
  time: string;
}

@Service()
export class Ping {
  private readonly http = inject(HttpClient);

  ping(): Observable<Ping> {
    // Relative URL: the dev-server proxy forwards /api to Spring Boot, so no CORS is needed locally
    return this.http.get<Ping>(`${environment.apiBase}/ping`);
  }
}
