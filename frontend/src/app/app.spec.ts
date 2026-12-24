import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Ping } from './service/ping';
import { Subject } from 'rxjs';

describe('App', () => {
  let response: Subject<Ping>;

  beforeEach(async () => {
    response = new Subject<Ping>();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: Ping,
          useValue: { ping: () => response.asObservable() },
        },
      ],
    })
      .compileComponents();
  });

  it('shows loading until the response arrives, then renders the ping values', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[role="status"]')?.textContent).toContain('Loading ping status');

    response.next({ status: 'UP', time: '2026-12-24T09:00:00Z' });
    response.complete();
    await fixture.whenStable();

    expect(compiled.querySelector('[role="status"]')).toBeNull();
    expect(compiled.querySelector('dd')?.textContent).toBe('UP');
    expect(compiled.querySelectorAll('dd')[1]?.textContent).toBe('2026-12-24T09:00:00Z');
  });

  it('shows an error when the ping request fails', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    response.error(new Error('Request failed'));
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain('Unable to load ping status');
    expect(compiled.querySelector('[role="status"]')).toBeNull();
  });
});
