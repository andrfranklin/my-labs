import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import path from 'path';
import { Worker } from 'worker_threads';
import { sum } from './workers/sum';

const ITERATIONS = 1e10;
@Injectable()
export class AppService {
  instantProcessTask(): string {
    return 'instantProcessTask result: 0';
  }

  async longProcessTask(): Promise<string> {
    const result: string = await new Promise((resolve) => {
      const sumResult = sum({ from: 0, to: ITERATIONS });
      resolve(sumResult.toString());
    });
    return (
      'longProcessTask result: ' +
      new Intl.NumberFormat().format(parseInt(result))
    );
  }

  async nonBlockingTask(): Promise<string> {
    // Create a new worker thread to perform the sum calculation
    const makeSum = new Worker(path.resolve(__dirname, 'workers/sum.js')); //js because the worker file is compiled to js with nestjs build process

    const result: string = await new Promise((resolve, reject) => {
      makeSum.on('message', (result: string) => {
        resolve(result);
      });
      makeSum.once('error', reject);
      makeSum.once('exit', (code) => {
        if (code !== 0) reject(new Error(`Worker stopped with code ${code}`));
      });
      makeSum.postMessage({ from: 0, to: ITERATIONS });
    });
    return (
      'nonBlockingTask result: ' +
      new Intl.NumberFormat().format(parseInt(result))
    );
  }

  @Cron(CronExpression.EVERY_10_SECONDS)
  async handleLongProcessCron(): Promise<void> {
    // This cron blocks the entire API each 10 seconds
    try {
      console.log('Cron started:', new Date());
      const result = await this.longProcessTask();
      console.log('Cron executed:', result);
    } catch (err) {
      console.error('Cron error:', err);
    }
  }
}
