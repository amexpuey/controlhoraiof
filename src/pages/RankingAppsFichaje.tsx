import { Link } from 'react-router-dom';
import { SEOHead } from '@/components/seo/SEOHead';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { useRankingApps, type RankedApp } from '@/hooks/useRankingApps';
import { Loader2, Clock } from 'lucide-react';
import { isOwnProduct } from '@/components/OwnProductBadge';

function RankingRow({ app }: { app: RankedApp }) {
  const d = app.dbData;
  const isInwout = isOwnProduct(app.slug);
  const description = d?.description || 'En revisión';
  const price = d?.price_per_user_month ?? d?.pricing_starting_price ?? null;
  const hasFree = d?.free_plan === 'yes' || d?.is_free;
  const hasGeofence = d?.has_geofence;
  const hasCompliance = d?.has_time_tracking;

  // Dades que es mostren: només les d'INWOUT (producte propi), tret del geovallat.
  const facts: string[] = [];
  if (!app.isDraft) {
    if (isInwout) facts.push(hasFree ? 'Plan gratis' : 'Sin plan gratis');
    if (hasGeofence) facts.push('Geovallado');
    if (isInwout && hasCompliance) facts.push('RD 8/2019');
    if (isInwout && price !== null) facts.push(price === 0 ? 'Gratis' : `${price}€/usuario`);
  }

  return (
    <li className="ed-rule-top grid grid-cols-[2.5rem_1fr] sm:grid-cols-[4rem_1fr] gap-x-3 py-6 sm:py-7">
      <span className="ed-mono ed-ink-3 text-sm sm:text-base pt-1" aria-label={`Posición ${app.position}`}>
        {String(app.position).padStart(2, '0')}
      </span>

      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <div className="ed-logo w-10 h-10 shrink-0 overflow-hidden flex items-center justify-center">
            {d?.logo_url && d.logo_url !== '/placeholder.svg' ? (
              <img src={d.logo_url} alt="" className="w-full h-full object-contain" loading="lazy" />
            ) : (
              <Clock className="h-5 w-5 ed-ink-3" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-xl sm:text-2xl leading-tight">{app.title}</h3>
            {(isInwout || app.isDraft) && (
              <p className="ed-ink-3 text-sm">
                {[isInwout && 'Nuestro producto', app.isDraft && 'Ficha en revisión'].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>
        </div>

        <p className="ed-ink-2 mt-3 max-w-[68ch] line-clamp-3">{description}</p>

        {facts.length > 0 && (
          <p className="ed-mono ed-ink-2 text-[13px] mt-3">{facts.join(' · ')}</p>
        )}

        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <Link to={`/directorio/${app.slug}`} className="ed-link">
            Ver ficha completa →
          </Link>
          {isInwout && (
            <a href="https://inwout.com" target="_blank" rel="noopener noreferrer" className="ed-link">
              Prueba gratis ↗
            </a>
          )}
        </p>
      </div>
    </li>
  );
}

export default function RankingAppsFichaje() {
  const { data: apps, isLoading } = useRankingApps();
  const filtered = apps || [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '10 software de control horario comparados',
    description: 'Lista de apps de fichaje para empresas españolas, ordenada por INWOUT, que aparece en ella.',
    numberOfItems: 10,
    itemListElement: (apps || []).map(app => ({
      '@type': 'ListItem',
      position: app.position,
      name: app.title,
      url: `https://fichajeempresas.es/directorio/${app.slug}`,
    })),
  };

  return (
    <>
      <SEOHead
        title="10 software de control horario comparados | FichajeEmpresas.es"
        description="Lista de apps de fichaje para empresas españolas, ordenada por INWOUT, que aparece en ella. Comparativa de precios, funcionalidades y cumplimiento del RD 8/2019."
        canonical="https://fichajeempresas.es/ranking-apps-fichaje"
        jsonLd={jsonLd}
      />

      <div className="ed min-h-screen">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-24">
          <header className="pb-10 sm:pb-14">
            <BreadcrumbNav
              items={[
                { label: 'Inicio', href: '/' },
                { label: '10 software de control horario comparados', href: '/ranking-apps-fichaje' },
              ]}
            />
            <h1 className="text-4xl sm:text-5xl md:text-6xl leading-[1.05] mt-8 max-w-[16ch]">
              10 software de control horario comparados
            </h1>
            <p className="ed-ink-2 text-lg mt-5">
              Selección de apps del directorio FichajeEmpresas.es
            </p>
            <p className="mt-2">
              El orden lo decide INWOUT, que aparece en esta lista.
            </p>
          </header>

          {isLoading ? (
            <div className="ed-rule-strong flex items-center py-16">
              <Loader2 className="h-6 w-6 animate-spin ed-ink-3" aria-label="Cargando" />
            </div>
          ) : filtered.length === 0 ? (
            <p className="ed-rule-strong ed-ink-2 py-10">
              No hay apps que coincidan con este filtro.
            </p>
          ) : (
            <ol className="ed-rule-strong list-none m-0 p-0 [&>li:first-child]:border-t-0">
              {filtered.map(app => (
                <RankingRow key={app.slug} app={app} />
              ))}
            </ol>
          )}

          <section className="ed-rule-strong mt-4 pt-8">
            <h2 className="text-2xl sm:text-3xl leading-tight">¿No encuentras tu app?</h2>
            <p className="ed-ink-2 mt-2">
              Sugiere una app de fichaje y la añadiremos al directorio
            </p>
            <p className="mt-4">
              <a href="mailto:hola@fichajeempresas.es?subject=Sugerir app de fichaje" className="ed-link">
                Sugiere una app →
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
