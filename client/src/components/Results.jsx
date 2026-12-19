import GanttChart from './GanttChart.jsx';
import MetricsGrid from './MetricsGrid.jsx';
import ProcessTable from './ProcessTable.jsx';
import HeadMovementChart from './HeadMovementChart.jsx';
import DiskTable from './DiskTable.jsx';
import CompareTable from './CompareTable.jsx';
import { buildColorMap } from '../utils.js';

export default function Results({ result, input }) {
  if (!result) return null;

  if (result.type === 'cpu') {
    const colorMap = buildColorMap(result.processes.map((p) => p.pid));
    return (
      <section className="results">
        <h2>
          {result.algorithmName}
          {result.quantum ? ` · quantum ${result.quantum}` : ''}
        </h2>

        {input?.type === 'cpu' && (
  <div className="teaching-section">
    <h3 className="section-heading">
      <span className="section-number">2</span>
      Process table
    </h3>

    <table className="tbl">
      <thead>
        <tr>
          <th>Process</th>
          <th>Arrival time</th>
          <th>Burst time</th>
        </tr>
      </thead>
      <tbody>
        {input.processes.map((process, index) => (
          <tr key={index}>
            <td>P{index + 1}</td>
            <td>{process.at}</td>
            <td>{process.bt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
        <h3 className="section-heading">
          <span className="section-number">3</span>
          Gantt chart
        </h3>

        <GanttChart gantt={result.gantt} colorMap={colorMap} />

        <div className="teaching-section">
  <h3 className="section-heading">
    <span className="section-number">4</span>
    Execution walkthrough
  </h3>

  <ol className="walkthrough">
    {result.gantt.map((segment, index) => (
      <li key={index}>
        <strong>{segment.start}–{segment.end}:</strong>{' '}
        {segment.idle
          ? 'CPU is idle.'
          : `${segment.pid} runs for ${segment.end - segment.start} time units.`}
      </li>
    ))}
  </ol>
</div>


        

        <h3 className="section-heading">
  <span className="section-number">5</span>
  Per-process results
</h3>
<ProcessTable processes={result.processes} colorMap={colorMap} />

<h3 className="section-heading">
  <span className="section-number">6</span>
  Summary metrics
</h3>
<MetricsGrid metrics={result.metrics} />

<h3 className="section-heading">
  <span className="section-number">7</span>
  Algorithm comparison
</h3>
<CompareTable comparison={result.comparison} mode="cpu" />
      </section>
    );
  }

  // disk
  return (
    <section className="results">
      <h2>{result.algorithmName} · direction: {result.direction}</h2>

      {input?.type === 'disk' && (
  <div className="teaching-section">
    <h3 className="section-heading">
      <span className="section-number">2</span>
      Request queue
    </h3>

    <p className="order-line">
      <strong>Initial head:</strong> {input.head}
    </p>
    <p className="order-line">
      <strong>Requests:</strong> {input.requests.join(' → ')}
    </p>
  </div>
)}

      <p className="order-line">
        <strong>Order:</strong> {[result.head, ...result.order].join(' → ')}
      </p>
      <p className="order-line">
        <strong>Total seek distance:</strong> {result.total} cylinders · <strong>Average:</strong> {result.average}
      </p>

      <h3 className="section-heading">
         <span className="section-number">3</span>
           Head movement chart
      </h3>

      <HeadMovementChart steps={result.steps} head={result.head} maxCylinder={result.maxCylinder} />

      <div className="teaching-section">
  <h3 className="section-heading">
    <span className="section-number">4</span>
    Service-order walkthrough
  </h3>

  <ol className="walkthrough">
    {result.steps.map((step, index) => (
      <li key={index}>
        <strong>{step.from} → {step.to}:</strong>{' '}
        Move {step.distance} cylinders
        {step.jump ? ' (return jump)' : ''}.
        {' '}Cumulative movement: {step.cumulative}.
      </li>
    ))}
  </ol>
</div>

      <h3 className="section-heading">
  <span className="section-number">5</span>
  Movement table
</h3>
<DiskTable steps={result.steps} />

<h3 className="section-heading">
  <span className="section-number">6</span>
  Summary metrics
</h3>
<p className="order-line">
  <strong>Total head movement:</strong> {result.total} cylinders
</p>
<p className="order-line">
  <strong>Average movement:</strong> {result.average} cylinders per request
</p>

<h3 className="section-heading">
  <span className="section-number">7</span>
  Algorithm comparison
</h3>
<CompareTable comparison={result.comparison} mode="disk" />
    </section>
  );
}