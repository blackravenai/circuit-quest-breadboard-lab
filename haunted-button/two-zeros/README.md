# Both inputs read zero

**Which circuit draws more current?** Pick X, Y or a tie. Ask a partner what the zero on the meter actually measures.

![Two closed switches. Each input reads 0 V. X has a 10 kΩ pull-up and Y has a 100 kΩ pull-up. Each supply is 5 V.](both-read-zero.png)

[Open the two switches in Falstad CircuitJS](https://www.falstad.com/circuit/circuitjs.html?cct=%24%201%200.000005%2010%2050%205%2050%0AR%20128%20112%20128%2064%200%200%2040%205%200%200%200.5%0Ar%20128%20112%20128%20208%200%2010000%0A370%20128%20208%20128%20288%203%200%0AO%20128%20288%20224%20288%201%0As%20128%20288%20128%20384%200%201%20false%0Ag%20128%20384%20128%20416%200%200%0Ax%2064%20344%2080%20347%200%2024%20X%0AR%20416%20112%20416%2064%200%200%2040%205%200%200%200.5%0Ar%20416%20112%20416%20208%200%20100000%0A370%20416%20208%20416%20288%203%200%0AO%20416%20288%20512%20288%201%0As%20416%20288%20416%20384%200%201%20false%0Ag%20416%20384%20416%20416%200%200%0Ax%20352%20344%20368%20347%200%2024%20Y%0A) · [Show the question card](both-read-zero.png)

## Try it in a minute

1. Start with both switches open. Read the voltage at each input and the current through each resistor.
2. Close X on the left and Y on the right. Both inputs read **0 V**. Compare the two currents.
3. Open just X. Which reading goes up while the current drops to zero?

[Start with both closed](https://www.falstad.com/circuit/circuitjs.html?cct=%24%201%200.000005%2010%2050%205%2050%0AR%20128%20112%20128%2064%200%200%2040%205%200%200%200.5%0Ar%20128%20112%20128%20208%200%2010000%0A370%20128%20208%20128%20288%203%200%0AO%20128%20288%20224%20288%201%0As%20128%20288%20128%20384%200%200%20false%0Ag%20128%20384%20128%20416%200%200%0Ax%2064%20344%2080%20347%200%2024%20X%0AR%20416%20112%20416%2064%200%200%2040%205%200%200%200.5%0Ar%20416%20112%20416%20208%200%20100000%0A370%20416%20208%20416%20288%203%200%0AO%20416%20288%20512%20288%201%0As%20416%20288%20416%20384%200%200%20false%0Ag%20416%20384%20416%20416%200%200%0Ax%20352%20344%20368%20347%200%2024%20Y%0A) if you want the same view as the card. To load the model manually, copy the [open](switches-open.txt) or [closed](switches-closed.txt) text into **File → Import From Text** in [CircuitJS](https://www.falstad.com/circuit/circuitjs.html).

<details>
<summary><strong>Reveal the answer and all four readings</strong></summary>

**X draws ten times as much current.** Closing a switch puts the input at ground. That leaves the full 5 V across the pull-up resistor. Divide 5 V by 10,000 Ω for X and by 100,000 Ω for Y.

| Switch X | Switch Y | Input X | Input Y | Current X | Current Y |
| --- | --- | ---: | ---: | ---: | ---: |
| Open | Open | 5 V | 5 V | 0 µA | 0 µA |
| Closed | Open | 0 V | 5 V | 500 µA | 0 µA |
| Open | Closed | 5 V | 0 V | 0 µA | 50 µA |
| Closed | Closed | 0 V | 0 V | 500 µA | 50 µA |

Open X and its input returns to 5 V. The switch breaks the path to ground, so the resistor current falls to zero. The voltage reading alone could never tell you which circuit drew more.

</details>

<details>
<summary><strong>Overtime round</strong> · X closes for one second. Y closes for ten. Which passes more charge?</summary>

**A tie.** Multiply current by time. X passes 500 µA × 1 s and Y passes 50 µA × 10 s. Each passes 500 microcoulombs. What changes if Y stays closed for only nine seconds?

</details>

## Why a real board might differ

These are two independent simulations with external pull-ups and ideal inputs that draw no current. Each switch latches so you can read both meters. A real input can leak a little current. The resistor values here are examples. Arduino’s [internal pull-up example](https://docs.arduino.cc/built-in-examples/digital/InputPullupSerial/) uses a resistor inside the chip instead.

## Meet the button that presses itself

[Watch the short](https://www.youtube.com/shorts/aes9vxf_2vg) · [Try the floating-input puzzle](https://www.blackravenai.com/apps/circuit-quest/haunted-button/)

This time, nobody touches the switch. Can you stop the false presses? In the puzzle, button B uses the chip’s internal pull-up. See if you can predict its reading before you press it.

We make **Circuit Quest** at BlackRaven AI. The activity above works without our app. To build on a virtual breadboard, get Circuit Quest on the [App Store](https://apps.apple.com/app/apple-store/id6819515995?pt=128392373&ct=cq_switch_lab&mt=8) or [Google Play](https://play.google.com/store/apps/details?id=com.blackravenai.circuitquest&referrer=utm_source%3Dcircuitquest%26utm_medium%3Deducation%26utm_campaign%3Dcq_switch_lab). Free to start with optional Plus.
