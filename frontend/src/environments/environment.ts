// frontend/src/environments/environment.ts
export const environment = {
  apiBase: '/api', // dev: proxied to :8080 by proxy.conf.json; Docker: proxied by nginx
  keycloakUrl: 'http://localhost:8081', // used from Phase 3
  keycloakRealm: 'orderflow',
  keycloakClientId: 'orderflow-web',
};
