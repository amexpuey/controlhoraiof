import { Badge } from '@/components/ui/badge';
import { OwnProductBadge, isOwnProduct } from '@/components/OwnProductBadge';

interface SolutionHeroProps {
  solution: any;
}

export function SolutionHero({ solution }: SolutionHeroProps) {
  return (
    <div className="rk-detail-hero">
      <div className="rk-logo">
        {solution.logo_url ? (
          <img src={solution.logo_url} alt={solution.title} className="w-full h-full object-contain" />
        ) : (
          <span className="text-xl font-bold text-muted-foreground">{solution.title?.charAt(0)}</span>
        )}
      </div>
      <div>
        <h1 className="rk-detail-title">{solution.title}</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {isOwnProduct(solution.slug) && <OwnProductBadge />}
          {isOwnProduct(solution.slug) && solution.is_free && <Badge className="bg-green-100 text-green-800 border-green-200">Gratis</Badge>}
        </div>
      </div>
    </div>
  );
}
