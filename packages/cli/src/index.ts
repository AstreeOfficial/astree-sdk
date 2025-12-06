#!/usr/bin/env node
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

yargs(hideBin(process.argv))
  .command('create-app <name>', 'Create a new Astree app', (y) => y.positional('name', { type: 'string' }), (argv) => {
    console.log(`Creating app: ${argv.name}`);
  })
  .command('build-circuit', 'Build a circuit (mock)', () => {}, () => {
    console.log('Building circuit (mock)');
  })
  .command('deploy', 'Deploy something (mock)', () => {}, () => {
    console.log('Deploying (mock)');
  })
  .demandCommand(1)
  .strict()
  .parse();
