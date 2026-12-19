# Split Second

**Can you win without pressing a key?** If your opponent jumps early, you get the point.

A two-player Scratch 3 game for one keyboard. All you need is the project file and a partner.

![The gold star says GO. A has one point, L has two.](preview.png)

## Play a match

1. [Download Split-Second.sb3](https://raw.githubusercontent.com/blackravenai/circuit-quest-breadboard-lab/main/split-second/Split-Second.sb3). Save any open project first. In a fresh Scratch 3 editor, choose **File → Load from your computer** and select the file.
2. Take **A** on the left and **L** on the right. Click the green flag and release both keys.
3. Count down from three. **Wait for the gold star and GO!** The first key the game sees after GO scores. Press during the countdown or WAIT and your opponent scores. If both keys register on the same check, neither scores.
4. Lift both fingers for the next round. First to three wins. Swap sides and click the flag for a rematch.

## Change one number

Select **Referee → Code**. Find `set Max wait to 4` under the green flag. Change **4** to **1** and restart.

Can you anticipate the star now? Count early presses over two matches. The original wait varies from one to four seconds. The remix always waits one second after the countdown. Which version rewards a good sense of rhythm?

## When a tie hides a winner

[Who pressed first?](uno/) Follow two button signals through an Arduino Uno port. Remove just one sample. Can you still tell which player moved first? Try all 65,536 byte pairs in the included C++ test, without a board.

## One more round

[Play Stop on Gold](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/) on a phone or computer. This time the light is moving. Can you stop it on the star three times?

Made by BlackRaven AI LLC, the team behind Circuit Quest. This independent Scratch activity is free. The optional Circuit Quest app offers in-app purchases.
