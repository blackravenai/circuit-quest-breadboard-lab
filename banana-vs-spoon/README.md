# Banana vs. Spoon

Can a spoon switch off a banana? Give two people a switch each. They can ask the mystery light just two questions. Can they prove which logic gate is inside?

**[Play the browser round](https://www.blackravenai.com/apps/circuit-quest/haunted-button/banana-vs-spoon.html?via=lab)** · **[Print the secret rule cards and detective sheet](Rule-Cards.png)**

Allow five minutes for a pair. Start with a keyboard, a phone or just the printed sheet. No login or parts needed. For a group, print one sheet per pair at fit to page. The three cards at the bottom are for the person controlling the light.

## Run a mystery

1. Ask one player to choose a hidden rule card. Give the other player the top of the sheet. In the browser, the game takes the role of the card holder.
2. The banana is the first digit and the spoon is the second. A 1 means on. All three rules agree that 00 is dark, so give that reading away.
3. Before the detective tests a row, ask “What could a dark light rule out?” Record the answer from the secret card or press **Test LED**. Repeating a row gives no new evidence.
4. The detective must explain why both other rules fail. Change roles with a fresh card or select **New rule** after solving.

With a single shared screen, tap the icons or use the left and right arrows. Each press flips a stored switch. The partners can take turns at their own pace. The game accepts keyboard navigation. The result is labeled ON or OFF as well as shown by color. To take it offline, choose **Save a club card or the offline game → Save game**. Check the saved HTML in a browser that runs local JavaScript before the session.

## Optional controller station

A Makey Makey Classic can send arrow keys from two objects. Test the arrows on an ordinary keyboard first. See the maker’s [EARTH explanation](https://makeymakey.com/blogs/blog/why-is-there-an-earth-connection-funfactfriday) and [two-player controller example](https://makeymakey.com/blogs/blog/new-project-november-match-the-beat-controller).

- Use the left arrow input for the banana and the right arrow for the metal spoon. Keep them separate.
- Hold the free end of an EARTH lead while touching and releasing the object. In pairs, each player needs an EARTH contact. Use the onscreen button to test.
- A held key should flip a switch just once. If the light surprises you, check the two switch labels before testing again. The switches remember taps even after contact ends.

The controller is optional. We tested keyboard events in software. We have not tested a physical Makey Makey board for this activity.

<details>
<summary>Facilitator key and a harder question</summary>

| Banana | Spoon | AND | OR | XOR |
|---|---|---|---|---|
| 0 | 0 | Off | Off | Off |
| 0 | 1 | Off | On | On |
| 1 | 0 | Off | On | On |
| 1 | 1 | On | On | Off |

Try 10. If it stays dark, only AND fits. If it lights, try 11. If the light stays on, it is OR. If it goes out, it is XOR.

Now try to waste a test. Why are 01 and 10 never enough to separate OR and XOR? Because all three rules are symmetric. Swapping the inputs repeats the same evidence.

For an extension, invent a fourth rule that lights only when the banana is on and the spoon is off. Which two rows stop being interchangeable?

</details>

## Try the same rules in a simulator

**[AND](AND.ohm.json)** · **[OR](OR.ohm.json)** · **[XOR](XOR.ohm.json)**

Open a project file here and download the raw JSON. In Circuit Quest, use **Workbench → Import**, select the file, then **Add to your builds → Open designer**. In **Test → My code**, run the simulation. Tap BTN1 for the banana and BTN2 for the spoon. The LED updates immediately. The virtual buttons use pull-ups, so a press reads LOW. The program toggles a stored input on the press and ignores the hold.

Change the expression on the `bool lamp` line. Try `banana && !spoon` for the fourth rule. Test all four rows before naming it.

Created by Circuit Quest at BlackRaven AI LLC. The paper and web activities stand alone. The optional app includes the free simulator for these projects, ads on some devices and optional purchases. This is an independent activity.
