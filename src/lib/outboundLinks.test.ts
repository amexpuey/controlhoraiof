/// <reference types="bun" />
import { describe, expect, it } from "bun:test";
import { outboundRel } from './outboundLinks';

describe('política de enlaces salientes', () => {
  it('INWOUT lleva enlace normal', () => {
    expect(outboundRel('inwout')).not.toMatch(/nofollow|sponsored/);
  });
  it('el botón comercial de un tercero lleva nofollow y no sponsored', () => {
    const rel = outboundRel('factorial');
    expect(rel).toMatch(/\bnofollow\b/);
    expect(rel).not.toMatch(/sponsored/);
  });
  it('una ubicación pagada lleva sponsored', () => {
    expect(outboundRel('factorial', 'commercial', ['factorial'])).toMatch(/\bsponsored\b/);
  });
  it('INWOUT nunca se marca como pagado', () => {
    expect(outboundRel('inwout', 'commercial', ['inwout'])).not.toMatch(/nofollow|sponsored/);
  });
  it('una fuente que acredita un dato lleva enlace normal', () => {
    expect(outboundRel('factorial', 'source')).not.toMatch(/nofollow|sponsored/);
  });
});
