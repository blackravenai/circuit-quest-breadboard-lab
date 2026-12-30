# The Lying Light

One lamp on this display changed sides. **Find the one bit to flip** so every row and column contains zero, two or four ones.

![Four rows of lamps. A shows 1010, B shows 0100, C shows 0011 and D shows 1111. Columns run from 1 to 4.](challenge.png)

<details>
<summary>Give me a clue</summary>

One person checks the rows and a partner checks the columns. Each of you should find just one line with an odd number of ones. Where do those lines meet?

</details>

<details>
<summary>Check my repair</summary>

**B3 changes from 0 to 1.** Row B goes from one lit lamp to two. Column 3 goes from three to four. Every other count stays even. This is called two-dimensional parity. The repair assumes exactly one lamp changed.

</details>

[Download the five-round offline game](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.17.0/The-Lying-Light.html) and open the file in a browser. Choose **Print four puzzle cards** for a paper round with a fold-away answer key. No account or app needed.

## Trick a friend with 16 coins

1. Place nine coins in a 3 × 3 square, any way up. Heads count as ones.
2. Add a coin at the right of each row so every row has an even number of heads.
3. Add a coin at the bottom of each column to make all four columns even. Ask your partner why the bottom row is automatically even.
4. Turn away while your partner flips one coin. Find it. Then let them flip the four corners of any rectangle. Does your test still work?

<details>
<summary>For the person running the activity</summary>

After step 2 the total number of heads is even. It is also even after step 3, so the new row must have added an even number of heads. Flipping the four corners changes two coins in each affected row and column. The checks all still pass. Ask the group what a passing test can really tell you.

</details>

**Try the signal version.** Take the first three bits of a repaired row. [Send a three-flash message](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/?duel=spark) or [try the two-LED project in Circuit Quest](../phone.md).

Made by BlackRaven AI for Circuit Quest. The paper and browser activities are free. The separate app has optional purchases.
