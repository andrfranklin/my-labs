import { parentPort } from 'node:worker_threads';

interface SumData {
  from: number;
  to: number;
}

export function sum(data: SumData): number {
  let sum = 0;

  for (let i = data.from; i < data.to; i++) {
    sum += 1;
  }

  return sum;
}

parentPort?.once('message', (ev: SumData) => {
  parentPort?.postMessage(sum(ev));
});
