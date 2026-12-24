
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke('handle-contact-form', {
        body: { email }
      });
      if (error) throw error;
      toast({
        title: "Suscripción completada",
        description: "Gracias por suscribirte a nuestro newsletter.",
      });
      setEmail("");
    } catch (error) {
      console.error('Error submitting newsletter form:', error);
      toast({
        title: "Error",
        description: "Hubo un error al procesar tu suscripción.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="fe-chrome fe-footer">
      <div className="fe-footer-inner">
        <div className="fe-footer-grid">
          <div>
            <span className="fe-wordmark">Fichaje<span>Empresas.es</span></span>
            <p>Encuentra tu app de registro horario de forma fácil y rápida.</p>
          </div>

          <div>
            <h3>Enlaces rápidos</h3>
            <nav aria-label="Enlaces rápidos">
              <a href="/directorio">Directorio de apps</a>
              <a href="/plantillas">Plantillas</a>
              <a href="/blog">Blog</a>
              <a href="/compliance-checker">Verificador de cumplimiento</a>
            </nav>
          </div>

          <div>
            <h3>Legal</h3>
            <nav aria-label="Legal">
              <a href="/aviso-legal">Aviso legal</a>
              <a href="/terminos">Términos y condiciones</a>
              <a href="/privacidad">Política de privacidad</a>
              <a href="/cookies">Política de cookies</a>
            </nav>
          </div>

          <div>
            <h3>Newsletter</h3>
            <p>Consejos y novedades sobre el control horario digital para tu empresa.</p>
            <form onSubmit={handleSubmit} className="fe-footer-form">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                aria-label="Tu correo electrónico"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Suscribirse"}
              </button>
            </form>
          </div>
        </div>

        <div className="fe-footer-bottom">
          <span>© FichajeEmpresas.es 2026</span>
          <span>Desarrollado en España</span>
        </div>
      </div>
    </footer>
  );
}
