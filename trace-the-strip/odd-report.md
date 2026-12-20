# One probe lied

Three friends test the same hidden pin. One writes the result backwards. Can you catch the error before anyone tells you where the pin is?

**Two people · Three minutes · Paper is enough.** Cover the answers. Read each report aloud. Before you guess the hole, say which reading you would change and why.

On this virtual board each row has two separate strips. A through E share one. F through J share the other. A probe says **yes** when it touches the same strip as the pin, even at the pin itself.

```text
Holes    A B C D E   F G H I J
Places   5 4 3 2 1 | 1 2 3 4 5
                   ↑
                  gap
```

## Round 1 · The twins disagree

The pin is on row 9. Exactly one report is wrong.

| Probe | A9 | E9 | J9 |
| --- | --- | --- | --- |
| Same strip as the pin? | No | Yes | No |

<details>
<summary>One more clue for the exact hole</summary>

Start at the gap. The pin is in the fourth place on its strip.

</details>

<details>
<summary>Reveal the faulty report and the pin</summary>

**Change A9 to yes.** A9 and E9 share a strip. They disagree, so one of them is wrong. That uses up the only error. Trust J9. Its “no” rules out the whole right strip.

Count E, D, C, B. The pin is at **B9**. [Replay row 9 with a working probe](https://www.blackravenai.com/apps/circuit-quest/breadboard-basics/trace/hide.html#pin=01).

</details>

## Round 2 · Everybody agrees

New pin, row 13. Exactly one report is wrong again.

| Probe | D13 | F13 | H13 |
| --- | --- | --- | --- |
| Same strip as the pin? | Yes | Yes | Yes |

<details>
<summary>One more clue for the exact hole</summary>

The pin is in the fifth place from the gap.

</details>

<details>
<summary>Reveal the faulty report and the pin</summary>

**Change D13 to no.** If the pin were on the A–E strip, F13 and H13 would both be wrong. One mistake is allowed, so the pin shares the F–J strip.

Count F, G, H, I, J. The pin is at **J13**. [Replay row 13 with a working probe](https://www.blackravenai.com/apps/circuit-quest/breadboard-basics/trace/hide.html#pin=49).

</details>

## Write a puzzle for your partner

1. Pick a secret hole. Choose two probes on one side of that row and one on the opposite side.
2. Write the three true results. Flip exactly one from yes to no or from no to yes.
3. Tell your partner the row and the three reports. Ask which result to fix.
4. Give the place number last. Without it, all five holes on the right strip look alike to the probe, as do all five on the left.

**Why three reports?** Two conflicting reports can leave you stuck. With three, turn each yes or no into a vote for a side of the gap. Two votes always point to the correct side.

[Hide a pin for a friend](https://www.blackravenai.com/apps/circuit-quest/breadboard-basics/trace/hide.html) · [Use a raised-dot map or paper](README.md)

A free activity from the Circuit Quest team at BlackRaven AI LLC. No sign-in or app required.
