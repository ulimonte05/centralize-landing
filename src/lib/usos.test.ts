import { describe, expect, it } from 'vitest';
import { USOS, seoTitle } from './usos';
import { ORDEN_PLAN } from './pedidos';
import guias from '../data/guias.json';
import casos from '../data/casos.json';

describe('páginas SEO', () => {
  it('hay una página /usos por cada pedido del plan, sin repetir', () => {
    expect(USOS.map(u => u.id).sort()).toEqual([...ORDEN_PLAN].sort());
    expect(new Set(USOS.map(u => u.slug)).size).toBe(USOS.length);
  });
  it('títulos y descripciones entran en el snippet de Google', () => {
    for (const u of USOS) {
      expect(seoTitle(u.titulo).length, u.slug).toBeLessThanOrEqual(60);
      expect(u.descripcion.length, u.slug).toBeLessThanOrEqual(160);
    }
    for (const g of guias) {
      expect(seoTitle(g.seo_titulo).length, g.slug).toBeLessThanOrEqual(60);
      expect(g.descripcion.length, g.slug).toBeLessThanOrEqual(160);
    }
    for (const c of casos) {
      expect(seoTitle(c.seo_titulo).length, c.slug).toBeLessThanOrEqual(60);
      expect(c.seo_descripcion.length, c.slug).toBeLessThanOrEqual(160);
    }
  });
  it('seoTitle agrega la marca solo si entra', () => {
    expect(seoTitle('Corto')).toBe('Corto | Centralize');
    expect(seoTitle('x'.repeat(50))).toBe('x'.repeat(50));
  });
});
