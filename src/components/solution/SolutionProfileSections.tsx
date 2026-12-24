import type { ProfileItem, SolutionProfile } from '@/data/solutionProfiles';
import { outboundRel } from '@/lib/outboundLinks';

function Items({ items }: { items: ProfileItem[] }) {
  return (
    <dl className="rk-profile-list">
      {items.map(item => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>
            {item.text}{' '}
            <a href={`#fuente-${item.source + 1}`} className="rk-ref" aria-label={`Fuente ${item.source + 1}`}>[{item.source + 1}]</a>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SolutionProfileSections({ slug, title, profile }: { slug: string; title: string; profile: SolutionProfile }) {
  return (
    <>
      <section className="rk-profile-panel">
        <h2>Funciones documentadas</h2>
        <Items items={profile.features} />
      </section>
      <section className="rk-profile-panel">
        <h2>Uso e implantación</h2>
        <Items items={profile.setup} />
      </section>
      {profile.extra?.map(section => (
        <section className="rk-profile-panel" key={section.title}>
          <h2>{section.title}</h2>
          {section.intro && <p className="rk-profile-intro">{section.intro}</p>}
          <Items items={section.items} />
        </section>
      ))}
      <section className="rk-profile-panel">
        <h2>Fuentes</h2>
        <p className="rk-profile-note">
          Información tomada de la documentación pública de {title}. Comprobada el {profile.checkedOn}.
        </p>
        <ol className="rk-sources">
          {profile.sources.map((source, i) => (
            <li key={source.url} id={`fuente-${i + 1}`}>
              <a href={source.url} target="_blank" rel={outboundRel(slug, 'source')}>{source.label}</a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
