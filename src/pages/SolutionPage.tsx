import { useParams, Link } from 'react-router-dom';
import { useSolution, useRelatedSolutions } from '@/hooks/useSolutions';
import { SEOHead } from '@/components/seo/SEOHead';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { FeatureChecklist, featureKeys } from '@/components/solution/FeatureChecklist';
import { InwoutCTA } from '@/components/cta/InwoutCTA';
import { SolutionCard } from '@/components/directory/SolutionCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink, Globe } from 'lucide-react';
import { OwnProductBadge, isOwnProduct } from '@/components/OwnProductBadge';

import { SolutionHero } from '@/components/solution/SolutionHero';
import { SolutionSocialLinks } from '@/components/solution/SolutionSocialLinks';
import { SolutionGallery } from '@/components/solution/SolutionGallery';
import { SolutionProfileSections } from '@/components/solution/SolutionProfileSections';
import { solutionProfiles } from '@/data/solutionProfiles';
import type { SolutionProfile } from '@/data/solutionProfiles';
import { isSponsored, outboundRel } from '@/lib/outboundLinks';
import { AppHeader } from '@/components/layout/AppHeader';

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

export default function SolutionPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: solution, isLoading, error } = useSolution(slug || '');
  const { data: related } = useRelatedSolutions(slug || '');
  const isOwn = isOwnProduct(slug);
  const { data: inwout } = useSolution(isOwn ? '' : 'inwout');
  const cell = (v: unknown, own = false) => (v === true ? '✅' : own && v === false ? '❌' : 'Sin dato');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (error || !solution) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Solución no encontrada</h1>
          <Button asChild><Link to="/directorio">Volver al directorio</Link></Button>
        </div>
      </div>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: solution.title,
    description: solution.description,
    url: solution.url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    ...(isOwnProduct(solution.slug) && Number(solution.pricing_starting_price) > 0 ? { offers: {
      '@type': 'Offer',
      price: solution.pricing_starting_price,
      priceCurrency: solution.pricing_currency || 'EUR',
    } } : {}),
  };

  const sol = solution as Record<string, unknown>;
  const social = (solution as any).social as Record<string, string> | null;
  const screenshotUrl = (solution as any).screenshot_url as string | null;
  const ogImage = (solution as any).og_image as string | null;
  const heroImage = slug === 'inwout'
    ? '/lovable-uploads/inwout-home.png'
    : screenshotUrl || ogImage || solution.img_url;
  const profile = slug ? solutionProfiles[slug] : undefined;
  const sponsored = isSponsored(slug);

  return (
    <div className="rk-catalog rk-detail min-h-screen">
      <SEOHead
        title={`${solution.title} - Precios, funcionalidades y alternativas | FichajesEmpresas.es`}
        description={`Análisis completo de ${solution.title}: funcionalidades, precios y alternativas. Compara con INWOUT y otras soluciones de control horario.`}
        canonical={`https://fichajeempresas.es/directorio/${slug}`}
        jsonLd={jsonLd}
      />

      <AppHeader />

      <div className="rk-container">
        <BreadcrumbNav items={[
          { label: 'Inicio', href: '/' },
          { label: 'Directorio', href: '/directorio' },
          { label: solution.title || '' },
        ]} />

        <div className="rk-detail-layout">
          {/* Main content */}
          <div className="rk-detail-main">
            {/* Screenshot hero */}
            {!profile && heroImage && (
              <div className="rk-detail-screenshot">
                <img
                  src={heroImage}
                  alt={`Captura de pantalla de ${solution.title}`}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            )}

            {/* Hero */}
            <SolutionHero solution={solution} />

            {/* Social links */}
            {social && Object.keys(social).length > 0 && (
              <SolutionSocialLinks social={social} slug={slug} />
            )}

            <p className="text-muted-foreground leading-relaxed">
              {profile?.summary || solution.long_description || solution.description}
            </p>

            {solution.url && (
              <Button variant="outline" asChild>
                <a href={solution.redirect_url || solution.url} target="_blank" rel={outboundRel(slug)} className="gap-2">
                  <Globe className="h-4 w-4" />
                  Visitar web
                </a>
              </Button>
            )}
            {sponsored && <p className="rk-sponsored">Patrocinado</p>}

            {profile && <SolutionGallery images={profile.gallery} />}
            {profile && <SolutionProfileSections slug={slug || ''} title={solution.title || ''} profile={profile} />}

            {/* Features */}
            {!profile && <Card className="rk-detail-panel">
              <CardHeader>
                <CardTitle>Funcionalidades</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureChecklist company={sol} showMissing={isOwn} />
              </CardContent>
            </Card>}

            {/* Pricing */}
            <Card className="rk-detail-panel">
              <CardHeader>
                <CardTitle>Precios</CardTitle>
              </CardHeader>
              <CardContent>
                {isOwn && solution.pricing_starting_price && Number(solution.pricing_starting_price) > 0 ? (
                  <div>
                    <span className="text-2xl font-bold text-foreground">
                      {solution.pricing_starting_price}€
                    </span>
                    <span className="text-muted-foreground">/{solution.pricing_billing_period || 'mes'}</span>
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    Consultar precios en su web
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Quick comparison vs INWOUT */}
            {!isOwn && inwout && (
              <Card className="rk-detail-panel">
                <CardHeader>
                  <CardTitle>Comparativa rápida: {solution.title} vs INWOUT</CardTitle>
                </CardHeader>
                <CardContent>
                  {slug === 'factorial' && <p className="text-sm text-muted-foreground mb-4">
                    Información documentada en ambas fichas, comprobada el {solutionProfiles.factorial.checkedOn}.
                    Cada cita enlaza a la fuente del fabricante. «Sin dato» significa que falta una fuente en la ficha, no que el producto carezca de esa función.
                  </p>}
                  <div className="overflow-x-auto">
                    <table className={`w-full text-sm ${slug === 'factorial' ? 'min-w-[520px] table-fixed' : ''}`} aria-label={`Comparativa rápida: ${solution.title} vs INWOUT`}>
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 pr-4 text-muted-foreground font-medium">Funcionalidad</th>
                          <th className="text-center py-2 px-4 font-medium">{solution.title}</th>
                          <th className="text-center py-2 px-4 font-medium">INWOUT <OwnProductBadge /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {slug === 'factorial' ? factorialComparison.map(row => (
                          <tr key={row.label} className="border-b border-border/50 align-top">
                            <th scope="row" className="text-left py-4 pr-4 text-muted-foreground font-medium">{row.label}</th>
                            <td className="text-left py-4 px-4 leading-relaxed break-words">
                              <DocumentedCell profile={solutionProfiles.factorial} topic={row.factorial} slug="factorial" name="Factorial" />
                            </td>
                            <td className="text-left py-4 px-4 leading-relaxed break-words">
                              <DocumentedCell profile={solutionProfiles.inwout} topic={row.inwout} slug="inwout" name="INWOUT" />
                            </td>
                          </tr>
                        )) : featureKeys.slice(0, 10).map(key => (
                          <tr key={key} className="border-b border-border/50">
                            <td className="py-2 pr-4 text-muted-foreground">{key.replace('has_', '').replace(/_/g, ' ')}</td>
                            <td className="text-center py-2 px-4">{cell(sol[key], isOwn)}</td>
                            <td className="text-center py-2 px-4">{cell((inwout as Record<string, unknown>)[key], true)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4">
                    <Button asChild size="sm" variant="outline">
                      <Link to={`/comparar/${slug}-vs-inwout`}>
                        Ver comparativa completa
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="rk-detail-sidebar">
            <InwoutCTA variant="sidebar" className="rk-detail-cta" />

            {/* Compare links */}
            {!isOwn && (
              <Card className="rk-detail-panel">
                <CardHeader>
                  <CardTitle className="text-sm">Comparar con</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link to={`/comparar/${slug}-vs-inwout`} className="block text-sm text-primary hover:underline">
                    {solution.title} vs INWOUT
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Related solutions */}
        {related && related.length > 0 && (
          <div className="mt-12">
            <h2 className="rk-related-title">Soluciones relacionadas</h2>
            <div className="rk-list rk-related">
              {related.slice(0, 6).map(sol => (
                <SolutionCard key={sol.id} solution={sol} />
              ))}
            </div>
          </div>
        )}
      </div>
      
    </div>
  );
}
