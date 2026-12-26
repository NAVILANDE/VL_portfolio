function Sparkline({ path }: { path: string }) {
  return (
    <svg className="ops-sparkline" viewBox="0 0 180 42" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="12" x2="180" y2="12" />
      <line x1="0" y1="29" x2="180" y2="29" />
      <path d={path} />
    </svg>
  );
}

export function ObservabilityGraph() {
  return (
    <div
      className="observability-graph"
      role="img"
      aria-label="Illustrative SRE observability console showing request flow, metric traces and log events"
    >
      <div className="ops-console">
        <div className="ops-console-header">
          <span className="ops-console-brand">
            <i className="ops-status-dot" /> VAISHNAVI / SRE CONSOLE
          </span>
          <span className="ops-console-state"><i /> SYSTEMS NOMINAL</span>
          <span className="ops-demo-label">SIMULATED</span>
        </div>
        <div className="ops-console-heading">
          <span>TELEMETRY SIGNALS</span>
          <span>METRICS / LOGS / TRACES</span>
        </div>
        <div className="ops-metrics">
          <div className="ops-metric">
            <span>REQUEST RATE</span>
            <Sparkline path="M0 32 L18 29 L34 31 L51 17 L68 23 L84 12 L101 19 L117 11 L134 17 L151 8 L168 12 L180 5" />
          </div>
          <div className="ops-metric">
            <span>LATENCY</span>
            <Sparkline path="M0 25 L18 23 L34 28 L51 18 L68 22 L84 16 L101 25 L117 19 L134 21 L151 10 L168 16 L180 12" />
          </div>
          <div className="ops-metric">
            <span>ERROR SIGNAL</span>
            <Sparkline path="M0 31 L18 31 L34 27 L51 31 L68 29 L84 30 L101 19 L117 29 L134 28 L151 31 L168 24 L180 27" />
          </div>
        </div>
        <div className="ops-console-subhead">REQUEST PATH / SERVICE HEALTH</div>
        <div className="ops-flow">
          <span className="ops-flow-node">INGRESS</span>
          <span className="ops-flow-node">SERVICE</span>
          <span className="ops-flow-node">TELEMETRY</span>
          <span className="ops-flow-node">ALERTS</span>
          <i className="ops-flow-packet" />
        </div>
        <div className="ops-log-stream">
          <div className="ops-log-row">
            <i className="ops-log-dot" /> <span className="ops-log-level">TRACE</span>
            <span>request span linked to service</span>
          </div>
          <div className="ops-log-row">
            <i className="ops-log-dot" /> <span className="ops-log-level">METRIC</span>
            <span>latency histogram updated</span>
          </div>
          <div className="ops-log-row">
            <i className="ops-log-dot" /> <span className="ops-log-level">CHECK</span>
            <span>alert thresholds evaluated</span>
          </div>
        </div>
        <div className="ops-console-footer">
          <span>OBSERVABILITY / INCIDENT RESPONSE</span>
          <span>● SIGNAL FLOW ACTIVE</span>
        </div>
      </div>
    </div>
  );
}