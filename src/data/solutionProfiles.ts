import imgMarcoLegal from '@/assets/inwout/inwout-marco-legal.webp.asset.json';
import imgMetodos from '@/assets/inwout/inwout-metodos.webp.asset.json';
import imgGeofence from '@/assets/inwout/inwout-geofence.webp.asset.json';
import imgAi from '@/assets/inwout/inwout-inwout-ai.webp.asset.json';
import imgMisHoras from '@/assets/inwout/inwout-mis-horas.webp.asset.json';
import imgAusencias from '@/assets/inwout/inwout-ausencias.webp.asset.json';
import imgInformes from '@/assets/inwout/inwout-informes.webp.asset.json';
import imgCierre from '@/assets/inwout/inwout-cierre.webp.asset.json';

/**
 * Contenido documentado de las fichas modelo. Cada afirmación remite a una fuente
 * pública del propio fabricante (índice en `sources`). No incluye precios de terceros,
 * valoraciones ni carencias no acreditadas.
 */
export interface ProfileSource { label: string; url: string }
export interface ProfileItem { title: string; text: string; source: number }
export interface ProfileImage { src: string; alt: string; caption: string }
export interface SolutionProfile {
  checkedOn: string;
  summary: string;
  gallery: ProfileImage[];
  features: ProfileItem[];
  setup: ProfileItem[];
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
    ],
  },
  factorial: {
    checkedOn: '24 de diciembre de 2026',
    summary:
      'Factorial es un software de recursos humanos que incluye el control horario junto con la gestión de vacaciones y ausencias, turnos, documentos, informes y nóminas.',
    gallery: [
      {
        src: 'https://pvqbknpvkohxoftoloda.supabase.co/storage/v1/object/public/app_assets/backgrounds/Factorial.png',
        alt: 'Portada de la web de Factorial',
        caption: 'Portada de la web de Factorial, con paneles de nómina, documentos y ausencias.',
      },
    ],
    features: [
      { title: 'Métodos de fichaje', text: 'Fichaje desde el ordenador, desde la app móvil, con código QR y por ID. Cada política de control horario define qué métodos puede usar cada grupo de personas.', source: 2 },
      { title: 'Geolocalización', text: 'Registra la ubicación al fichar la entrada, la salida o un descanso desde la app móvil, no entre fichajes. Su centro de ayuda describe también alertas y bloqueo de fichajes fuera del lugar de trabajo, según el plan contratado.', source: 3 },
      { title: 'Descansos', text: 'Los descansos se inician y terminan desde la app, con tipos pagados y no pagados.', source: 5 },
      { title: 'Informes', text: 'Informes de control horario descargables en Excel o PDF, con variantes de resumen, con ausencias y de personas que no han fichado.', source: 4 },
      { title: 'Vacaciones y ausencias', text: 'Tipos de ausencia configurables, supervisores que aprueban, calendario de equipo y políticas de vacaciones.', source: 1 },
      { title: 'Nómina y turnos', text: 'Los datos de fichaje se sincronizan con la nómina y los turnos para el seguimiento de las horas extra.', source: 0 },
    ],
    setup: [
      { title: 'Dónde se usa', text: 'Navegador web y app móvil.', source: 2 },
      { title: 'Configuración', text: 'Los métodos de fichaje y la geolocalización se activan por política desde la configuración de control horario.', source: 3 },
      { title: 'Ayuda', text: 'Centro de ayuda público en español con guías por función.', source: 2 },
    ],
    sources: [
      { label: 'Factorial · Software de control horario', url: 'https://factorial.es/control-horario-fichaje' },
      { label: 'Factorial · Funcionalidades', url: 'https://factorial.es/funcionalidades' },
      { label: 'Ayuda de Factorial · Sistemas de control horario', url: 'https://help.factorialhr.com/es_ES/control-horario/sobre-los-sistemas-de-control-horario' },
      { label: 'Ayuda de Factorial · Geolocalización en el control horario', url: 'https://help.factorialhr.com/es_ES/control-horario/como-utilizar-la-geolocalizacion-en-el-control-horario' },
      { label: 'Ayuda de Factorial · Exportar informes de control horario', url: 'https://help.factorialhr.com/es_ES/control-horario/como-exportar-informes-de-control-horario' },
      { label: 'Ayuda de Factorial · Aplicación móvil', url: 'https://help.factorialhr.com/es_ES/gestionando-mi-cuenta-de-empresa/mobile-app-what-can-and-can%E2%80%99t-be-done' },
    ],
  },
};
