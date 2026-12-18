# The lost dot · Two LEDs

**Green · silence · red · green.** Your partner missed the second beat. What color would make the total number of greens even?

This is card A from [the paper game](README.md#the-lost-dot). Green plays the left light and red plays the right. Each group has three message beats and one check beat. A longer pause separates the groups.

## Try it on a phone

1. [Open the project file](LostDot.ohm.json). On GitHub choose **Download raw file**, or use **Raw** and copy the entire text.
2. In Circuit Quest open **Workbench → Import**. Select the file or paste its text. Choose **Add to your builds → Open designer**.
3. In **Test → My code**, choose **Run simulation**. Count the visible green flashes in one group. Tell a partner your prediction.
4. Stop the simulation. Change `HIDE` from `2` to `0` and run it again. Did the color match?

<details>
<summary>Reveal card A and make your own</summary>

The gap was red. Two greens were visible, so a third would break the rule. The full signal is green, red, red, green. That makes the message `100` and the check light `1`.

Change `FIRST`, `SECOND` and `THIRD` to any mix of 0 and 1. The program calculates the check for you. Pick a position from 1 to 4 for `HIDE` and tell your partner which beat is hidden. For the easiest round, start with beat 2 or 3.

</details>

## Get the simulator

[App Store](https://apps.apple.com/app/apple-store/id6819515995?pt=128392373&ct=cq_lost_dot&mt=8) · [Google Play](https://play.google.com/store/apps/details?id=com.blackravenai.circuitquest&referrer=utm_source%3Dcircuitquest%26utm_medium%3Deducation%26utm_campaign%3Dcq_lost_dot)

The project is free. Circuit Quest offers optional in-app purchases. You can also [solve the puzzle with paper or Python](README.md#the-lost-dot).

Created by Circuit Quest · BlackRaven AI LLC. Tested with the Circuit Quest importer and local simulator.
