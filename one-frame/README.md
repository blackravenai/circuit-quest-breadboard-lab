# One Frame Apart
**Which two notes start closest together?** A five-minute listening and timing game for music technology, computing and electronics groups.

## Play in pairs
1. Keep the answer key covered. Start with the volume low. Play A.wav through D.wav in order. In each file, a bright high note and a low note start at different times. The quiet tail at the end is there to separate the rounds.
2. Each person picks the closest pair. Replay the two favourites. Did the bright note lead or follow?
3. For a silent round, write these frame numbers on the board. Gold first, Button second. A (225, 221) · B (42, 43) · C (189, 221) · D (126, 121). Find the distance between the numbers. The smallest distance wins.
4. Try this on a second pass. Which pair has the bright note FIRST? Does that change your guess?

## See the rhythm in Audacity
Open marker-mix.wav, the full eight-second stereo score. The upper channel plays Gold at 880 Hz. The lower channel plays Button at 330 Hz. Import Gold.txt and Button.txt separately as label tracks with File → Import → Labels. Use the labels with the full mix only. Zoom in near 1.4 seconds and compare the starts of the two waveforms. The short A–D clips keep each gap but move the earlier note to 0.1 seconds.

No audio editor? Open score.csv in a spreadsheet. Find the nearest Button marker to each Gold start. The same Button marker can win twice. For an encore, shift every Button marker one frame earlier on paper. Which two notes now begin together?

## How the score works
We lined up two illustrated Circuit Quest puzzles at frame zero. The bright voice plays the first frame of each gold run in [Stop on Gold](https://www.blackravenai.com/apps/circuit-quest/stop-on-gold/watch/). The lower voice plays each [Who pressed that?](https://www.blackravenai.com/apps/circuit-quest/haunted-button/watch/) review marker. We wrote new tones for the exercise. The times refer to frame starts in separate 30 fps clips. They do not measure input delay or audio from the app.

## Host key
B wins. Gold starts on frame 42 and Button follows on 43. They are 1/30 second apart, about 33.3 ms. At 48,000 samples per second, that is exactly 1,600 samples. Gold is still visible at 43. Its start is what counts. B is also the only bright-first pair. Shifting Button one frame earlier puts both starts at 42.

| Pair | Gold | Button | Gap in frames | Gap in ms |
| --- | ---: | ---: | ---: | ---: |
| A | 225 | 221 | 4 | 133.3 |
| B | 42 | 43 | 1 | 33.3 |
| C | 189 | 221 | 32 | 1066.7 |
| D | 126 | 121 | 5 | 166.7 |

[Play it online, including a 4× gap option](https://www.blackravenai.com/apps/circuit-quest/warm-ups/one-frame/) · [Audacity label guide](https://manual.audacityteam.org/man/importing_and_exporting_labels.html)

Made by the Circuit Quest team at BlackRaven AI LLC. All five WAV files are stereo, 16-bit PCM at 48 kHz. The lesson works offline and costs nothing. The separate mobile app has optional purchases.
