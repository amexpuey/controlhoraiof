import imgMarcoLegal from '@/assets/inwout/inwout-marco-legal.webp.asset.json';
import imgMetodos from '@/assets/inwout/inwout-metodos.webp.asset.json';
import imgGeofence from '@/assets/inwout/inwout-geofence.webp.asset.json';
import imgAi from '@/assets/inwout/inwout-inwout-ai.webp.asset.json';
import imgMisHoras from '@/assets/inwout/inwout-mis-horas.webp.asset.json';
import imgAusencias from '@/assets/inwout/inwout-ausencias.webp.asset.json';
import imgInformes from '@/assets/inwout/inwout-informes.webp.asset.json';
import imgCierre from '@/assets/inwout/inwout-cierre.webp.asset.json';
import imgFactProducto from '@/assets/factorial/factorial-producto.webp.asset.json';
import imgFactSistemas from '@/assets/factorial/factorial-sistemas.webp.asset.json';
import imgFactAyuda from '@/assets/factorial/factorial-ayuda.webp.asset.json';
import imgFactIntegraciones from '@/assets/factorial/factorial-integraciones.webp.asset.json';

/**
 * Contenido documentado de las fichas modelo. Cada afirmación remite a una fuente
 * pública del propio fabricante (índice en `sources`). No incluye precios de terceros,
 * valoraciones ni carencias no acreditadas.
 */
export interface ProfileSource { label: string; url: string }
export interface ProfileItem { title: string; text: string; source: number }
export interface ProfileImage { src: string; alt: string; caption: string }
export interface ProfileSection { title: string; intro?: string; items: ProfileItem[] }
export interface SolutionProfile {
  checkedOn: string;
  summary: string;
  gallery: ProfileImage[];
  features: ProfileItem[];
  setup: ProfileItem[];
  /** Secciones adicionales documentadas, entre «Uso e implantación» y «Fuentes». */
  extra?: ProfileSection[];
  sources: ProfileSource[];
}

