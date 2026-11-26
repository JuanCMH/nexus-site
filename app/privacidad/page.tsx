import type { Metadata } from "next";
import Link from "next/link";
import { DocumentPage, DocumentTable } from "@/components/site/document-page";
import { SupportEmailLink } from "@/components/site/support-email-link";
import { CONTROLLER, formatLegalDate, PRIVACY_POLICY } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Política de privacidad y tratamiento de datos personales",
  description:
    "Datos personales que trata Nexus, finalidades del tratamiento, proveedores con los que se comparten, plazos de conservación y procedimiento para ejercer los derechos del titular.",
  ...pageMetadata("/privacidad", {
    locale: "es_CO",
    es: "/privacidad",
    en: "/en/privacy",
  }),
};

// Los hechos salen del código de `nexus-app` y del Acuerdo de uso; el texto
// lo aprueba el dueño (docs/plans/2026-10-21-privacidad-y-conector-design.md;
// la versión 3, en docs/plans/2026-11-26-privacidad-redaccion-formal-design.md).
// La traducción está en app/en/privacy/page.tsx: un cambio aquí va allá.
const PROVIDERS = [
  [
    "Convex",
    "Base de datos, almacenamiento de archivos y servidor de Nexus y del conector",
    "Todos los anteriores",
  ],
  [
    "Vercel",
    "Publicación de la versión web y de este sitio",
    "Datos técnicos de cada visita; los datos de la agencia se transmiten directamente a Convex",
  ],
  [
    "Resend",
    "Envío de los correos de la cuenta y de los estados de cuenta",
    "Destinatario y contenido de esos correos",
  ],
  [
    "Anthropic",
    "Recepción de los avisos dirigidos a la rutina de Claude de la agencia",
    "Únicamente identificadores y la descripción del evento",
  ],
  [
    "OpenAI",
    "Recepción de los avisos dirigidos al agente de ChatGPT de la agencia",
    "Únicamente identificadores y la descripción del evento",
  ],
  [
    "GitHub",
    "Distribución de las actualizaciones de la aplicación de escritorio",
    "Ningún dato de la agencia",
  ],
] as const;

