# Three Blue Flashes

**Can you send three ones without making them look like a single light?**

A five-minute Scratch 3 puzzle for two people. One person runs the code. The other watches only the stage. No hardware or phone needed.

[Open the starter in TurboWarp](https://turbowarp.org/editor?project_url=https%3A%2F%2Fraw.githubusercontent.com%2Fblackravenai%2Fcircuit-quest-breadboard-lab%2F0a50ce48e82aaab9f9d685ea6611f91f8b56ef86%2Fpass-the-blink%2Fblocks%2FThree-Blue-Flashes.sb3&project_title=Three+Blue+Flashes) · External editor. If it opens blank, use the file below.

[Download Three Blue Flashes (.sb3)](https://github.com/blackravenai/circuit-quest-breadboard-lab/raw/refs/heads/main/pass-the-blink/blocks/Three-Blue-Flashes.sb3)

Save your current work. In the [Scratch editor](https://scratch.mit.edu/projects/editor/) or the desktop app, choose **File → Load from your computer** and select the download. Loading replaces the open project. Select the **Lights** sprite and open **Code**.

![A blue lamp at left reads one. The unlit lamp at right marks zero.](one.png)

## Break the signal

1. Click the green flag. **Left means 1. Right means 0.** What three digits did your partner see?
2. Change only the middle costume in the green flag script from `RIGHT` to `LEFT`. Predict how many flashes your partner will count. Run it again.
3. Now tap **Space** once. On a touchscreen, tap the script starting with **when space key pressed**. The message is still `111`. What made the digits easier to count?

<details>
<summary>Reveal the fix</summary>

The original pattern was `101`. After the change, the same lamp stays on for three seconds. Switching to a costume that's already showing leaves no visible edge between beats.

Keep each beat one second long. Under the green flag, change each one-second wait to **0.6 seconds**. After each wait, switch to `OFF` and wait **0.4 seconds**. The last beat already has an `OFF` block. Use the Space script as a guide.

Try `110` or `000`. Ask your partner to decode it, then swap jobs.

</details>

## Trade a mystery round

[Play Luna in a browser](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/?tool=blocks#card=luna). Watch once without gaps. Replay with gaps. How many times did the left light come on? Guess the three digits or choose **Show snapshots**.

[Get the eight-project club pack](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/blocks/Pass-the-Blink-Club.zip) for a room full of teams. Each file has a name that hides its digits. In these versions both scripts send the same message, so your partner can compare the timing. Give each pair a different file and keep the host key back.

## Change the signal, keep the message

[Try the matching 111 puzzle](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/pass-the-blink/#run=111). Open **Position** for the same timing on a simulated micro:bit. Or choose **Color** to try the two-LED Circuit Quest build. What color will repeat three times?

Made by BlackRaven AI LLC, the team behind Circuit Quest. This independent activity uses original artwork. The app is optional and offers in-app purchases.