export const solutionProfiles: Record<string, SolutionProfile> = {
  inwout: {
    checkedOn: '24 de diciembre de 2026',
    summary:
      'INWOUT es un software de control horario para empresas que reúne en una misma plataforma el fichaje, los permisos y ausencias, los informes y el registro de jornada.',
    gallery: [
      { src: imgMarcoLegal.url, alt: 'Comparación entre una hoja de cálculo de registro con huecos y el cierre mensual de INWOUT', caption: 'Imagen del fabricante: del registro en una hoja de cálculo al cierre del mes, con las horas y las incidencias de cada persona.' },
      { src: imgMetodos.url, alt: 'Tablet con teclado PIN, app móvil, lector de tarjetas y portal web de INWOUT', caption: 'Imagen del fabricante: métodos de fichaje con tablet y PIN, app móvil, tarjeta y portal web.' },
      { src: imgGeofence.url, alt: 'Mapa con la zona de un centro de trabajo y la app móvil con la entrada automática', caption: 'Imagen del fabricante: entrada registrada de forma automática al llegar a la zona del centro de trabajo.' },
      { src: imgAi.url, alt: 'Conversación con INWOUT AI sobre permisos pendientes del equipo', caption: 'Imagen del fabricante: INWOUT AI consulta los permisos pendientes y aprueba una solicitud tras la validación de quien tiene permiso.' },
      { src: imgMisHoras.url, alt: 'Registro horario en la app móvil y tarjeta de corrección de un fichaje', caption: 'Imagen del fabricante: registro horario del empleado con su bolsa de horas y corrección de un fichaje pendiente de validar.' },
      { src: imgAusencias.url, alt: 'Calendario de permisos en la app móvil y solicitud de asuntos propios', caption: 'Imagen del fabricante: calendario de permisos y solicitud pendiente de aprobación.' },
      { src: imgInformes.url, alt: 'Informe de registro de la jornada laboral y pantalla de informes mensuales', caption: 'Imagen del fabricante: informe mensual de registro de jornada y pantalla de informes con su estado.' },
      { src: imgCierre.url, alt: 'App móvil de INWOUT con el tiempo trabajado y resumen del mes cerrado', caption: 'Imagen promocional del fabricante: app móvil con el tiempo trabajado y resumen del mes cerrado.' },
    ],
    features: [
      { title: 'Métodos de fichaje', text: 'Cinco métodos que se asignan por empleado, equipo o centro: geofence automático, app móvil con GPS, portal web, teclado PIN en un dispositivo compartido y tarjeta RFID.', source: 0 },
      { title: 'Fichaje automático de salida', text: 'Si la empresa lo activa y alguien olvida fichar la salida, el sistema cierra la jornada, avisa al empleado y deja el fichaje marcado como automático para que pueda pedir la corrección.', source: 0 },
      { title: 'Panel en tiempo real', text: 'Muestra quién está fichado, quién falta y quién llega tarde, con alertas de ausencias sin justificar.', source: 0 },
      { title: 'Corrección de fichajes', text: 'El empleado corrige su fichaje desde el navegador y su responsable recibe un aviso. Queda registrado quién lo cambió, cuándo y por qué.', source: 0 },
      { title: 'Horarios', text: 'Admite horarios rotativos, nocturnos, partidos y flexibles.', source: 0 },
      { title: 'Permisos y ausencias', text: 'Solicitudes y aprobación desde el móvil, calendario del equipo, límites por tipo de permiso y saldos individuales. Los permisos se descuentan en los informes.', source: 2 },
      { title: 'Informes', text: 'Informes de horas trabajadas, ausencias y horas extra por trabajador, departamento o periodo, exportables en CSV, PDF o Excel.', source: 1 },
    ],
    setup: [
      { title: 'Dónde se usa', text: 'App móvil para iOS y Android y portal web desde el navegador, sin instalar nada.', source: 3 },
      { title: 'Terminales', text: 'Se integra con terminales Suprema (tarjeta RFID, PIN y huella). El propio fabricante recomienda RFID o PIN en lugar de la huella por la normativa de protección de datos.', source: 3 },
      { title: 'Roles', text: 'Permisos diferenciados para trabajador, manager, RRHH y administrador.', source: 1 },
      { title: 'Puesta en marcha', text: 'Los empleados se dan de alta importando una plantilla Excel o a mano. Hay una cuenta gratuita permanente para hasta 5 empleados.', source: 4 },
      { title: 'Ayuda', text: 'Asistente virtual (Alba) y centro de ayuda con guías paso a paso.', source: 4 },
    ],
    sources: [
      { label: 'INWOUT · Funcionalidades', url: 'https://www.inwout.com/funcionalidades' },
      { label: 'INWOUT · Programa de fichaje para empresas', url: 'https://www.inwout.com/programa-fichaje-empresas' },
      { label: 'INWOUT · Gestión de permisos y ausencias', url: 'https://www.inwout.com/gestion-de-vacaciones-y-ausencias' },
      { label: 'INWOUT · Métodos de fichaje', url: 'https://www.inwout.com/sistema-de-fichaje' },
      { label: 'INWOUT · Empezar gratis', url: 'https://www.inwout.com/empezar-gratis' },
      { label: 'Ayuda de INWOUT · Conectar INWOUT a un cliente MCP', url: 'https://help.inwout.app/mcp' },
    ],
    extra: [
      {
        title: 'INWOUT AI mediante MCP',
        intro:
          'INWOUT tiene un servidor MCP al que se conecta una aplicación de inteligencia artificial compatible para consultar datos y hacer acciones en nombre de la persona, con su clave personal.',
        items: [
          { title: 'Consultas', text: 'Once consultas: fichajes por fechas con pausas y pendientes de validación, horas teóricas, trabajadas y extra, saldos de vacaciones y permisos, permisos y ausencias, horario asignado, festivos del centro de trabajo y datos del departamento.', source: 5 },
          { title: 'Acciones sobre la jornada', text: 'Fichar entrada o salida, iniciar o terminar una pausa, modificar un fichaje propio y solicitar, editar o cancelar un permiso.', source: 5 },
          { title: 'Acciones de gestión', text: 'Validar o rechazar correcciones de fichaje, aprobar o rechazar permisos y justificantes, y crear un fichaje manual para otra persona. Solo para responsables, administradores o quien aprueba las solicitudes, y solo sobre las personas que ya gestionan.', source: 5 },
          { title: 'Aplicaciones compatibles', text: 'Hoy funciona con Claude Code y con Codex. Desde el chat de ChatGPT o el chat de Claude todavía no: el fabricante lo vincula a un futuro inicio de sesión mediante OAuth.', source: 5 },
          { title: 'Permisos', text: 'El agente actúa siempre como la persona y llega solo a lo que su usuario puede ver y hacer en INWOUT. No todas las funciones de INWOUT están expuestas mediante MCP.', source: 5 },
          { title: 'Disponibilidad', text: 'Incluido en el plan Profesional y en el Pack Freemium; no está en el plan gratuito ni en la prueba de 30 días. Lo activa INWOUT, no el administrador de la cuenta, y después cada persona genera su clave desde su perfil.', source: 5 },
        ],
      },
    ],
  },
  factorial: {
    checkedOn: '24 de diciembre de 2026',
    summary:
      'Factorial es un software de recursos humanos que incluye el control horario junto con la gestión de vacaciones y ausencias, turnos, documentos, informes y nóminas.',
    gallery: [
      { src: imgFactProducto.url, alt: 'Página de Factorial sobre su software de control horario', caption: 'Captura de la página pública de Factorial sobre control horario, tomada el 24 de diciembre de 2026. No es una pantalla de la aplicación.' },
      { src: imgFactSistemas.url, alt: 'Artículo del centro de ayuda de Factorial sobre los sistemas de fichaje', caption: 'Captura del centro de ayuda de Factorial: artículo sobre las formas de fichar y dónde se configuran.' },
      { src: imgFactAyuda.url, alt: 'Índice de artículos de control horario del centro de ayuda de Factorial', caption: 'Captura del centro de ayuda de Factorial: índice de guías de control horario.' },
      { src: imgFactIntegraciones.url, alt: 'Página de integraciones de Factorial', caption: 'Captura de la página pública de integraciones de Factorial.' },
    ],
    features: [
      { title: 'Métodos de fichaje', text: 'Fichaje desde el ordenador, desde la app móvil, con código QR y por ID. Cada política de control horario define qué métodos puede usar cada grupo de personas.', source: 2 },
      { title: 'Geolocalización', text: 'Registra la ubicación al fichar la entrada, la salida o un descanso desde la app móvil, no entre fichajes. Su centro de ayuda describe también alertas y bloqueo de fichajes fuera del lugar de trabajo, según el plan contratado.', source: 3 },
      { title: 'Descansos', text: 'Los descansos se inician y terminan desde la app, con tipos pagados y no pagados.', source: 5 },
      { title: 'Informes', text: 'Informes de control horario descargables en Excel o PDF, con variantes de resumen, con ausencias y de personas que no han fichado.', source: 4 },
      { title: 'Vacaciones y ausencias', text: 'Tipos de ausencia configurables, supervisores que aprueban, calendario de equipo y políticas de vacaciones.', source: 1 },
      { title: 'Nómina y turnos', text: 'Los datos de fichaje se sincronizan con la nómina y los turnos para el seguimiento de las horas extra.', source: 0 },
      { title: 'Seguimiento del equipo', text: 'Panel que muestra en tiempo real quién ha registrado su jornada y quién no, recordatorios automáticos para fichar y rangos de tolerancia.', source: 0 },
      { title: 'Horas extra y bolsa de horas', text: 'Reglas de horas extra que se contabilizan cuando están aprobadas, bolsa de horas para la distribución irregular de la jornada y categorías de tiempo para nocturnidad, festivos o fines de semana.', source: 0 },
      { title: 'Fichaje sin conexión', text: 'La app móvil puede registrar entradas, salidas y descansos sin conexión y sincronizarlos después, según el plan contratado. El fichaje por código QR necesita conexión.', source: 2 },
      { title: 'Otras vías de fichaje', text: 'Admite fichajes desde relojes de fichaje, integraciones propias por API o aplicaciones de su mercado, y entradas automáticas creadas por el sistema.', source: 2 },
      { title: 'Horas por proyecto', text: 'Registro de las horas dedicadas a cada proyecto y tarea.', source: 0 },
    ],
    setup: [
      { title: 'Dónde se usa', text: 'Navegador web y app móvil.', source: 2 },
      { title: 'Configuración', text: 'Los métodos de fichaje y la geolocalización se activan por política desde la configuración de control horario.', source: 3 },
      { title: 'Políticas', text: 'Se pueden crear varias políticas de fichaje. Algunos métodos no se combinan en una misma política, como la geolocalización y el código QR, y para usar ambos hacen falta políticas separadas.', source: 2 },
      { title: 'Dispositivo compartido', text: 'El fichaje por ID se hace desde una tableta compartida, que puede asociarse a un lugar y un área de trabajo.', source: 2 },
      { title: 'Integraciones', text: 'Su página de integraciones destaca a3innuva Nómina, Sage, Silae, ZKTeco, Zapier, Slack, Google Workspace y Microsoft Azure.', source: 6 },
      { title: 'Ayuda', text: 'Centro de ayuda público en español con guías de control horario por función.', source: 7 },
    ],
    sources: [
      { label: 'Factorial · Software de control horario', url: 'https://factorial.es/control-horario-fichaje' },
      { label: 'Factorial · Funcionalidades', url: 'https://factorial.es/funcionalidades' },
      { label: 'Ayuda de Factorial · Sistemas de control horario', url: 'https://help.factorialhr.com/es_ES/control-horario/sobre-los-sistemas-de-control-horario' },
      { label: 'Ayuda de Factorial · Geolocalización en el control horario', url: 'https://help.factorialhr.com/es_ES/control-horario/como-utilizar-la-geolocalizacion-en-el-control-horario' },
      { label: 'Ayuda de Factorial · Exportar informes de control horario', url: 'https://help.factorialhr.com/es_ES/control-horario/como-exportar-informes-de-control-horario' },
      { label: 'Ayuda de Factorial · Aplicación móvil', url: 'https://help.factorialhr.com/es_ES/gestionando-mi-cuenta-de-empresa/mobile-app-what-can-and-can%E2%80%99t-be-done' },
      { label: 'Factorial · Integraciones', url: 'https://factorial.es/integraciones' },
      { label: 'Ayuda de Factorial · Control horario', url: 'https://help.factorialhr.com/es_ES/control-horario' },
    ],
  },
};
