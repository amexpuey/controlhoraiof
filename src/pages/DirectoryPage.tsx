import { useState } from 'react';
import { useSolutions } from '@/hooks/useSolutions';
import { SolutionCard } from '@/components/directory/SolutionCard';
import { SEOHead } from '@/components/seo/SEOHead';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { Input } from '@/components/ui/input';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { AppHeader } from '@/components/layout/AppHeader';
import { Link } from 'react-router-dom';


export default function DirectoryPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'rank' | 'title'>('rank');
  const [page, setPage] = useState(1);
  const showFree = false;

  const { data, isLoading } = useSolutions({
    search: search || undefined,
    isFree: showFree || undefined,
    sortBy,
    page,
    perPage: 24,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Directorio de Software de Control Horario en España',
    description: 'Compara soluciones de control horario y fichaje para empresas en España.',
    url: 'https://fichajeempresas.es/directorio',
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--white)' }}>
      <SEOHead
        title="Directorio de Software de Control Horario en España 2026 | FichajesEmpresas.es"
        description="Compara +100 soluciones de control horario y fichaje para empresas en España. Filtros por funcionalidad y precio."
        canonical="https://fichajeempresas.es/directorio"
        jsonLd={jsonLd}
      />

      <AppHeader />

      <div className="rk-catalog rk-directory">
      <div className="rk-container">
        <header className="rk-header">
          <BreadcrumbNav items={[
            { label: 'Inicio', href: '/' },
            { label: 'Directorio' },
          ]} />
          <h1>Directorio de Control Horario</h1>
          <p>Compara {data?.total ? `${data.total} ` : ''}soluciones de fichaje y control horario para empresas en España</p>
        </header>
        <div className="rk-section-bar">
          <span>Todos los productos</span>
          <Link to="/ranking-apps-fichaje" className="rk-link">Ver selección de 10 programas →</Link>
        </div>
        <div className="rk-layout">
          <aside className="rk-sidebar" aria-label="Sobre el directorio">
            <section>
              <h2>Sobre el directorio</h2>
              <p>Consulta la ficha de cada programa para conocer la información disponible.</p>
            </section>
            <section>
              <h2>Quién edita</h2>
              <p>INWOUT edita este directorio y decide el orden de relevancia. Su programa se identifica como producto propio.</p>
              <Link to="/aviso-legal" className="rk-link">Aviso legal ↗</Link>
            </section>
          </aside>
          <main className="rk-products" aria-label="Programas del directorio">
            <div className="rk-directory-controls">
              <div className="rk-search">
                <Search className="h-5 w-5" aria-hidden="true" />
                <Input
                  type="text"
                  aria-label="Buscar programas"
                  placeholder="Buscar por nombre, características, descripción..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                />
              </div>
              <select
                aria-label="Ordenar programas"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rk-select"
              >
                <option value="rank">Relevancia</option>
                <option value="title">Nombre A-Z</option>
              </select>
            </div>
        {/* Grid */}
        {isLoading ? (
          <div className="rk-list">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="rk-card rk-placeholder" />
            ))}
          </div>
        ) : (
          <>
            <div className="rk-list">
              {data?.solutions.map(sol => (
                <SolutionCard key={sol.id} solution={sol} />
              ))}
            </div>

            {data && data.totalPages > 1 && (
              <div className="rk-pagination">
                <button
                  className="rk-secondary"
                  disabled={page <= 1}
                  onClick={() => setPage(p => p - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Anterior
                </button>
                <span className="rk-muted text-sm">
                  Página {page} de {data.totalPages}
                </span>
                <button
                  className="rk-secondary"
                  disabled={page >= data.totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  Siguiente
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
          </main>
        </div>
      </div>
      </div>
    </div>
  );
}
