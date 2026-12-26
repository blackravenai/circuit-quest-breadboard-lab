# Two labels got swapped

The dial reads **511** and TEST is on. The screen shows **20%, 0%, 0%, 20%** from left to right. Two column labels traded places in this simulated log. Which two?

[Download the six cases for Excel](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.11.0/Circuit-Quest-Swapped-Labels.xlsx) or play the opening case below. The workbook has no macros and runs offline. No drone, account or app needed.

## Read the bench

An ESC is an electronic speed controller. This virtual bench sends each active controller the same 20% command. The display shows the command. Motor speed would be a different measurement.

| Dial with TEST on | Controllers that get 20% |
| --- | --- |
| 0 to 255 | ESC1 |
| 256 to 511 | ESC1 and ESC2 |
| 512 to 767 | ESC1 through ESC3 |
| 768 to 1023 | All four |

Switch TEST off and all four commands return to zero.

<details>
<summary>Check the 511 reading</summary>

ESC2 and ESC4 traded labels. At 511 only ESC1 and ESC2 should show 20%. ESC2 is missing and ESC4 appears in its place.

Try 768. Every channel reads 20%, so this test cannot expose any swap. A test with one channel on and its partner off can.

</details>

## Can two perfect readings expose the swap?

[Try Robin’s two-test mystery](two-tests/). Vote first, then check six teams in the SQL notebook. The same 36 readings are built in.

## Five minutes in pairs

1. Give each team a case on **Motor log**. Pick a name in C5. Leave the answer key for later.
2. One person reads the dial and TEST column. The other names the controllers that should be active. Compare with the four display columns.
3. Enter the two swapped labels in C16 and D16. Which single row proves your answer?
4. Use C22 and D22 to check your reasoning on a correctly labeled bench. Try 511, then 512. Which channel just woke up?
5. Clear both guesses and trade cases. Can your partner choose a dial setting that hides the swap?

The logs are synthetic. [Watch three actual Circuit Quest recordings and try the selector](https://www.blackravenai.com/apps/circuit-quest/warm-ups/four-motors/). The answer key shows the controller order and a proof for each case.

## Try the original simulation

In Circuit Quest, open **Hub → Missions → Robotics & Drones → Four-Motor Test Bench**. Choose **Try free preview** and run the simulation. Preview progress and XP aren't saved. Full access outside the free rotation requires Plus.

Made by the Circuit Quest team at BlackRaven AI LLC. The spreadsheet and browser activity are free.
