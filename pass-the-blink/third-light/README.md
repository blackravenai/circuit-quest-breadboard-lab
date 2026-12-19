# The third light

You added **two** LEDs to a virtual Arduino Uno. Watch the tiny light marked **L** on the board. Which of your LEDs does it copy?

A five-minute prediction game for two people. One screen, no parts. Use the trace below on its own or try the simulation.

| Beat | 1 | 2 | 3 | Long pause |
| --- | :---: | :---: | :---: | :---: |
| Pin 12 · green | ON | — | ON | — |
| Pin 13 · red | — | ON | — | — |
| Board light **L** | ? | ? | ? | — |

**Write down a prediction.** Does L follow green, red, or every flash? Each beat starts with 600 ms of light and ends with 400 ms of darkness. The extra two-second pause separates messages.

## Test your guess

1. Open a [new Uno simulation in Wokwi](https://wokwi.com/projects/new/arduino-uno) in a fresh tab. Leave any existing project alone.
2. Copy the contents of [diagram.json](diagram.json) into the new project's **diagram.json** tab, replacing the starter diagram. Do the same with [sketch.ino](sketch.ino) in **sketch.ino**.
3. Start the simulation. Ignore the power light. Watch L for a whole cycle after the long pause.
4. Stop the simulation. In the sketch, change just `const int ROUND_2 = 13;` to `const int ROUND_2 = 12;`. Predict how many times L will light during the next message. Run it again.

<details>
<summary>Check your prediction</summary>

L follows **pin 13**, the red LED. In the first message, L blinks once, on beat two. After the change, all three flashes go to pin 12. Green blinks three times. Red and L stay dark during the message.

The two external LEDs each have their own 220 Ω resistor. The indicator on the Uno is already connected to pin 13. The sketch only has to drive two pins to light three LEDs.

**Swap roles.** Put the middle flash back on pin 13. Can you make L flash twice while keeping the first flash green? Ask your partner to predict the line you edited.

</details>

## Make a message out of a score

[Try to beat two hits in Stop on Gold](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/#run=101). Play all three rounds. A hit means **12** and a miss means **13**. Put your three numbers into the sketch in order. Can your partner recover your score by watching **only L**?

<details>
<summary>How to read the score</summary>

Count the flashes of L during one message. Subtract that count from three. A completely dark L is a perfect score if you know a whole message played. Without a timing cue, you cannot tell a perfect run from a stopped program just by watching L.

</details>

## Can a blink be wrong and still be on time?

[Try the timing test](test/) on a virtual Uno. Catch a 100 ms error even when the next flash starts on time. You’ll need Node.js and Arduino CLI.

Made by BlackRaven AI for Circuit Quest. The browser game and exercise are free. No app required. The optional app offers in-app purchases.

**Reference** · [Uno indicators and pin names](https://docs.wokwi.com/parts/wokwi-arduino-uno) · [LED](https://docs.wokwi.com/parts/wokwi-led) · [Resistor](https://docs.wokwi.com/parts/wokwi-resistor) · [Diagram format](https://docs.wokwi.com/diagram-format)

The two sketches were compiled for Uno and their pin timing checked in a local emulator. This is a simulation exercise. The Wokwi layout and physical hardware have not been tested.
