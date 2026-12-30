# Pass the Blink

**How do you send three identical flashes without making them look like one long light?**

A ten-minute partner activity for the BBC micro:bit. Use the [Python Editor simulator](https://python.microbit.org/v/3/), one board, or just two pencils. No app or extra parts required.

**The rule** · A left dot means **1**. A right dot means **0**. Read the dots in time order, with the buttons facing you.

**Send a password without a word.** [Save the eight cards](cards.png) and print to fit. Sit side by side and keep your card hidden. Tap the table three times, left or right, to match the lights. Your partner writes a digit per tap. Compare your codes and swap roles.

Each card works on paper. For a rematch, cover the lights on your card and scan its square. Play the signal once, then add gaps. Which two cards can look like a single long light? [Try Spark without a camera](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/?duel=spark). After the reveal you can send the same pattern in color with the optional Circuit Quest project.

[**Can you hear a bit flip?**](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/one-bad-beep.html) Two robots sing the same three-bit message, but one beep changes. Vote by ear or compare pitches, then try [the eight MIDI puzzles and matching LED projects](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.13.1/One-Bad-Beep.zip).

[**The Lying Light**](lying-light/) · Somebody flipped one lamp. Can you fix the whole display with a single tap? Play here, on paper or with 16 coins.

[**One lamp, three suspects**](#one-lamp) · The lamp lit up for 1.5 seconds in total. Can you narrow eight cards down to three?

**Code club round** · [Who stole the last digit?](code-club/) Use two pencils to find the bug that makes 100 and 101 look the same, then fix one line of Python.

**Start with a mystery.** [Play Luna](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/?tool=blocks#card=luna). How many lights do you count? Try **Add gaps**. The three digits stay the same. Once you’ve solved it, copy the mystery link for a partner.

**Prefer blocks?** [Three Blue Flashes](blocks/) turns this into a five-minute Scratch puzzle. Change one costume, then see if your partner can tell when the next beat starts.

**Try Arduino in Wokwi** · [The third light](third-light/) gives you two LEDs to watch and a mystery on the board. Change a single number to test your explanation.

**Already played?** [The lost dot](#the-lost-dot) adds a fourth light. Now your partner can miss a beat and still solve the message.

## 1. Read a message · 2 minutes

![Three snapshots of the LED grid. The first dot is on the left, the second on the right and the last on the left.](signal.png)

Write the three digits before you check. If you swap the middle dot, what do you expect to see?

<details>
<summary>Check the message</summary>

The code is **101**. Moving only the middle dot to the left gives **111**. The screen must go dark between symbols, even when the same dot lights again.

</details>

## 2. Swap roles · 4 minutes

1. Save your existing work first. [Open the sender in the Python Editor](https://python.microbit.org/v/3/#import:#project:XQAAgACMAQAAAAAAAAA9iImmlGSt1R++5O3lQMGaDSRZyK0EKOaLMYxEM7QYmsRh2YLmNFusekeEzUFZy0rqd8ZXV4f8gkNb4N77/z3nrCEc3VRHcpHnKZybFRiLMYUoJ7Ls9BxpQYk4amDkdMLRr9FsDm5u/sFvVcWUfuOZBccgY6gJkib1RkKT9AEGyUeghVbpjioMAkD1w1p0pHb6pIbL2JRqXjnk8BAJCVbDOlrAIPDTFV0O2sPuIvr644Q9MUAou9smVoOhL58wieUuaj0fguNSGzUa9SpuAAeeTlDOYNW42/BTfeyqYNmA4zfDy21NlnAcZt4YxDevhDmidfB/3jZqljLfZSv7ozkA) and press **Play**. If the example doesn't open, paste the code below into a new project. The same [sender.py](sender.py) works on a BBC micro:bit.
2. The sender changes the three digits in the quotes. Keep three places, including any leading zeros. Hide the code and show only the LEDs. The longer dark gap marks the end of the message.
3. The reader writes down the digits. Compare notes. Now swap roles and send a different code.

```python
# Pass the Blink | BBC micro:bit
# Change only the middle digit. Which flash moves?
from microbit import display, sleep

message = "101"

while True:
    for bit in message:
        column = 0 if bit == "1" else 4
        display.set_pixel(column, 2, 9)
        sleep(600)
        display.clear()
        sleep(400)
    sleep(2000)
```

**Try breaking it.** Set the message to `"111"` and temporarily remove `display.clear()`. Watch two complete messages. What else disappears besides the gaps between the three dots? Restore the line and test your explanation.

**Without flashing lights** use the [eight message cards](cards.png). Draw three boxes and mark the left or right side of each one. A partner can read the marks at their own pace. For a spoken round, use “left” and “right”.

### The missing line · A two-player debugging round

[Try the three snapshots before you open the answer.](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/#missing-line) No board needed.

1. The sender removes `display.clear()` in the example above and secretly chooses `"100"` or `"101"`. Start with a blank display.
2. The reader writes down the lights at beats one, two and three. Stop after that first pass. Change the message, restart from blank, and compare the notes.
3. Can you tell which one came first? Try the same test with `"010"` and `"011"`. Predict how many distinct sequences remain out of the eight possible messages.

<details>
<summary>Answer and a way to check it in plain Python</summary>

Both first-round codes show **left → both → both**. Both second-round codes show **right → both → both**. Writing to a lit pixel again leaves it lit. Four messages still have their own sequence, so there are six different sequences. Restore `display.clear()` between the two short sleeps to recover all eight.

This small model runs in standard Python 3. Each call starts a fresh display. It samples one frame per beat.

```python
def trace(code, clear):
    lit = set()
    frames = []
    for digit in code:
        lit.add("L" if digit == "1" else "R")
        frames.append("".join(sorted(lit)))
        if clear:
            lit.clear()
    return tuple(frames)


for repair in (False, True):
    groups = {}
    for n in range(8):
        bits = format(n, "03b")
        groups.setdefault(trace(bits, repair), []).append(bits)
    print(len(groups), "sequences", list(groups.values()))
```

For a paper round, draw the previous dots again in each new box until someone calls “clear”. The same mistake can happen with two colored LEDs. Which instruction should turn a light off?

</details>

## 3. Beat your memory · 3 minutes

[Open Echo in the Python Editor](https://python.microbit.org/v/3/#import:#project:XQAAgAAWBQAAAAAAAAA9iImmlGSt1R++5O3lQMGaDN+ry0a39BjXqBAZNoJrFqxbNkxL9wyJByq+DUxC94s7Dy1BhmU2Wdp3V39SmJ6uDVNXSxmEPoFI6GrLQ6hnRciRj5cBwVkNvD1tzHKf5jLo5CniYHA7QIEGWuaxLXltrXDuNmWLLJc4zRV46ytWWSRf8/pJjSv8sishRCYPsO13/upDQQGdHsK4l/67unOmjc1ps1XjxgWCAUYJsnRnzX+c4jMFFfwD+Y0SsDdGk1sYaT5RZia0JXoUnGMYhz79ElSdfk2vtHZxPf8Ulpyma2O9v53O25UGGZ6yCuRItMTVMjSmIjqi2UsbcmBVrkUvOup81xxohx5hc5NKe/9wi2cA3TcuK0hsTQF6QWyn8C331liO6JSQEOVTC2I7u1uCn99Nb/UMjcqj7EuTcii1kD1kv7al5fpFnCcC4VWI3IyLUBxIsYiZH6WARJStl6TxIy//8xB9l3Er5SRy30TGW+HIqmtMx9GtzIMuynFp0GfeogYFUzSigXrGXiroDr4JjTr3DLlUe8TugxQ8vEzkZocB+aSiX6qlflgcNwuXBFf+ONb92f7KJ+GNQK/fXepDSwQJt4DImgyUlOutZ8E9hHEw6IQCpNvYYxwzp7CPp4JNohqmgGG296KPIBWgc6MyJA2ITVto33Nlf+vFW634E7iaNqp6+6Th6fzYGi0JdP/qRU55) or copy [echo.py](echo.py) into a fresh project. Press **Play**, then tap **A** when you see the letter A.

- Watch three dots, then wait for **?**. Tap **A** for left or **B** for right. Wait for the next question mark before each answer.
- Each short flash after a tap shows what you just entered. The final number tells you how many positions matched. A score of 3 is a perfect echo.
- Play again when **A** returns. For a slower game, change `sleep(600)` to `sleep(1200)`.

## 4. Exit question · 1 minute

Two messages both contain two left flashes. Are they necessarily the same? Give an example, then count how many different three-flash messages are possible.

<details>
<summary>Facilitator notes and answer key</summary>

**101** and **110** both contain two left flashes. Order matters. Each of three positions can hold either digit, so there are **2 × 2 × 2 = 8** messages. With a fourth flash, each of those eight can end in either digit, yielding 16.

When the clear instruction is removed, the first left pixel stays on. The program keeps waiting, but even the long gap between messages disappears from the display. The receiver has lost the boundaries.

| Message | Dots in order | Card |
| --- | --- | --- |
| 000 | right, right, right | F |
| 001 | right, right, left | B |
| 010 | right, left, right | H |
| 011 | right, left, left | D |
| 100 | left, right, right | G |
| 101 | left, right, left | A |
| 110 | left, left, right | C |
| 111 | left, left, left | E |

</details>

**[All three are wrong](three-wrong/)** · Three robots read cards B, E and G. Each flipped a different bit. Can you find the original card? Try three rounds, then invent a fourth with a friend.

## The lost dot

You saw **left · ? · right · left**. Which side lit up while you blinked?

The first three beats carry the message. The last one is a check. Across all four beats, the number of left lights must be even. Zero counts as even.

1. [Print the eight puzzle cards](lost-dot-cards.png) on one portrait sheet, fit to page. Cut off the facilitator strip. One person reads the visible lights and names the gap. The other fills it in.
2. Translate the first three positions to digits. Left is 1. Right is 0. Keep leading zeros.
3. Switch roles. Cover one more light. Can two different messages now fit the same clues?

**Text round** · Read the four positions aloud. Each question mark is one missing beat.

A `1?01` · B `?110` · C `1?00` · D `00?0`

E `101?` · F `00?1` · G `?111` · H `010?`

<details>
<summary>Check the eight cards</summary>

On A, two left lights are already visible. Another would make three, so the missing light is on the right. This rule is called **even parity**.

| Card | Clue | Missing side | Four beats | Message |
| --- | --- | --- | --- | --- |
| A | `1?01` | Right | `1001` | `100` |
| B | `?110` | Right | `0110` | `011` |
| C | `1?00` | Left | `1100` | `110` |
| D | `00?0` | Right | `0000` | `000` |
| E | `101?` | Right | `1010` | `101` |
| F | `00?1` | Left | `0011` | `001` |
| G | `?111` | Left | `1111` | `111` |
| H | `010?` | Left | `0101` | `010` |

With two known gaps, each choice for the first gap forces a matching answer for the second. For `1??1`, both `1001` and `1111` work. The same check catches one flipped light but cannot say which light changed.

</details>

**Check all 32 single gaps** · [Read the Python notebook](The-Lost-Dot.ipynb) or [try it in Binder](https://mybinder.org/v2/gh/blackravenai/circuit-quest-breadboard-lab/main?urlpath=lab/tree/pass-the-blink/The-Lost-Dot.ipynb). Run the cells in order. Try another message that starts with zero. Binder opens a temporary public service and can take a few minutes. Use only the sample data. Save a local copy before leaving. The saved results are readable here if the server is busy.

**Play with two colors** · [Turn card A into a two-LED project](phone.md). One light is green and the other red. Can your partner spot the missing beat?

## Two ways to teach it

**micro:bit classroom.** Start a Python session in [micro:bit classroom](https://classroom.microbit.org/). Paste the sender into the teacher editor. Share the starter before students begin editing. Ask everyone to save their changes before accepting replacement code. [Teacher guide](https://support.microbit.org/support/solutions/articles/19000108079-instructions-for-using-micro-bit-classroom)

**MakeCode.** In a new [MakeCode for micro:bit](https://makecode.microbit.org/) project, switch to JavaScript and paste this version. Press A once per message. The column numbers start at zero. How would you send **011**?

```javascript
input.onButtonPressed(Button.A, function () {
    let columns = [0, 4, 0]
    for (let column of columns) {
        led.plot(column, 2)
        basic.pause(600)
        basic.clearScreen()
        basic.pause(400)
    }
})
```

<details>
<summary>MakeCode answer</summary>

Change the array to `[4, 0, 0]`. Column 4 is the right edge and column 0 is the left edge.

</details>

## One lamp

Replace the two positions with one red light. **Short means 0** (300 ms). **Long means 1** (900 ms). Ignore the dark gaps.

The lamp flashed three times. A stopwatch counted **1,500 ms of light**. Which three cards could it be? Give your partner one more clue. Only the middle flash was long.

<details>
<summary>Check the suspects</summary>

Three short flashes would give 900 ms. Replacing one with a long flash adds exactly 600 ms. We need one long flash, so **G** (`100`), **H** (`010`) and **B** (`001`) all fit. The middle flash gives away **H**.

</details>

- **On a computer** · [Save the offline game](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.16.0/One-Lamp.html) and open the HTML file in a browser. Play six mysteries or set any of the eight cards for a partner. Choose **Read the trace** for a still version.
- **On a phone** · [Save the mystery circuit](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.16.0/One-Lamp.ohm.json). In Circuit Quest, open **Bench → Import**, select the file, then choose **Add to your builds → Open designer**. Run **Test → My code → Run simulation**. Swap two lit delays. Can you change the message and keep the stopwatch reading?

The paper puzzle and browser game work without an app. For the optional simulation, Circuit Quest is free to start with in-app purchases. [App Store](https://apps.apple.com/app/apple-store/id6819515995?pt=128392373&ct=cq_lamp_card&mt=8) · [Google Play](https://play.google.com/store/apps/details?id=com.blackravenai.circuitquest&referrer=utm_source%3Dcircuitquest%26utm_medium%3Dweb%26utm_campaign%3Dcq_lamp_card)

## Further exploration

Can you send these digits with one lamp instead of two positions? Try a long pulse for 1 and a short pulse for 0. The [companion activity](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/) includes an on-screen decoder, an Arduino sketch and an optional Circuit Quest project.

Created by **Circuit Quest · BlackRaven AI LLC**. This independent activity uses the [micro:bit display](https://microbit-micropython.readthedocs.io/en/v2-docs/display.html) and [button](https://microbit-micropython.readthedocs.io/en/v2-docs/button.html) APIs. The two Python programs keep no records and use no radio or network features.
