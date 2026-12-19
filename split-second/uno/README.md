# Who pressed first? A GPIO sampling lab

Two players press a button each. A goes first. The board sees a tie. **Can both be right?**

Use a classic Arduino Uno R3 pin map and a desktop C++ test. You can finish the lab without a board, account or simulator.

## Predict the call

Each row is one read of Port D. Button A is D2. Button L is D3. With pull-ups, a press changes its bit from 1 to 0. Ignore the other six bits.

| Read | PIND | D3 · L | D2 · A |
| --- | --- | ---: | ---: |
| 1 | `FF` | 1 | 1 |
| 2 | `FB` | 1 | 0 |
| 3 | `F3` | 0 | 0 |

**First pass** · Cover the middle row. Did A or L press first?

**Second pass** · Uncover it. Which two edges can you see now? Why shouldn’t A score a second time on the last row?

<details>
<summary>Reveal the two calls</summary>

With two samples, both falling edges land in one interval. Either player could have gone first. A tie is the only call our rule allows. Three samples show **A, then L**. A is still held when L presses, so A has no new edge.

Try swapping the middle byte for `F7`. Now L leads. Drop the middle sample again. Both histories produce the same pair of bytes. A faster loop may help, but the missing order cannot be reconstructed from those two bytes.

</details>

## Catch a one-line bias

Suppose the code checks A first and returns immediately. Both buttons change in one interval. Who always gets the point?

[Judge.h](PortJudge/Judge.h) computes a two-bit mask of **new** presses before choosing a result. The test compares that function with a per-pin reference and a deliberately biased first-branch rule. It also swaps the players’ bits and checks that only the winner changes sides.

With both files in their original folders, run this from the `uno` directory using a C++11 compiler.

```sh
c++ -std=c++11 -Wall -Wextra -pedantic check.cpp -o judge-test
./judge-test
```

Expect 65,536 byte pairs, zero wrong calls and zero symmetry failures. The biased rule awards **4,096** tied pairs to A. There are 64 possible settings of the other pins for each byte, so one transition of the two buttons represents 64 × 64 byte pairs. That count describes this exhaustive test, not a probability for real players.

**Break it on purpose.** In a copy of the header, change `case 3: return tie;` to `case 3: return left;`. Rebuild and rerun. Which two error counts go up?

## Optional Uno R3 experiment

[PortJudge.ino](PortJudge/PortJudge.ino) reads the port once per loop. In the Arduino IDE, open the sketch with its header alongside it. Select **Arduino Uno** with the AVR core. On a classic Uno R3, open the serial monitor at 115200 and send a lowercase **t**. The synthetic example prints A, L and tie on separate lines. You don’t need external buttons.

The example uses the ATmega328P [standard pin map](https://github.com/arduino/ArduinoCore-avr/blob/master/variants/standard/pins_arduino.h) and [input pull-ups](https://github.com/arduino/ArduinoCore-avr/blob/master/cores/arduino/wiring_digital.c). It’s a sampling demonstration. Contact bounce can generate multiple edges. Serial output can change the sampling interval. The desktop test checks the decision logic, not physical timing.

Built by BlackRaven AI LLC for Circuit Quest. [Try the same question with two keys in Scratch](../). The Scratch game checks the keyboard in software. These port values are a separate teaching example.
