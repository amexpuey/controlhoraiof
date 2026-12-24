import { solutionProfiles } from '@/data/solutionProfiles';
import type { SolutionProfile } from '@/data/solutionProfiles';
import { outboundRel } from '@/lib/outboundLinks';
import { OwnProductBadge } from '@/components/OwnProductBadge';

// Match documented topics, not database flags: missing documentation is not a negative claim.
const factorialComparison = [
  { label: 'Métodos de fichaje', factorial: 'Métodos de fichaje', inwout: 'Métodos de fichaje' },
  { label: 'Ubicación al fichar', factorial: 'Geolocalización', inwout: 'Métodos de fichaje' },
  { label: 'Seguimiento del equipo', factorial: 'Seguimiento del equipo', inwout: 'Panel en tiempo real' },
  { label: 'Vacaciones y ausencias', factorial: 'Vacaciones y ausencias', inwout: 'Permisos y ausencias' },
  { label: 'Informes y exportación', factorial: 'Informes', inwout: 'Informes' },
  { label: 'Web y móvil', factorial: 'Dónde se usa', inwout: 'Dónde se usa' },
  { label: 'Dispositivos de fichaje', factorial: 'Dispositivo compartido', inwout: 'Terminales' },
  { label: 'Ayuda', factorial: 'Ayuda', inwout: 'Ayuda' },
  { label: 'Fichaje sin conexión', factorial: 'Fichaje sin conexión', inwout: '' },
  { label: 'Horas por proyecto', factorial: 'Horas por proyecto', inwout: '' },
  { label: 'IA mediante MCP', factorial: '', inwout: 'Aplicaciones compatibles' },
];

function DocumentedCell({ profile, topic, slug, name }: {
  profile: SolutionProfile; topic: string; slug: string; name: string;
}) {
  const item = [...profile.features, ...profile.setup, ...(profile.extra?.flatMap(section => section.items) || [])]
    .find(entry => entry.title === topic);
  const source = item ? profile.sources[item.source] : undefined;
  if (!item || !source) return <>Sin dato</>;
  return <>
    {item.text}{' '}
    <a href={source.url} target="_blank" rel={outboundRel(slug, 'source')} className="rk-ref"
      aria-label={`Fuente de ${name}: ${source.label}`}>
      [{name} {item.source + 1}]
    </a>
  </>;
}

/** The profile and full comparison share the same documented evidence. */
export function FactorialInwoutComparison({ firstSlug = 'factorial' }: { firstSlug?: string }) {
  const slugs = firstSlug === 'inwout' ? ['inwout', 'factorial'] : ['factorial', 'inwout'];
  return <>
    <p className="text-sm text-muted-foreground mb-4">
      Información documentada en ambas fichas, comprobada el {solutionProfiles.factorial.checkedOn}.
      Cada cita enlaza a la fuente del fabricante. «Sin dato» significa que falta una fuente en la ficha, no que el producto carezca de esa función.
    </p>
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[520px] table-fixed" aria-label="Comparativa documentada: Factorial vs INWOUT">
        <thead><tr className="border-b">
          <th scope="col" className="text-left py-2 pr-4 text-muted-foreground font-medium">Funcionalidad</th>
          {slugs.map(slug => <th scope="col" key={slug} className="text-center py-2 px-4 font-medium">
            {slug === 'inwout' ? <>INWOUT <OwnProductBadge /></> : 'Factorial'}
          </th>)}
        </tr></thead>
        <tbody>{factorialComparison.map(row => <tr key={row.label} className="border-b border-border/50 align-top">
          <th scope="row" className="text-left py-4 pr-4 text-muted-foreground font-medium">{row.label}</th>
          {slugs.map(slug => <td key={slug} className="text-left py-4 px-4 leading-relaxed break-words">
            <DocumentedCell profile={solutionProfiles[slug]} topic={slug === 'factorial' ? row.factorial : row.inwout}
              slug={slug} name={slug === 'factorial' ? 'Factorial' : 'INWOUT'} />
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </>;
}
