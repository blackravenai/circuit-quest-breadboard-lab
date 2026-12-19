# The third light · Can a blink be wrong and still be on time?

Two versions of [this Arduino Uno sketch](../sketch.ino) blink green, red, green. Both start the next cycle after five seconds. **One red flash is 100 ms too short.** How would you catch it without watching the LEDs?

Run a local test of the compiled sketch with [AVR8js](https://github.com/wokwi/avr8js). No board, cloud service or browser simulator is needed. The test reads two digital outputs on a virtual Uno.

## Before you run it

Keep this folder next to the original sketch, as shown below. If you already changed the sketch during [the light puzzle](../), use a fresh copy for this test.

```text
third-light/
├── sketch.ino
└── test/
    ├── check.cjs
    ├── uno.cjs
    └── package.json
```

Install [Node.js](https://nodejs.org/) 20 or later with npm and [Arduino CLI](https://docs.arduino.cc/arduino-cli/installation/). Open a terminal in this **test** folder. If you already have the Arduino AVR Boards core installed, skip the first two commands.

```sh
arduino-cli core update-index
arduino-cli core install arduino:avr
npm install --ignore-scripts --no-audit --no-fund
```

The initial setup needs internet access. The test compiles a temporary copy of the sketch. It never uploads firmware or edits your source file.

## 1. Check the original

```sh
npm test
```

Expect **PASS** and exit code 0. Each row is an edge, the instant an output changes. A 1 means the pin is high. A 0 means it is low. Times start at the first rising edge.

| Time in ms | D12 · green | D13 · red and board light L | What changed |
| ---: | :---: | :---: | --- |
| 0 | 1 | 0 | Green turns on |
| 600 | 0 | 0 | Green turns off |
| 1,000 | 0 | 1 | Red turns on |
| 1,600 | 0 | 0 | Red turns off |
| 2,000 | 1 | 0 | Green turns on |
| 2,600 | 0 | 0 | Green turns off |
| 5,000 | 1 | 0 | Next cycle starts |

## 2. Break one flash

The demo changes only the middle beat in memory. It shortens the on time from 600 to 500 ms and lengthens the off time from 400 to 500 ms. **Predict which edge will move.**

```sh
npm run demo
```

Expect **FAIL** and exit code 1. This failure is intentional. Look at the observed times below, rounded to the nearest millisecond.

```text
                      red on       red off      green on
Original              1,000        1,600        2,000
Changed               1,000        1,500        2,000
```

Only edge 4 moves. The red pulse ends early and the longer gap absorbs the difference. Counting flashes or comparing only rising edges misses this bug. Run `npm test` again to see the original pass.

## 3. Try a different failure

In a spare copy, change `ROUND_2` from 13 to 12 in `sketch.ino` and run `npm test`. Which row has the right time but the wrong output? Check the two pin values on row 3.

## How it works

[check.cjs](check.cjs) holds the expected trace, independently of the sketch. It checks the order, count, output states and timing of all seven changes. The ±1 ms allowance accommodates small timing differences in the compiled code. An extra edge, missing edge or wrong output fails the test.

[uno.cjs](uno.cjs) compiles the sketch for `arduino:avr:uno`, loads the resulting Intel HEX into the emulator and advances the processor and Timer0. It records changes on port B bits 4 and 5 at 16,000 simulated clock cycles per millisecond. The test allows up to 100 ms for startup and observes 5,050 ms from the first edge. The loader handles the simple HEX records emitted for this example.

The test checks digital pin timing only. It cannot establish that an LED is wired correctly or bright enough. The Uno's [built-in L indicator](https://docs.wokwi.com/parts/wokwi-arduino-uno) follows D13, so there are only two independent outputs to test.

If the test reports **Could not complete the test**, check that `arduino-cli version` works, `arduino-cli core list` includes `arduino:avr`, and you installed the npm dependency from this directory. A setup error exits with code 2.

Tested with Node.js 24.6.0, Arduino CLI 1.5.1, Arduino AVR Boards 1.8.8 and AVR8js 0.21.0.
