# Two tests passed. Which labels are wrong?

Exactly two labels traded places on a virtual motor display. You get two readings. Both look perfect.

| Dial | ESC1 | ESC2 | ESC3 | ESC4 |
|---|---|---|---|---|
| 511 | 20% | 20% | 0% | 0% |
| 255 | 20% | 0% | 0% | 0% |

TEST is on. At 255 only the first controller gets a command. At 511 the first two do. At 512 the first three do. At 768 all four do. ESC means electronic speed controller. The percentages show the commands sent to each controller.

**Which pair traded places?** Pick before you open the answer.

<details>
<summary>Reveal the pair and the third test that proves it</summary>

At 511 the first two columns light up together. A swap across the middle would put one of those lights on the wrong side. That leaves **1 and 2** or **3 and 4**.

At 255 only column 1 lights up. If 1 and 2 had traded places, column 2 would light up instead. That leaves **3 and 4**. Neither test had to fail.

**Ask for proof.** Set the dial to 512. A clean display reads `20, 20, 20, 0`. The swapped display reads `20, 20, 0, 20`.

</details>

## Change one number

[Play the three-reading challenge in Sqlime](https://sqlime.org/#gist:d3fc09af9636b163f815fcdb305a0689) · [See the query and answer](https://gist.github.com/blackravenai/d3fc09af9636b163f815fcdb305a0689)

The dial settings 255, 511 and 768 catch five of the six swaps. Change **768** in the first VALUES line. Can you reach **6/6**? For a second round, find the smallest change that works.

## Try all six cases with SQLite

[Read the worked notebook](Two-Tests.ipynb) · [Run a copy in Colab](https://colab.research.google.com/github/blackravenai/circuit-quest-breadboard-lab/blob/main/swapped-labels/two-tests/Two-Tests.ipynb) (Google sign-in may be required) · [View the SQL](Two-Tests.sql)

Every team has one swap. All six pairs appear once. The log packs four commands into four digits. For example, `1001` means controllers 1 and 4 show 20%. The other two show zero.

1. Download **Two-Tests.sql** using GitHub’s raw download option. Run `sqlite3 -header -column :memory: < Two-Tests.sql` in its folder, or paste the query into SQLite. The query contains all 36 observations.
2. Change `WHERE dial IN (511, 255)` to `WHERE dial IN (511)`. Each surviving row is a possible swap. Which teams have more than one?
3. Race a partner. Pick any second dial reading from 255, 256, 512, 768 and 1023. Which choices leave exactly one row per team? TEST is off at 1023.
4. For a harder round, allow a perfectly labeled display by adding `('none', '1234')` to the list of swaps. Can two tests still settle every case?

<details>
<summary>Host key · Check the reasoning</summary>

At 511, Kite, Kestrel, Raven and Swift each reveal their pair. Falcon and Robin each leave two possibilities. Pick **255** or **512** to tell those two apart. The dial at 256 repeats the same two active channels as 511. At 768 every command is on. With TEST off at 1023 every command is zero.

| Team | Swapped columns |
|---|---|
| Falcon | 1 and 2 |
| Kestrel | 1 and 4 |
| Kite | 2 and 4 |
| Raven | 2 and 3 |
| Robin | 3 and 4 |
| Swift | 1 and 3 |

When a clean display is allowed, a pair of tests leaves at least one adjacent pair with identical commands in both readings. Use three boundaries to remove the last doubt. Try 255, 511 and 512.

</details>

[Try the matching Excel cases](../) · [Solve one by tapping two columns](https://www.blackravenai.com/apps/circuit-quest/warm-ups/four-motors/#swap)

## Check it against the simulation

[Watch the actual bench recordings](https://www.blackravenai.com/apps/circuit-quest/warm-ups/four-motors/) or open Circuit Quest on the [App Store](https://apps.apple.com/app/apple-store/id6819515995?pt=128392373&ct=cq_sql_bench&mt=8) or [Google Play](https://play.google.com/store/apps/details?id=com.blackravenai.circuitquest&referrer=utm_source%3Dcircuitquest%26utm_medium%3Dweb%26utm_campaign%3Dcq_sql_bench).

Open **Hub → Missions → Robotics & Drones → Four-Motor Test Bench → Try free preview**. Run the simulation. Put POT1 just past halfway and hold TEST. Which row stays at zero? Compare that clean display with Robin’s log. The swap is part of this puzzle only.

The preview doesn't save XP or progress. Outside the free rotation, full mission access requires Plus. This activity uses synthetic command logs and needs no hardware.

Made by the Circuit Quest team at BlackRaven AI LLC.
