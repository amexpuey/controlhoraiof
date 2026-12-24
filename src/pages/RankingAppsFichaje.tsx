import { Link } from 'react-router-dom';
import { SEOHead } from '@/components/seo/SEOHead';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { useRankingApps, type RankedApp } from '@/hooks/useRankingApps';
import { Loader2, Clock } from 'lucide-react';
import { isOwnProduct } from '@/components/OwnProductBadge';
import { AppHeader } from '@/components/layout/AppHeader';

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
    <li className="rk-card">
      <div className="rk-card-body">
        <div className="rk-card-heading">
          <div className="rk-logo">
            {d?.logo_url && d.logo_url !== '/placeholder.svg' ? (
              <img src={d.logo_url} alt="" loading="lazy" />
            ) : <Clock className="h-7 w-7 rk-muted" aria-hidden="true" />}
          </div>
          <div className="rk-product-name">
            <p className="rk-position">{String(app.position).padStart(2, '0')} · Software de control horario</p>
            <h3><Link to={`/directorio/${app.slug}`}>{app.title}</Link></h3>
            {(isInwout || app.isDraft) && (
              <p className="rk-status">{[isInwout && 'Nuestro producto', app.isDraft && 'Ficha en revisión'].filter(Boolean).join(' · ')}</p>
            )}
          </div>
          <Link to={`/directorio/${app.slug}`} className="rk-action">Ver ficha completa <span aria-hidden="true">→</span></Link>
        </div>
        <p className="rk-description">{description}</p>
        {facts.length > 0 && (
          <div className="rk-facts">
            <p className="rk-label">Datos disponibles</p>
            <p>{facts.join(' · ')}</p>
          </div>
        )}
      </div>
      <div className="rk-card-footer">
        <Link to={`/directorio/${app.slug}`} className="rk-link">Información del producto</Link>
        {isInwout && <a href="https://inwout.com" target="_blank" rel="noopener noreferrer" className="rk-link">Prueba gratis ↗</a>}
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

      <AppHeader />

      <div className="rk-catalog min-h-screen">
        <div className="rk-container">
          <header className="rk-header">
            <BreadcrumbNav items={[
              { label: 'Inicio', href: '/' },
              { label: '10 software de control horario comparados', href: '/ranking-apps-fichaje' },
            ]} />
            <h1>10 software de control horario comparados</h1>
            <p>Selección de apps del directorio FichajeEmpresas.es</p>
            <p className="rk-muted">El orden lo decide INWOUT, que aparece en esta lista.</p>
          </header>
          <div className="rk-section-bar">
            <span>Todos los productos</span>
            <Link to="/directorio" className="rk-link">Ver directorio completo →</Link>
          </div>
          <div className="rk-layout">
            <aside className="rk-sidebar" aria-label="Sobre esta selección">
              <section>
                <h2>Sobre esta selección</h2>
                <p>Una selección de software de control horario para empresas.</p>
                <p>Consulta la ficha de cada programa para conocer la información disponible.</p>
              </section>
              <section>
                <h2>Quién edita</h2>
                <p>INWOUT edita este directorio y decide el orden de la lista. Su programa se identifica como producto propio.</p>
                <Link to="/aviso-legal" className="rk-link">Aviso legal ↗</Link>
              </section>
              <section>
                <h2>¿Falta un programa?</h2>
                <p>Puedes sugerir una app de fichaje para el directorio.</p>
                <a href="mailto:hola@fichajeempresas.es?subject=Sugerir app de fichaje" className="rk-link">Sugiere una app →</a>
              </section>
            </aside>
            <main className="rk-products" aria-label="Software comparados">
              <div className="rk-results-heading">
                <h2>Software de control horario</h2>
                <span>Orden: selección de INWOUT</span>
              </div>
              {isLoading ? (
                <div className="rk-loading"><Loader2 className="h-6 w-6 animate-spin" aria-label="Cargando" /></div>
              ) : filtered.length === 0 ? (
                <p>No hay apps que coincidan con este filtro.</p>
              ) : (
                <ol className="rk-list">
                  {filtered.map(app => <RankingRow key={app.slug} app={app} />)}
                </ol>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
