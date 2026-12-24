import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';
import { isOwnProduct } from '@/components/OwnProductBadge';
import { trackExternalLinkClick } from '@/lib/analytics';
import { isSponsored, outboundRel } from '@/lib/outboundLinks';

type Company = Database['public']['Tables']['companies']['Row'];

interface SolutionCardProps {
  solution: Company;
}

const featureLabels: Record<string, string> = {
  has_time_tracking: 'Control horario',
  has_mobile_app: 'App móvil',
  has_geolocation: 'Geolocalización',
  has_biometric: 'Biometría',
  has_absence_management: 'Gestión ausencias',
  has_shift_management: 'Gestión turnos',
  has_reports: 'Informes',
  has_api: 'API',
  has_remote_work: 'Teletrabajo',
  has_ai: 'Inteligencia artificial',
  has_employee_portal: 'Portal empleado',
  has_payroll: 'Nóminas',
  has_geofence: 'Geovalla',
};

export function SolutionCard({ solution }: SolutionCardProps) {
  const isInwout = isOwnProduct(solution.slug);

  const featureKeys = Object.keys(featureLabels) as (keyof typeof featureLabels)[];
  const activeFeatures = featureKeys.filter(k => (solution as Record<string, unknown>)[k]);

  return (
    <article className="rk-card">
      <div className="rk-card-body">
        <div className="rk-card-heading">
          <div className="rk-logo">
            {solution.logo_url && solution.logo_url !== '/placeholder.svg' ? (
              <img src={solution.logo_url} alt="" loading="lazy" />
            ) : <Clock className="h-7 w-7 rk-muted" aria-hidden="true" />}
          </div>
          <div className="rk-product-name">
            <p className="rk-position">Software de control horario</p>
            <h3><Link to={`/directorio/${solution.slug}`}>{solution.title}</Link></h3>
            {isSponsored(solution.slug) && <p className="rk-status">Patrocinado</p>}
            {isInwout && <p className="rk-status">Nuestro producto{solution.is_free && ' · Gratis'}</p>}
          </div>
          <Link to={`/directorio/${solution.slug}`} className="rk-action">Ver ficha <span aria-hidden="true">→</span></Link>
        </div>
        <p className="rk-description">{solution.description}</p>
        {activeFeatures.length > 0 && (
          <div className="rk-facts">
            <p className="rk-label">Datos disponibles</p>
            <p>{activeFeatures.slice(0, 4).map(f => featureLabels[f]).join(' · ')}
              {activeFeatures.length > 4 && <span className="rk-muted"> · +{activeFeatures.length - 4} más</span>}
            </p>
          </div>
        )}
      </div>
      <div className="rk-card-footer">
        <Link to={`/directorio/${solution.slug}`} className="rk-link">Información del producto</Link>
        {solution.url && (
          <a href={solution.redirect_url || solution.url} target="_blank" rel={outboundRel(solution.slug)} className="rk-link" onClick={() => trackExternalLinkClick(solution.slug || '', solution.title, solution.redirect_url || solution.url || '')}>
            Visitar web <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