export default function PrivacyPage() {
  return (
    <DocumentPage
      lang="es"
      title="Política de privacidad y tratamiento de datos personales"
      lead="Esta política establece qué datos personales trata Nexus, con qué finalidades, con quién los comparte, durante cuánto tiempo los conserva y cómo pueden los titulares ejercer sus derechos."
      meta={`Versión ${PRIVACY_POLICY.version} · vigente desde el ${formatLegalDate(PRIVACY_POLICY.effectiveDate, "es-CO")}`}
      translation={{
        href: "/en/privacy",
        label: "Read in English",
        hrefLang: "en",
      }}
    >
      <h2>1. Responsable del tratamiento</h2>
      <p>
        Nexus es propiedad de {CONTROLLER.name} («MAIN»), sociedad identificada
        con NIT {CONTROLLER.nit} y domiciliada en la {CONTROLLER.address}.
        Teléfono: {CONTROLLER.phone}. Correo electrónico para todo asunto
        relacionado con esta política: <SupportEmailLink subject="Privacidad" />
        .
      </p>
      <p>
        Esta política se expide conforme a la ley colombiana, en particular la
        Ley 1581 de 2012 y el Decreto 1377 de 2013, compilado en el Decreto 1074
        de 2015.
      </p>

      <h2>2. Ámbito de aplicación</h2>
      <p>
        Esta política se aplica a Nexus en todas sus modalidades: la aplicación
        de escritorio, la versión web y el conector mediante el cual el agente
        de una agencia accede a Nexus. Se aplica también a este sitio.
      </p>
      <p>
        Nexus trata dos clases de datos personales, respecto de las cuales MAIN
        cumple funciones distintas:
      </p>
      <ul>
        <li>
          <strong>Datos de los usuarios de Nexus.</strong> MAIN es el
          responsable del tratamiento.
        </li>
        <li>
          <strong>Datos que una agencia registra sobre sus clientes.</strong> La
          agencia es la responsable del tratamiento: le corresponde obtener la
          autorización de sus clientes y atender sus consultas y reclamos. MAIN
          actúa como encargado y los trata únicamente para prestar el servicio,
          en los términos del <Link href="/terminos">Acuerdo de uso</Link> que
          acepta cada agencia.
        </li>
      </ul>

      <h2>3. Datos de los usuarios de Nexus</h2>
      <ul>
        <li>
          <strong>Cuenta:</strong> nombre, correo electrónico, contraseña y,
          cuando el usuario la agrega, foto de perfil. La contraseña no se
          almacena; se conserva únicamente su huella, un valor derivado de ella
          a partir del cual no es posible obtener la contraseña. Cuando el
          usuario activa la verificación en dos pasos, se almacenan su secreto y
          las huellas de los códigos de recuperación.
        </li>
        <li>
          <strong>Vinculación con cada agencia:</strong> el rol, los permisos
          adicionales y, cuando la agencia los registra, el cargo y el teléfono
          de trabajo.
        </li>
        <li>
          <strong>Seguridad:</strong> los computadores y navegadores autorizados
          para abrir la bóveda de accesos, donde la agencia guarda sus claves,
          con su nombre y las fechas en que se usaron; las sesiones; y los
          códigos de recuperación de contraseña y de verificación del correo,
          que caducan.
        </li>
        <li>
          <strong>Actividad:</strong> la bitácora de la agencia, que registra
          quién creó, modificó o eliminó cada elemento y en qué fecha, y la
          constancia de aceptación del Acuerdo de uso, con el usuario, la fecha
          y la versión aceptada.
        </li>
        <li>
          <strong>Diagnóstico:</strong> los errores de la aplicación, con el
          mensaje técnico, la pantalla, la versión, el sistema operativo y el
          usuario en que ocurrieron, y los fallos de las herramientas del
          agente.
        </li>
        <li>
          <strong>Ideas y problemas</strong> que el usuario envía desde la
          aplicación, junto con la pantalla y la versión.
        </li>
        <li>
          <strong>Facturación:</strong> el plan de la agencia, su uso, sus
          estados de cuenta en dólares y en pesos, y los datos legales de la
          agencia que figuran en ellos.
        </li>
      </ul>

      <h2>4. Datos que registra una agencia</h2>
      <ul>
        <li>
          <strong>Cartera:</strong> clientes y pólizas, con los campos que la
          agencia define en sus plantillas (identificación, contacto, bienes
          asegurados y valores, entre otros), y la evidencia de cada dato: la
          cita, la página y el documento de origen.
        </li>
        <li>
          <strong>Operación:</strong> documentos y sus archivos, tareas y su
          historial, cotizaciones de cumplimiento, correos redactados y por
          enviar, modelos de correo, referencias, flujos y criterios.
        </li>
        <li>
          <strong>Correos vinculados:</strong> Nexus lee los correos que la
          agencia vincula, en los servidores de correo que esta utiliza, y envía
          un correo únicamente cuando una persona así lo decide. La clave de
          cada correo vinculado se almacena cifrada.
        </li>
        <li>
          <strong>Bóveda:</strong> las claves se cifran en el computador de
          quien las guarda antes de su envío. Nexus almacena únicamente el texto
          cifrado y no puede leerlo ni recuperarlo.
        </li>
      </ul>

      <h2>5. Finalidades del tratamiento</h2>
      <p>
        Los datos se tratan para prestar el servicio, proteger las cuentas,
        brindar soporte, corregir fallos y emitir los estados de cuenta. Con
        esas finalidades, Nexus envía por correo electrónico los códigos de
        recuperación de contraseña y de verificación del correo, así como los
        estados de cuenta.
      </p>
      <p>
        MAIN no vende, cede ni comparte los datos de una agencia, y no los
        consulta salvo para prestar el servicio, a solicitud de la agencia o
        para corregir un fallo. Nexus no utiliza servicios de analítica de
        terceros ni publicidad.
      </p>

      <h2>6. El agente de la agencia</h2>
      <p>
        Nexus no incorpora inteligencia artificial propia. Cada agencia puede
        conectar, mediante el conector de Nexus,{" "}
        <strong>el asistente que elija, con su propia cuenta</strong>: Claude,
        de Anthropic, u otro compatible, como ChatGPT, de OpenAI.
      </p>
      <ul>
        <li>
          La información que el agente consulta por medio del conector
          (clientes, pólizas, correos y documentos) se transmite al proveedor de
          ese asistente por decisión de la agencia, y se trata conforme a la
          cuenta y a las condiciones que la agencia tiene con dicho proveedor.
          La agencia decide qué conectar y puede retirar la conexión en Nexus en
          cualquier momento.
        </li>
        <li>
          La conexión de la agencia solo puede consultar y realizar lo que
          permiten los permisos del agente. Cuando un usuario conecta su propio
          asistente («Mi asistente»), esa conexión solo puede consultar y
          realizar lo que permite el rol de ese usuario, y la información
          consultada se transmite al proveedor de la cuenta con la que se
          conectó.
        </li>
        <li>
          Para mantener la conexión, Nexus almacena la huella de las
          credenciales de acceso y de renovación, y no las credenciales mismas,
          junto con el nombre del programa conectado, el usuario que la aprobó y
          las fechas en que se usó.
        </li>
        <li>
          Los archivos que el agente lee o carga se transmiten mediante enlaces
          que caducan a los treinta (30) minutos.
        </li>
        <li>
          Si la agencia configura un disparador para avisar a su asistente (una
          rutina de Claude, un agente de ChatGPT o una dirección propia), Nexus
          le envía avisos que contienen únicamente identificadores y la
          descripción del evento, nunca datos de clientes. La clave del
          disparador se almacena cifrada.
        </li>
      </ul>
      <p>
        La guía <Link href="/agente">Conectar Claude con Nexus</Link> describe
        cómo se conecta el agente y qué puede hacer.
      </p>

      <h2>7. Proveedores con los que se comparten los datos</h2>
      <p>
        MAIN comparte los datos únicamente con los proveedores que hacen
        funcionar Nexus, y solo en la medida en que cada uno los necesita:
      </p>
      <DocumentTable
        caption="Proveedores de Nexus"
        head={["Proveedor", "Finalidad", "Datos"]}
        rows={PROVIDERS}
      />
      <p>
        La información que el agente consulta por medio del conector se
        transmite al asistente que conecta la agencia, con su propia cuenta,
        según se describe en el numeral 6.
      </p>

      <h2>8. Almacenamiento y transferencia internacional</h2>
      <p>
        Los datos se almacenan en los servidores de Convex, ubicados en Estados
        Unidos. La agencia autoriza este almacenamiento fuera de Colombia en el
        Acuerdo de uso.
      </p>
      <p>
        La aplicación de escritorio guarda además en el computador sus ajustes,
        la sesión y los registros de las actualizaciones. En el computador del
        propietario de la agencia guarda también la carpeta de documentos de la
        agencia, que Nexus mantiene como copia.
      </p>

      <h2>9. Medidas de seguridad</h2>
      <p>
        Las comunicaciones se cifran y cada usuario accede con su propia cuenta
        y sus permisos. Las contraseñas se almacenan como huella; las claves de
        los correos vinculados, cifradas; y la bóveda se cifra en el computador
        antes de su envío.
      </p>
      <p>
        Si ocurre un incidente de seguridad que afecte los datos de una agencia,
        MAIN lo informará al propietario de la agencia dentro de las setenta y
        dos (72) horas siguientes a su conocimiento.
      </p>

      <h2>10. Conservación y vigencia de las bases de datos</h2>
      <p>Los datos se conservan durante los siguientes plazos:</p>
      <ul>
        <li>
          Los datos de la agencia, mientras esta use Nexus. Los usuarios con el
          permiso correspondiente pueden eliminar registros desde la aplicación;
          lo que se elimina en Nexus se elimina también de la carpeta de
          documentos.
        </li>
        <li>
          Durante una suspensión o tras la terminación del servicio, treinta
          (30) días calendario, para que la agencia pueda exportarlos. Vencido
          ese plazo, se eliminan.
        </li>
        <li>
          Los registros de errores y de fallos de las herramientas, treinta (30)
          días.
        </li>
        <li>
          Los enlaces de archivos del agente, treinta (30) minutos. Los códigos
          y las solicitudes de conexión, diez (10) minutos.
        </li>
      </ul>
      <p>
        En consecuencia, la base de datos de cada agencia permanece vigente
        mientras la agencia use Nexus y hasta treinta (30) días calendario
        después de la terminación del servicio.
      </p>

      <h2>11. Este sitio</h2>
      <p>
        Este sitio no utiliza cookies, analítica ni servicios de terceros.
        Únicamente guarda en el navegador el tema elegido (claro u oscuro). Su
        publicación está a cargo de Vercel.
      </p>

      <h2>12. Derechos de los titulares</h2>
      <p>
        Conforme a la Ley 1581 de 2012, el titular de los datos tiene derecho a:
      </p>
      <ul>
        <li>Conocer, actualizar y rectificar sus datos.</li>
        <li>Solicitar prueba de la autorización otorgada.</li>
        <li>Ser informado sobre el uso que se ha dado a sus datos.</li>
        <li>
          Solicitar la supresión de sus datos o revocar la autorización, cuando
          no exista un deber legal o contractual de conservarlos.
        </li>
        <li>
          Presentar quejas ante la Superintendencia de Industria y Comercio.
        </li>
      </ul>

      <h2>13. Procedimiento para consultas y reclamos</h2>
      <ul>
        <li>
          <strong>Usuarios de Nexus:</strong> el titular debe escribir a{" "}
          <SupportEmailLink subject="Privacidad" /> desde el correo electrónico
          asociado a su cuenta. Las consultas se atienden en un plazo máximo de
          diez (10) días hábiles y los reclamos en un plazo máximo de quince
          (15) días hábiles, conforme a la ley. El nombre y la foto de perfil
          pueden modificarse directamente en la aplicación, en «Tu perfil».
        </li>
        <li>
          <strong>Clientes de una agencia:</strong> la agencia es la responsable
          del tratamiento de sus datos. El titular debe dirigir su consulta o
          reclamo a esa agencia.
        </li>
      </ul>

      <h2>14. Modificaciones</h2>
      <p>
        Toda modificación de esta política se publicará en esta página, con su
        número de versión y su fecha de entrada en vigencia.
      </p>
    </DocumentPage>
  );
}
