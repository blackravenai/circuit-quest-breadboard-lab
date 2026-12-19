'use strict';

const { execFileSync } = require('node:child_process');
const { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

// Arduino CLI needs a sketch folder matching the .ino filename.
// Build a private copy and keep all generated files outside the source sketch.
function compile(source) {
  const dir = mkdtempSync(join(__dirname, '.timing-'));
  try {
    const sketch = join(dir, 'ThirdLight');
    const build = join(dir, 'build');
    mkdirSync(sketch);
    writeFileSync(join(sketch, 'ThirdLight.ino'), source);
    execFileSync('arduino-cli', [
      'compile', '--fqbn', 'arduino:avr:uno', '--build-path', build, sketch
    ], { stdio: ['ignore', 'ignore', 'inherit'], timeout: 120000 });
    return readFileSync(join(build, 'ThirdLight.ino.hex'), 'utf8');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The small Uno sketch uses Intel HEX data records and an end marker.
// Load only this format. Never execute the compiled firmware on the host.
function readFlash(hex) {
  const bytes = Buffer.alloc(32768);
  for (const line of hex.trim().split(/\r?\n/)) {
    if (!/^:([0-9a-f]{2}){5,}$/i.test(line)) throw new Error('Bad HEX record.');
    const record = Buffer.from(line.slice(1), 'hex');
    const size = record[0];
    const address = record.readUInt16BE(1);
    const type = record[3];
    if (record.length !== size + 5 || record.reduce((a, b) => a + b, 0) % 256) {
      throw new Error('Bad HEX record length or checksum.');
    }
    if (type === 1 && size === 0) {
      return Uint16Array.from({ length: bytes.length / 2 }, (_, i) => bytes.readUInt16LE(2 * i));
    }
    if (type !== 0 || address + size > bytes.length) throw new Error('Unsupported Uno HEX record.');
    record.copy(bytes, address, 4, 4 + size);
  }
  throw new Error('Missing HEX end marker.');
}

function runUno(source) {
  const { CPU, AVRTimer, AVRIOPort, portBConfig, timer0Config, avrInstruction } = require('avr8js');
  const cyclesPerMs = 16000; // 16 MHz
  const cpu = new CPU(readFlash(compile(source)));
  new AVRTimer(cpu, timer0Config); // Arduino delay() relies on Timer0.
  const port = new AVRIOPort(cpu, portBConfig);
  const trace = [];
  const mask = 0b00110000; // Port B bit 4 = D12, bit 5 = D13.
  let start;
  let deadline = 100 * cyclesPerMs; // Allow 100 ms for startup.
  port.addListener((value, previous) => {
    if (((value ^ previous) & mask) === 0) return;
    if ((cpu.data[portBConfig.DDR] & mask) !== mask) {
      throw new Error('Both D12 and D13 must be configured as outputs.');
    }
    if (start === undefined) {
      start = cpu.cycles;
      deadline = start + 5050 * cyclesPerMs;
    }
    trace.push([(cpu.cycles - start) / cyclesPerMs, (value >> 4) & 1, (value >> 5) & 1]);
  });
  // Allow a short startup, then observe one 5 s cycle and its first repeat.
  // The eighth edge is already a failure. Bound the work even on a broken sketch.
  while (cpu.cycles < deadline && trace.length < 8) {
    avrInstruction(cpu);
    cpu.tick();
  }
  return trace;
}

module.exports = { runUno };
