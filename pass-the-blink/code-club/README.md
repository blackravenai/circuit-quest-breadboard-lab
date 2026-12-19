# Who stole the last digit?

**Upper KS2 · 10 minutes · Two pencils per pair · One shared screen**

A micro:bit sends **100** or **101**. Can you tell which one by watching the lights?

| 1 | 0 |
| :---: | :---: |
| Left light | Right light |

## 1. Be the display

Sit side by side. Lay two pencils on the desk, one left and one right. Both start near you.

**Sender** — Secretly pick a code. Say “tick” for each digit. Slide its pencil forward to switch it on. If it’s already forward, leave it there.

**Reader** — Say which pencils are forward after each tick. Can you be sure of the last digit?

Reset both pencils, swap jobs and try again.

## 2. Run the mystery

Teacher, open the **Python Editor simulator** from [Pass the Blink](../). Save any work first. Paste this into a new project. Run it once, change `"100"` to `"101"` and restart.

```python
from microbit import display, sleep

message = "100"
display.clear()
for digit in message:
    x = 0 if digit == "1" else 4
    display.set_pixel(x, 2, 9)
    sleep(600)
    # Try a fix here
    sleep(400)
display.clear()
```

## 3. Give the reader a clue

This time slide both pencils back after **every** tick. Predict what the reader will see. Which line could do that inside the loop? Replace the comment, keep its spaces and retest both codes.

<details>
<summary>Reveal the fix</summary>

Use `display.clear()`. Setting a light never turns the other one off. Once both are on, the last digit changes nothing.

| Code | Before | With a dark gap |
| --- | --- | --- |
| 100 | Left → both → both | Left → right → right |
| 101 | Left → both → both | Left → right → left |

Each beat still takes one second. The fix gives the reader 600 ms of light and 400 ms of darkness.

</details>
