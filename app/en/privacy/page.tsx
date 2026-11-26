import type { Metadata } from "next";
import Link from "next/link";
import { DocumentPage, DocumentTable } from "@/components/site/document-page";
import { SupportEmailLink } from "@/components/site/support-email-link";
import { CONTROLLER, formatLegalDate, PRIVACY_POLICY } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Privacy and personal data processing policy",
  description:
    "Personal data processed by Nexus, purposes of processing, providers with which it is shared, retention periods and the procedure for data subjects to exercise their rights.",
  ...pageMetadata("/en/privacy", {
    locale: "en_US",
    es: "/privacidad",
    en: "/en/privacy",
  }),
};

// Traducción de app/privacidad/page.tsx, que es la versión que rige: un
// cambio allá se trae aquí en el mismo commit (00 §6).
const PROVIDERS = [
  [
    "Convex",
    "Database, file storage and server for Nexus and its connector",
    "All of the above",
  ],
  [
    "Vercel",
    "Hosting of the web version and of this site",
    "Technical data of each visit; agency data is transmitted directly to Convex",
  ],
  [
    "Resend",
    "Delivery of account emails and billing statements",
    "Recipient and content of those emails",
  ],
  [
    "Anthropic",
    "Receipt of notifications addressed to the agency’s Claude routine",
    "Only identifiers and a description of the event",
  ],
  [
    "OpenAI",
    "Receipt of notifications addressed to the agency’s ChatGPT agent",
    "Only identifiers and a description of the event",
  ],
  ["GitHub", "Distribution of desktop application updates", "No agency data"],
] as const;

