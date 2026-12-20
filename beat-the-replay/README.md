# Beat the Replay

Does turning one dial send the same command to four motors? Can a yellow LED charge an attack? Make four predictions, watch what happened and explain one answer you would change.

**[Get the two files](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/tag/v1.12.0)** · About 6–10 minutes · One screen · No parts, names or accounts needed for offline play

## Run a room vote

1. Save **Circuit-Quest-Beat-the-Replay.html**. Open the downloaded file in a modern browser with JavaScript on. Both Circuit Quest recordings and their captions are inside it. Keep the volume off if you prefer.
2. Pick **Host a group vote**. Ask for a show of one to four fingers for A to D. In a tie, hear both arguments before the vote. Press a letter or number, then Enter, or use the buttons.
3. After four votes, play the 15-second bench capture. Ask which number tells you how fast a motor actually spins. Read the text replay if the video cannot play.
4. Try the LED round and check the eight-second Bug Hunt move. Ask why a 220 Ω resistor would miss the target. Restart to clear the room’s score.

The offline file runs locally. It contains no ads, store links, external requests or score collection. The optional spreadsheet route uses a separate service.

## Host a quiz in Kahoot!

Save **Circuit-Quest-Motors-and-Bug-Hunt.xlsx** and use [Kahoot’s spreadsheet import instructions](https://support.kahoot.com/hc/en-us/articles/115002812547-How-to-import-questions-from-a-spreadsheet-to-your-kahoot). Choose **Import spreadsheet** in the creator. Check the eight answers before hosting. The spreadsheet uses the official template and contains questions only. Use the HTML file for the replays and explanations. An account and internet connection are needed for the service. No listing or endorsement by Kahoot is implied.

<details>
<summary>Show the answer key and two discussion prompts</summary>

1. **B · Only ESC1** — At the far left, the dial selects only the first channel, so ESC2 through ESC4 stay at zero.
2. **D · 20% each** — The dial selects how many controllers get the same 20% command, so there is nothing to divide by four.
3. **A · All drop to 0%** — The dial keeps the selection, but switching TEST off sends zero to every controller.
4. **C · The commands match** — The display shows the signals sent to the controllers, so you still need measurements to compare speed, power or current.
5. **C · 2.9 V** — Subtract the LED’s 2.1 V drop from the 5 V supply to get 2.9 V across the resistor.
6. **A · 390 Ω** — Divide 2.9 V by 390 Ω and multiply by 1,000 to get about 7.4 mA, inside the target range.
7. **D · Long leg (+)** — The long leg is the anode and belongs on the positive side of this circuit.
8. **B · GND (0 V)** — GND provides the return path to the supply, letting current flow through the resistor and LED.

- Four matching controller commands do not establish equal motor speeds. What would a speed sensor add?
- At a fixed 2.1 V LED drop, 2.9 V across 220 Ω gives about 13.2 mA. That exceeds this puzzle’s 5–8 mA range.

</details>

Created by the Circuit Quest team at BlackRaven AI LLC. The two recordings show a virtual test bench and an in-game circuit. Use the [test bench replay](https://www.blackravenai.com/apps/circuit-quest/warm-ups/four-motors/watch/) and [interactive LED puzzle](https://www.blackravenai.com/apps/circuit-quest/resistor-challenge/?try=short) for a second look.
