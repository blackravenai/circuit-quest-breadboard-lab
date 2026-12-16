# Pass the Blink | BBC micro:bit
# Change only the middle digit. Which flash moves?
from microbit import display, sleep

message = "101"

while True:
    for bit in message:
        column = 0 if bit == "1" else 4
        display.set_pixel(column, 2, 9)
        sleep(600)
        display.clear()
        sleep(400)
    sleep(2000)
