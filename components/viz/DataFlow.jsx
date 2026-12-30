/* AVQ-062 draft, from the blueprint. Rendered only once the platform team confirms it (lib/confirm.js). */
const Card = ({ title, children, main }) => <div className={'df-card' + (main ? ' main on-dark' : '')}><h3>{title}</h3><p>{children}</p></div>;

export default function DataFlow() {
  return (
    <div className="dflow" role="group" aria-label="People and authorized business systems connect to AvantiQ on Microsoft Azure, where business records stay with each application, and only approved content crosses the boundary to the AI model service.">
      <div>
        <Card title="People">Sign in. Roles and permissions decide what each person can view or act on.</Card>
        <Card title="Authorized business systems">Reached only through approved tools, within authorized scope.</Card>
      </div>
      <div className="df-boundary">
        <p><b>AvantiQ on Microsoft Azure</b> Hosting, region and operational responsibility agreed per engagement</p>
        <Card title="Each application" main>Business records, reports, review decisions and results stay here.</Card>
        <Card title="Domain Studio">Reviewed, published knowledge. Retrieved within authorized scope.</Card>
        <Card title="Admin">Operational information only: identifiers, statuses, usage and cost.</Card>
        <Card title="Detailed traces">Model inputs and outputs captured only once access and retention are approved.</Card>
      </div>
      <div>
        <Card title="AI model service">Receives what the application’s approved configuration allows. Processing location and retention depend on the approved provider.</Card>
      </div>
    </div>
  );
}
