# Which light follows the finger?

**Two taps. Four changes on each line. One backwards light.** A button connects pin 2 to ground when you press it. An internal pull-up keeps the pin HIGH when you let go. Two versions of the same sketch drive a light on pin 13. A high output means the light is on.

![D2 and X fall at 200 and 700 ms, then rise at 500 and 800 ms. Y rises at 200 and 700 ms, then falls at 500 and 800 ms.](lights.svg)

[Vote online](https://www.blackravenai.com/apps/circuit-quest/haunted-button/#traces) · [Project the diagram](lights.svg) · [Open a waveform in Surfer](https://app.surfer-project.org/?load_url=https://raw.githubusercontent.com/blackravenai/circuit-quest-breadboard-lab/main/haunted-button/trace/lights.vcd&startup_commands=scope_add%20buttons)

**On a big screen?** [Run the two-round vote](../bench-break/) with the same signals. The offline kit includes four 1080p slides and a read-aloud script.

## A three-minute lab

1. Cover the two light traces. When is the finger down? Which press lasts longer?
2. Reveal X and Y. Point to the line that lights up only during a press. Which single sample proves it?
3. Predict what you would see if the program checked the input just every 300 ms starting at zero. Would it notice both presses?

<details>
<summary>Reveal the answer and a one-word fix</summary>

**Y follows the finger.** At 200 ms, D2 goes LOW and Y goes HIGH. The two presses last 300 ms and 100 ms. X copies the voltage on D2, so it lights while the button is released.

In X, change <code>digitalRead(BUTTON) == HIGH</code> to <code>digitalRead(BUTTON) == LOW</code>. Leave the pull-up enabled.

**The second press disappears.** Read D2 at 0, 300, 600 and 900 ms. You get 1, 0, 1, 1. No reading lands in the second press, from 700 ms up to but excluding 800 ms. Try starting 100 ms later. The reads at 100, 400, 700 and 1000 ms now catch both. Sampling phase matters.

</details>

## See the same signals in two tools

- **Surfer** · Try the [web viewer](https://app.surfer-project.org/?load_url=https://raw.githubusercontent.com/blackravenai/circuit-quest-breadboard-lab/main/haunted-button/trace/lights.vcd&startup_commands=scope_add%20buttons). If the signals are hidden, expand `buttons` and add D2, LED_X and LED_Y. Alternatively, save the [VCD file](https://raw.githubusercontent.com/blackravenai/circuit-quest-breadboard-lab/main/haunted-button/trace/lights.vcd) and open it in a local waveform viewer.
- **WaveDrom** · [View the digital timing diagram](https://svg.wavedrom.com/github/blackravenai/circuit-quest-breadboard-lab/main/haunted-button/trace/lights.json5). Copy [the signal text](lights.json5) into the [editor](https://wavedrom.com/editor.html). A dot holds the previous level. Stretch the short press one column to the right on all three rows. Which of the original 300 ms sampling points can see it now?

<details>
<summary>Check your edit</summary>

None. It ends at 900 ms, just as the next sample is taken. Extend it by one more column and the sample at 900 ms finally catches it. The original has twelve 100 ms columns.

</details>

## Opposite Lights

**Can you both be right?** [Save the two cards](Opposite-Lights-pair.png). Print one landscape sheet per pair and cut down the center. No kit, account or app needed. With two screens, give [Player A the original](https://www.blackravenai.com/apps/circuit-quest/haunted-button/#opposites) and [Player B the remix](https://www.blackravenai.com/apps/circuit-quest/haunted-button/#opposites-remix).

1. Keep the two lines of code hidden from each other. Name the light that stays on after you release the button.
2. Count down together. Say your colors at the same time. If you disagree, compare the two lines before changing your answer.
3. Scan your own card to check the logic in a browser. For an optional simulator test, copy the project on your phone and open **Bench → Import** in Circuit Quest. On a wide screen the sidebar says **Workbench**.

<details>
<summary>Partner key and waveform challenge</summary>

Releasing the switch sends D2 HIGH on both cards. Player A compares the input with LOW, so green goes out and **red** stays on. Player B compares with HIGH, so **green** stays on. Pressing the switch reverses the colors.

On the diagram above, A’s green light follows **Y** and B’s follows **X**. Cover the trace labels. Which green light is on at 300 ms? Which one is on at 600 ms? **A at 300 ms, B at 600 ms.**

</details>

## Try it in the simulator

The data comes from two runs of **Button-Controlled Light** in the Circuit Quest 1.2.0 sketch engine. The same synthetic button inputs drive both runs. Only the comparison changes. Each 100 ms column shows the settled level for that interval. The original sketch ran in AVR8js and the edit in SketchVM. They show neither mechanical bounce nor switching delays.

In Circuit Quest open **Hub → Open bench → Missions**. Search for **Button-Controlled Light**, choose **Try it**, then hold and release BTN1 under **Inputs**. To change the sketch, choose **Make it yours** on the template and edit the copy. In Test, select **My code** and wait for **saved** before running the edited sketch. Auto uses the built-in behavior.

Made by BlackRaven AI LLC, the team behind Circuit Quest. No app, account or hardware is needed for the diagram. [Why the pull-up works](https://docs.arduino.cc/built-in-examples/digital/InputPullupSerial/) · [WaveDrom notation](https://wavedrom.com/tutorial.html)
