// Disk scheduling algorithms.
//
// Each algorithm builds an ordered list of cylinder visits.
// The common calculation then measures the distance between visits.
//
// OUTPUT: { algorithm, head, direction, maxCylinder, order, steps, total, average }

const round = (value) => Math.round(value * 100) / 100;

export const DISK_ALGOS = [
  { id: 'fcfs', name: 'FCFS — First Come First Serve', needsDirection: false },
  { id: 'sstf', name: 'SSTF — Shortest Seek Time First', needsDirection: false },
  { id: 'scan', name: 'SCAN — Elevator algorithm', needsDirection: true },
  { id: 'cscan', name: 'C-SCAN — Circular SCAN', needsDirection: true },
  { id: 'look', name: 'LOOK', needsDirection: true },
  { id: 'clook', name: 'C-LOOK — Circular LOOK', needsDirection: true },
];

/*
 * 1) Visit list builder
 * Entries have the form { value, jump? }.
 * A jump marks the return movement used by C-SCAN and C-LOOK.
 */
function buildVisits(type, requests, head, direction, maxCylinder) {
  const entries = [];
  const add = (value, jump = false) => {
    const last = entries[entries.length - 1];
    if (last && last.value === value) {
      if (jump) last.jump = true; // Mark a repeated position as a jump.
      return;
    }
    entries.push({ value, jump });
  };

  // Divide requests by their position relative to the head.
  const lower = requests.filter((r) => r <= head).sort((a, b) => a - b);
  const lowerDesc = [...lower].reverse();
  const higher = requests.filter((r) => r > head).sort((a, b) => a - b);
  const higherDesc = [...higher].reverse();

  switch (type) {
    // FCFS: visit requests in their original order.
    case 'fcfs':
      requests.forEach((r) => add(r));
      break;

    // SSTF: select the closest pending request at each step.
    case 'sstf': {
      let current = head;
      const pending = [...requests];
      while (pending.length) {
        pending.sort((a, b) => Math.abs(a - current) - Math.abs(b - current) || a - b);
        current = pending.shift();
        add(current);
      }
      break;
    }

    // SCAN: move to the disk edge, then reverse direction.
    case 'scan':
      if (direction === 'right') {
        higher.forEach((v) => add(v));
        add(maxCylinder);
        lowerDesc.forEach((v) => add(v));
      } else {
        lowerDesc.forEach((v) => add(v));
        add(0);
        higher.forEach((v) => add(v));
      }
      break;

    // C-SCAN: move to an edge, jump to the other edge, and continue.
    case 'cscan':
      if (direction === 'right') {
        higher.forEach((v) => add(v));
        add(maxCylinder);
        add(0, true);
        lower.forEach((v) => add(v));
      } else {
        lowerDesc.forEach((v) => add(v));
        add(0);
        add(maxCylinder, true);
        higherDesc.forEach((v) => add(v));
      }
      break;

    // LOOK: reverse at the last request instead of the disk edge.
    case 'look':
      if (direction === 'right') {
        higher.forEach((v) => add(v));
        lowerDesc.forEach((v) => add(v));
      } else {
        lowerDesc.forEach((v) => add(v));
        higher.forEach((v) => add(v));
      }
      break;

       // C-LOOK: jump between the outermost requests.
    case 'clook':
      if (direction === 'right') {
        higher.forEach((v) => add(v));
        if (lower.length) lower.forEach((v, i) => add(v, i === 0));
        else if (higher.length) add(higher[0], true);
      } else {
        lowerDesc.forEach((v) => add(v));
        if (higher.length) higherDesc.forEach((v, i) => add(v, i === 0));
        else if (lower.length) add(lowerDesc[0], true);
      }
      break;

    default:
      throw new Error(`"${type}" is not implemented yet`);
  }

  return entries;
}

/*
 * 2) Disk solver entry point
 * requests: cylinder positions; head: current head position.
 * options: { direction: 'left' | 'right', maxCylinder: 199 }
 */
export function runDisk(type, requests, head, options = {}) {
  const direction = options.direction === 'left' ? 'left' : 'right';
  const maxCylinder = options.maxCylinder ?? 199;

  const entries = buildVisits(type, requests, head, direction, maxCylinder);

  // Calculate movement distances from the visit list.
  const steps = [];
  let current = head;
  let cumulative = 0;

  for (const entry of entries) {
    const distance = Math.abs(entry.value - current);
    cumulative += distance;
    steps.push({
      from: current,
      to: entry.value,
      distance,
      cumulative,
      jump: Boolean(entry.jump),
    });
    current = entry.value;
  }

  return {
    algorithm: type, // Keep the algorithm ID separate from the route's type.
    head,
    direction,
    maxCylinder,
    order: entries.map((e) => e.value),
    steps,
    total: cumulative,
    average: requests.length ? round(cumulative / requests.length) : 0,
  };
}