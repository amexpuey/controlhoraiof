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
import { isSponsored, outboundRel } from '@/lib/outboundLinks';
import { FactorialInwoutComparison } from '@/components/comparison/FactorialInwoutComparison';
import { AppHeader } from '@/components/layout/AppHeader';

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
                  {slug === 'factorial' ? <FactorialInwoutComparison /> : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" aria-label={`Comparativa rápida: ${solution.title} vs INWOUT`}>
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 pr-4 text-muted-foreground font-medium">Funcionalidad</th>
                          <th className="text-center py-2 px-4 font-medium">{solution.title}</th>
                          <th className="text-center py-2 px-4 font-medium">INWOUT <OwnProductBadge /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {featureKeys.slice(0, 10).map(key => (
                          <tr key={key} className="border-b border-border/50">
                            <td className="py-2 pr-4 text-muted-foreground">{key.replace('has_', '').replace(/_/g, ' ')}</td>
                            <td className="text-center py-2 px-4">{cell(sol[key], isOwn)}</td>
                            <td className="text-center py-2 px-4">{cell((inwout as Record<string, unknown>)[key], true)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  )}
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