export default function PrivacyEnPage() {
  return (
    <DocumentPage
      lang="en"
      title="Privacy and personal data processing policy"
      lead="This policy sets out which personal data Nexus processes, for what purposes, with whom it is shared, how long it is retained and how data subjects may exercise their rights."
      meta={`Version ${PRIVACY_POLICY.version} · effective ${formatLegalDate(PRIVACY_POLICY.effectiveDate, "en-US")}`}
      translation={{
        href: "/privacidad",
        label: "Leer en español",
        hrefLang: "es",
      }}
    >
      <p>
        This is a translation of the Spanish policy, which is the governing
        version.
      </p>

      <h2>1. Data controller</h2>
      <p>
        Nexus is owned by {CONTROLLER.name} (“MAIN”), a company with Colombian
        tax ID (NIT) {CONTROLLER.nit}, domiciled at {CONTROLLER.address}.
        Telephone: {CONTROLLER.phone}. Email for any matter related to this
        policy: <SupportEmailLink subject="Privacy" />.
      </p>
      <p>
        This policy is issued under Colombian law, in particular Law 1581 of
        2012 and Decree 1377 of 2013, compiled in Decree 1074 of 2015.
      </p>

      <h2>2. Scope</h2>
      <p>
        This policy applies to Nexus in all its forms: the desktop application,
        the web version and the connector through which an agency’s agent
        accesses Nexus. It also applies to this site.
      </p>
      <p>
        Nexus processes two kinds of personal data, for which MAIN performs
        different roles:
      </p>
      <ul>
        <li>
          <strong>Data about Nexus users.</strong> MAIN is the data controller.
        </li>
        <li>
          <strong>Data an agency records about its clients.</strong> The agency
          is the data controller: it is responsible for obtaining its clients’
          authorization and handling their inquiries and claims. MAIN acts as
          data processor and processes that data solely to provide the service,
          under the <Link href="/terminos">Terms of Use</Link> (in Spanish)
          accepted by each agency.
        </li>
      </ul>

      <h2>3. Data about Nexus users</h2>
      <ul>
        <li>
          <strong>Account:</strong> name, email address, password and, when the
          user adds one, a profile photo. The password is not stored; only its
          hash is retained, a value derived from it from which the password
          cannot be obtained. When the user enables two-step verification, its
          secret and the hashes of the recovery codes are stored.
        </li>
        <li>
          <strong>Membership in each agency:</strong> role, additional
          permissions and, when the agency records them, job title and work
          phone.
        </li>
        <li>
          <strong>Security:</strong> the computers and browsers authorized to
          open the access vault, where the agency keeps its passwords, with
          their name and the dates on which they were used; sessions; and
          password recovery and email verification codes, which expire.
        </li>
        <li>
          <strong>Activity:</strong> the agency’s activity log, which records
          who created, modified or deleted each item and on what date, and the
          record of acceptance of the Terms of Use, with the user, the date and
          the accepted version.
        </li>
        <li>
          <strong>Diagnostics:</strong> application errors, with the technical
          message, screen, version, operating system and user in which they
          occurred, and failures of the agent’s tools.
        </li>
        <li>
          <strong>Ideas and problems</strong> the user submits from the
          application, together with the screen and version.
        </li>
        <li>
          <strong>Billing:</strong> the agency’s plan, its usage, its billing
          statements in US dollars and Colombian pesos, and the agency’s legal
          details shown on them.
        </li>
      </ul>

      <h2>4. Data recorded by an agency</h2>
      <ul>
        <li>
          <strong>Portfolio:</strong> clients and policies, with the fields the
          agency defines in its templates (identification, contact details,
          insured assets and amounts, among others), and the evidence for each
          value: the quote, page and source document.
        </li>
        <li>
          <strong>Operations:</strong> documents and their files, tasks and
          their history, surety bond quotes, drafted and pending emails, email
          templates, references, flows and criteria.
        </li>
        <li>
          <strong>Linked email accounts:</strong> Nexus reads the email accounts
          the agency links, on the mail servers the agency uses, and sends an
          email only when a person so decides. The password of each linked email
          account is stored encrypted.
        </li>
        <li>
          <strong>Vault:</strong> passwords are encrypted on the computer of the
          person who saves them before they are sent. Nexus stores only the
          encrypted text and cannot read or recover it.
        </li>
      </ul>

      <h2>5. Purposes of processing</h2>
      <p>
        Data is processed to provide the service, protect accounts, provide
        support, fix errors and issue billing statements. For those purposes,
        Nexus sends password recovery and email verification codes, as well as
        billing statements, by email.
      </p>
      <p>
        MAIN does not sell, transfer or share an agency’s data, and does not
        access it except to provide the service, at the agency’s request or to
        fix an error. Nexus does not use third-party analytics or advertising.
      </p>

      <h2>6. The agency’s agent</h2>
      <p>
        Nexus does not include its own artificial intelligence. Through the
        Nexus connector, each agency may connect{" "}
        <strong>the assistant of its choice, under its own account</strong>:
        Claude, from Anthropic, or another compatible one, such as ChatGPT, from
        OpenAI.
      </p>
      <ul>
        <li>
          Information the agent accesses through the connector (clients,
          policies, emails and documents) is transmitted to that assistant’s
          provider by the agency’s decision, and is processed under the account
          and terms the agency has with that provider. The agency decides what
          to connect and may remove the connection in Nexus at any time.
        </li>
        <li>
          The agency’s connection may only access and perform what the agent’s
          permissions allow. When a user connects their own assistant («Mi
          asistente»), that connection may only access and perform what that
          user’s role allows, and the information accessed is transmitted to the
          provider of the account used to connect it.
        </li>
        <li>
          To maintain the connection, Nexus stores a hash of the access and
          refresh credentials, not the credentials themselves, together with the
          name of the connected program, the user who approved it and the dates
          on which it was used.
        </li>
        <li>
          Files the agent reads or uploads are transmitted through links that
          expire after thirty (30) minutes.
        </li>
        <li>
          If the agency configures a trigger to notify its assistant (a Claude
          routine, a ChatGPT agent or an address of its own), Nexus sends it
          notifications that contain only identifiers and a description of the
          event, never client data. The trigger key is stored encrypted.
        </li>
      </ul>
      <p>
        The guide <Link href="/en/agent">Connect Claude to Nexus</Link>{" "}
        describes how the agent is connected and what it can do.
      </p>

      <h2>7. Providers with which data is shared</h2>
      <p>
        MAIN shares data only with the providers that operate Nexus, and only to
        the extent each one requires:
      </p>
      <DocumentTable
        caption="Nexus providers"
        head={["Provider", "Purpose", "Data"]}
        rows={PROVIDERS}
      />
      <p>
        Information the agent accesses through the connector is transmitted to
        the assistant the agency connects, under its own account, as described
        in section 6.
      </p>

      <h2>8. Storage and international transfer</h2>
      <p>
        Data is stored on Convex servers located in the United States. The
        agency authorizes this storage outside Colombia in the Terms of Use.
      </p>
      <p>
        The desktop application also stores on the computer its settings, the
        session and update logs. On the computer of the agency’s owner it also
        stores the agency’s documents folder, which Nexus maintains as a copy.
      </p>

      <h2>9. Security measures</h2>
      <p>
        Communications are encrypted and each user signs in with their own
        account and permissions. Passwords are stored as hashes; linked email
        account passwords, encrypted; and the vault is encrypted on the computer
        before it is sent.
      </p>
      <p>
        If a security incident affects an agency’s data, MAIN will inform the
        agency’s owner within seventy-two (72) hours of becoming aware of it.
      </p>

      <h2>10. Retention and validity of the databases</h2>
      <p>Data is retained for the following periods:</p>
      <ul>
        <li>
          Agency data, for as long as the agency uses Nexus. Users with the
          corresponding permission may delete records from the application; what
          is deleted in Nexus is also removed from the documents folder.
        </li>
        <li>
          During a suspension or after termination of the service, thirty (30)
          calendar days, so that the agency may export it. After that period, it
          is deleted.
        </li>
        <li>Error and tool failure logs, thirty (30) days.</li>
        <li>
          Agent file links, thirty (30) minutes. Connection codes and requests,
          ten (10) minutes.
        </li>
      </ul>
      <p>
        Accordingly, each agency’s database remains in force for as long as the
        agency uses Nexus and for up to thirty (30) calendar days after
        termination of the service.
      </p>

      <h2>11. This site</h2>
      <p>
        This site does not use cookies, analytics or third-party services. It
        only stores the chosen theme (light or dark) in the browser. It is
        hosted by Vercel.
      </p>

      <h2>12. Rights of data subjects</h2>
      <p>Under Law 1581 of 2012, the data subject has the right to:</p>
      <ul>
        <li>Access, update and rectify their data.</li>
        <li>Request proof of the authorization granted.</li>
        <li>Be informed of how their data has been used.</li>
        <li>
          Request deletion of their data or revoke the authorization, when there
          is no legal or contractual duty to retain it.
        </li>
        <li>
          File complaints with Colombia’s Superintendence of Industry and
          Commerce.
        </li>
      </ul>

      <h2>13. Procedure for inquiries and claims</h2>
      <ul>
        <li>
          <strong>Nexus users:</strong> the data subject must write to{" "}
          <SupportEmailLink subject="Privacy" /> from the email address
          associated with their account. Inquiries are answered within a maximum
          of ten (10) business days and claims within a maximum of fifteen (15)
          business days, as required by law. Name and profile photo can be
          changed directly in the application, under «Tu perfil» (Your profile).
        </li>
        <li>
          <strong>Clients of an agency:</strong> the agency is the data
          controller for their data. The data subject must address their inquiry
          or claim to that agency.
        </li>
      </ul>

      <h2>14. Amendments</h2>
      <p>
        Any amendment to this policy will be published on this page, with its
        version number and effective date.
      </p>
    </DocumentPage>
  );
}
