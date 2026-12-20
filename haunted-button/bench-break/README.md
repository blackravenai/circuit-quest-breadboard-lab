# Bench Break

**Two votes for the time it takes a soldering iron to warm up.** Ask your audience to predict what a button does, then find a press that slips between two readings. The four panels use real outputs from two simulated Circuit Quest runs.

**[Run the show](https://www.blackravenai.com/apps/circuit-quest/haunted-button/bench-break/)** · [Download the offline ZIP](https://github.com/blackravenai/circuit-quest-breadboard-lab/releases/download/v1.10.0/Bench-Break.zip) · [Play along on a phone](https://www.blackravenai.com/apps/circuit-quest/haunted-button/?from=bench#traces)

![Round one. Pressing sets D2 to zero. X follows D2, Y goes the other way. Which light follows the finger?](01-vote.png)

## Run it in a room

1. Open the show and choose **Present**. Or unzip the kit and open `index.html` beside its four PNGs. No sound, accounts or parts required.
2. Ask for votes by hand or in chat. The slides collect no votes. Advance with a tap or the right arrow. Use the left arrow to go back and Escape to leave the presentation.
3. Want both rounds timed? Choose **Play 90 seconds**. Each question lasts 30 seconds and each answer lasts 15. Tap or press Space to pause or resume. The last answer stays on screen. Tap it to start over.

## Put it in a stream

For automatic playback, use an [OBS Browser Source](https://obsproject.com/kb/browser-source) with width **1920** and height **1080**. Leave **Local file** off. Enable **Refresh browser source when scene becomes active** if you want a fresh start on each scene switch.

```text
https://www.blackravenai.com/apps/circuit-quest/haunted-button/bench-break/#auto
```

For manual reveals or a chat with a long delay, extract the ZIP and add the numbered PNGs as [Image Sources](https://obsproject.com/kb/image-sources). Show one at a time in order. Preview before going live. Keep the code at the right edge clear of overlays.

The phone link goes to a private self-check. It sends no answers to a scoreboard. Share this link in chat for people watching on a phone.

```text
https://www.blackravenai.com/apps/circuit-quest/haunted-button/?from=bench#traces
```

## What to say

| Time | Cue | Read aloud |
| --- | --- | --- |
| 0:00 | Vote | “Pressing makes D2 read zero. X copies D2 and Y does the opposite. A light is on at one. Which light follows your finger?” |
| 0:30 | Reveal | “Y. Look at 200 milliseconds. D2 drops and Y lights up. In X, test for LOW instead of HIGH.” |
| 0:45 | Vote | “The first press lasts from 200 to 500 milliseconds. The second runs from 700 to 800. Check at zero, 300, 600 and 900. Which press did you miss?” |
| 1:15 | Reveal | “The second. It starts and ends between checks. Start 100 milliseconds later and you catch both.” |

**Bonus.** Does shifting the checks always fix it? No. A sufficiently short tap can still fall entirely between checks. The shift works for the two taps shown here.

## Check the source

Each diagram uses 12 settled readings at 100 ms intervals. Two versions of Button-Controlled Light received the same scripted input. They ran separately. These are simulator outputs, without mechanical switch bounce.

[Data and reproducible comparison](https://github.com/blackravenai/circuit-quest-breadboard-lab/tree/main/haunted-button/trace) · [Read the VCD](https://github.com/blackravenai/circuit-quest-breadboard-lab/blob/main/haunted-button/trace/lights.vcd)

Made by BlackRaven AI LLC, the team behind Circuit Quest. The deck is free. The optional phone exercise requires a connection and links to our app, which includes free builds and an optional Plus subscription.
