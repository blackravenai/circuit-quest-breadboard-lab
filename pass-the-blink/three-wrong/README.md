# All three are wrong

**Can three broken copies give you one perfect signal?** Each robot copied the same three bits. Each got one wrong, in a different position. Pick your answer before opening a clue.

![Round one. Zip reads 001, Bop reads 111 and Hex reads 100. What was sent?](round-1.png)

<details>
<summary>Hint · Ignore the robot names</summary>

Read down the first column. Two robots saw a 1. Only one could have made a mistake there. Repeat for the next two columns.

</details>

<details>
<summary>Round 1 · Reveal the signal</summary>

**101**. Zip missed the first digit, Bop the middle and Hex the last. Each column still has two correct votes. You recovered a message that no robot got right.

Got the [Pass the Blink cards](../cards.png)? Find **A**. Tap left, right, left to send the repaired signal.

</details>

## Round 2

![A new signal. Zip reads 011, Bop reads 110 and Hex reads 000. Each changed one digit in a different position.](round-2.png)

<details>
<summary>Round 2 · Check your vote</summary>

**010**, card **H**. The columns vote 0, 1 and 0. Hex missed the middle digit. Now try to break the rule.

</details>

## Round 3

![Pip sent 010. Zip reports 011, Bop reports 011 and Hex reports 010. Two bots flipped the same bit. What will the vote say?](round-3.png)

<details>
<summary>Round 3 · Did the vote work?</summary>

**The vote says 011. Pip sent 010.** Zip and Bop both flipped the last bit. Even with fewer mistakes overall, the vote failed.

This is a **repetition code**. Sending each bit three times costs nine transmissions for three bits. It can repair one error per column. Two errors in the same column outvote the correct bit.

</details>

## Run it with friends

Pick a secret three-digit string of zeros and ones. Write it on three slips. On the first slip flip the first digit, on the next flip the middle digit and on the last flip the last digit. Shuffle the slips. Can a friend recover your code? Swap roles and try a round where two mistakes land in the same column.

**Show a single puzzle** · [First vote](round-1.png) · [Rematch](round-2.png) · [Beat the vote](round-3.png). Each square code returns to this page. No login, app or parts needed to play.

## Try a signal in Circuit Quest

In the app’s first circuit, flip the switches to send Pip a binary signal. Predict what will happen if you change just one switch, then try it.

[Get Circuit Quest on the App Store](https://apps.apple.com/app/apple-store/id6819515995?pt=128392373&ct=cq_three_wrong&mt=8) · [Google Play](https://play.google.com/store/apps/details?id=com.blackravenai.circuitquest&referrer=utm_source%3Dcircuitquest%26utm_medium%3Dweb%26utm_campaign%3Dcq_three_wrong)

Made by the Circuit Quest team at BlackRaven AI. The app is free to start and offers in-app purchases. The store links share a campaign label. Your answers stay with you.
