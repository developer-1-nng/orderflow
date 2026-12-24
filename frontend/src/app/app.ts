import { Component, inject, OnInit, signal } from '@angular/core';
import { Ping } from './service/ping';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly pingService = inject(Ping);
  readonly ping = signal<Ping | null>(null);
  readonly loading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.pingService
      .ping()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => this.ping.set(response),
        error: () => this.errorMessage.set('Unable to load ping status.'),
      });
  }
}
