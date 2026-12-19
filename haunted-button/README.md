# Who pressed that?

**Two lights come on. One button reads 1. The other reads 0. Can both be working?**

Twelve short puzzles for a first Arduino lesson. Ask for a prediction, then ask someone with the opposite answer to explain it. You can run the whole activity on one screen. No hardware needed.

[Try the two switches online](https://www.blackravenai.com/apps/circuit-quest/haunted-button/) · [Show the question card](https://www.blackravenai.com/apps/circuit-quest/haunted-button/question.png)

## Choose a format

| Use | Get the activity |
| --- | --- |
| One screen or paper | [Offline game and print sheets · HTML](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.2.0/Who-Pressed-That.html) |
| Spaced practice | [Anki deck · APKG](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.2.0/Who-Pressed-That.apkg) |
| Group quiz | [Blooket text · answer first](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.2.0/Who-Pressed-That-Blooket.txt) |
| Study set | [Quizlet text · question first](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.2.0/Who-Pressed-That-Quizlet.txt) |

## Start with a five-minute round

1. **Predict.** Button A has a pull-down. B has a pull-up. Give everyone a moment to choose which button sends a zero when pressed.
2. **Test.** Press the two virtual buttons. Ask which pin reading actually means “pressed” in each sketch. Track what happens when you release the switches.
3. **Challenge.** Ask why a pin might flicker when nobody touches the switch, then why a stable button might count one tap twice. Let a partner explain why the fixes differ.

<details><summary>Host answer</summary>

B reads zero on a press. A brings the input high and B brings it low. Each sketch lights its own LED when it recognizes the pressed state. An unconnected input may float. Brief extra transitions during a press can be contact bounce.

</details>

## One more vote

[Both inputs read zero](two-zeros/) · Same supply, same switch position, different resistors. Predict which circuit draws more current, then check both meters in CircuitJS. Includes a projection card and a second round about charge.

[Which light follows the finger?](trace/) · Two simulated LED traces, one backwards light. A three-minute prediction game with an editable WaveDrom diagram and a VCD file.

## Run or import

**One screen.** Save the HTML and open it in a desktop browser. The deck works offline. For paper, check the print preview and keep the answer key separate.

**Anki.** Use File → Import in Anki on desktop and choose the APKG file. Open Circuit Quest → Who pressed that? The deck includes explanations and local artwork. A fresh test collection loaded all 12 cards. A second import kept 12. [Anki import help](https://docs.ankiweb.net/importing/packaged-decks.html)

**Blooket.** In your own account, create a private practice set using Quizlet Import. Paste the Blooket text into the import box. Leave answers on the left and questions on the right. Check that row one pairs “Floating” with the question about an open switch. Review the choices before hosting. [Blooket import help](https://help.blooket.com/hc/en-us/articles/16015183359511-How-to-Import-Questions-from-Quizlet-into-Blooket)

**Quizlet.** On the website, create a flashcard set, choose Import and paste the Quizlet text. Use a tab between sides and a new line between cards. The question goes on the front. Answers include explanations. Preview all 12 before sharing. [Quizlet import help](https://help.quizlet.com/hc/en-us/articles/360029977151-Creating-sets-by-importing-content)

Both text files include answers. Open them as plain text and copy the entire file. The tab order and questions have been checked locally. The hosted imports have not been tested. Use the offline activity if you prefer to skip third-party accounts.

## Teacher notes

Use the examples with a simulated 5 V Arduino Uno. The switches are in separate circuits. Compare Arduino’s [pull-down](https://docs.arduino.cc/built-in-examples/digital/Button/), [internal pull-up](https://docs.arduino.cc/built-in-examples/digital/InputPullupSerial/) and [debounce](https://docs.arduino.cc/built-in-examples/digital/Debounce/) examples.

Created by **Circuit Quest · BlackRaven AI LLC**. The practice files contain no tracking or sign-in. The linked lesson also offers our separate mobile app, with free core features and optional Plus. This is an independent resource.
