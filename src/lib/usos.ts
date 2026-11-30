import data from '@/data/usos.json';
import caps from '@/data/capabilities.json';
import { SCENES, type Escena } from './scenes';
import { FAMILIAS_PLAN } from './pedidos';

export interface Uso {
  slug: string; id: string; familia: string; titulo: string; h1: string; descripcion: string;
  intro: string; puntos: string[]; aclaracion?: string;
}
export interface UsoCompleto extends Uso { escena: Escena; plantilla: string; path: string }

const PLANTILLA: Record<string, string> = Object.fromEntries(caps.capabilities.map(c => [c.id, c.texto_wa]));

export const USOS: UsoCompleto[] = (data.usos as Uso[]).map(u => {
  const escena = SCENES[u.id];
  if (!escena) throw new Error(`usos.json: no hay escena "${u.id}"`);
  return { ...u, escena, plantilla: PLANTILLA[u.id] ?? escena.wa_text, path: `/usos/${u.slug}` };
});

export const usoPorId = (id: string) => USOS.find(u => u.id === id);

/** Los usos agrupados como en la home (Leads, Buscar, Tasar y armar, Fichas y base). */
export const USOS_POR_FAMILIA = FAMILIAS_PLAN.map(f => ({ nombre: f.nombre, usos: f.ids.map(usoPorId).filter((u): u is UsoCompleto => !!u) }));

/** "<título> | Centralize" solo si entra en 60 caracteres (Google corta más allá). */
export const seoTitle = (t: string) => (t.length + 13 <= 60 ? `${t} | Centralize` : t);
