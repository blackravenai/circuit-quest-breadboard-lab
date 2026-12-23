# Two Bots · One part number

**You get one change. Would you order more precise resistors or change one robot’s supply voltage?**

Pip runs on 3.3 V. Pop runs on 5 V. Each needs a series resistor for a red LED. Your team wants to buy the same value for both. Keep each light between 3.5 and 9 mA.

[Play the two-minute puzzle](https://www.blackravenai.com/apps/circuit-quest/led-resistor-calculator/two-bots/) before opening the data. No kit, download or account needed for the puzzle.

## Choose your lab

| Format | First move |
| --- | --- |
| [Read the notebook](Two-Bots.ipynb) | Predict the result before scrolling past each code cell. Look for the two bars that overlap. |
| [Try it in Binder](https://mybinder.org/v2/gh/blackravenai/circuit-quest-breadboard-lab/main?urlpath=lab/tree/two-bots/Two-Bots.ipynb) | Run the cells in order and change the supply voltage. This temporary session may take a few minutes to open. Use sample data only and save your work locally. The notebook above includes the results if the server is busy. |
| [Open in Colab](https://colab.research.google.com/github/blackravenai/circuit-quest-breadboard-lab/blob/main/two-bots/Two-Bots.ipynb) | Change `guess` to 220 or 430, then run the first cell. Google may require a sign-in to run code. |
| [Get the Python notebook](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.3.0/Two-Bots.ipynb) | In Jupyter, use Python 3 and run the cells in order. The optional plot uses Matplotlib. |
| [Download the CSV](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.3.0/Two-Bots-Supply-Sweep.csv) | Open the file in a spreadsheet. Plot `pop_supply_V` against `shared_count`. No coding needed. |

## Ten minutes in pairs

1. **Vote.** One person argues for a tighter resistor tolerance. The other argues for changing Pop’s simulated supply. Both start with a 2.1 V LED drop.
2. **Test.** Now let each LED drop anywhere from 1.9 to 2.3 V. Try 5%, 1% and perfectly exact resistors. Can one part number keep both robots in range for every allowed LED drop?
3. **Swap.** Return to 5% resistors. Set Pop to 4 V, then raise the supply by 0.1 V at a time. Where does the last shared whole-ohm option disappear? Demonstrate your answer with the rows just before and after the change.

<details>
<summary>Host answer and one more question</summary>

At 3.3 and 5 V, a nominal 330 Ω resistor works with exact parts and a 2.1 V drop. Once the LED drops vary, even a perfect resistor cannot cover both robots. Pip needs at most 285 whole ohms and Pop needs at least 345.

At 4 V for Pop with ±5% parts, the two ranges overlap from 246 to 272 Ω. At 4.2 V, three values remain. At 4.3 V, none do.

**One more question.** Why might a catalog list fewer choices than the model? The code counts every whole ohm. Suppliers sell particular values and tolerance grades.

</details>

## Who gets the third star?

[Play the rematch](https://www.blackravenai.com/apps/circuit-quest/led-resistor-calculator/two-bots/third-star/) · [Download the video](https://www.blackravenai.com/apps/circuit-quest/led-resistor-calculator/two-bots/third-star/third-star.mp4) · [Get the captions](https://www.blackravenai.com/apps/circuit-quest/led-resistor-calculator/two-bots/third-star/third-star.vtt)

**Reset the bench.** Give both bots the 5 V setup from Circuit Quest’s *Even glow* puzzle. Red and blue LEDs start with their own 330 Ω resistors. Red drops 2.0 V and blue drops 3.2 V. The goal is to match their currents.

1. **Vote before the reveal.** Both bots solve it in one change. Pip switches blue to 220 Ω. Pop switches red to 560 Ω. Hold up one finger for Pip or two for Pop. Who gets the closer match?
2. **Check in pairs.** One partner calculates red current as `3000 / red ohms` in mA. The other calculates blue as `1800 / blue ohms`. Compare the gaps before rounding.
3. **Find a third fix.** In **Playground → Puzzle Bench → The budget → Even glow**, leave blue at 330 Ω. Can you earn exactly two stars by changing red once? Try 150, 220, 470, 560 or 680 Ω.

<details>
<summary>Teacher key and scoring</summary>

Both lights must be on and the gap must be at most 1 mA. The app awards one bonus star for two or fewer moves and another for a gap of 0.5 mA or less. Our rematch adds a one-change limit.

| Move | Red (mA) | Blue (mA) | Gap (mA) | Stars |
| --- | ---: | ---: | ---: | ---: |
| Pip · blue 220 Ω | 9.09 | 8.18 | 0.91 | 2 |
| Pop · red 560 Ω | 5.36 | 5.45 | 0.10 | 3 |
| Third fix · red 470 Ω | 6.38 | 5.45 | 0.93 | 2 |

Pop wins by slowing red down. Ask the group why the pair with the lower currents earned more stars. The game scores the difference between the two currents. Values shown are rounded separately.

</details>

## Read the data

The [18-row table](Two-Bots-Supply-Sweep.csv) holds Pip at 3.3 V. Each row changes Pop’s fixed supply. The allowed ranges use nominal whole ohms, including both endpoints. Blank shared bounds mean no overlap. The last three columns test a 270 Ω resistor. Decisions use full precision before display rounding.

These are theoretical results for a simplified LED model. They are for a classroom exercise only. Check actual device specifications before building hardware.

Made by **Circuit Quest at BlackRaven AI LLC**. No personal data enters the notebook. The Python cells calculate locally in the selected runtime and make no network requests. The optional game links in the notebook use one shared campaign label. The separate mobile app has optional in-app purchases.
