# Echo | A three-bit memory game for the BBC micro:bit
# Wait for ? before each guess. A = left (1), B = right (0).
from microbit import button_a, button_b, display, sleep
from random import randint


def read_button(prompt):
    # Discard taps during the previous signal and wait for a fresh press.
    while button_a.is_pressed() or button_b.is_pressed():
        sleep(20)
    button_a.was_pressed()
    button_b.was_pressed()
    display.show(prompt)
    while True:
        a = button_a.was_pressed()
        b = button_b.was_pressed()
        if a != b:
            display.clear()
            return 1 if a else 0
        sleep(20)


while True:
    while read_button("A") != 1:
        sleep(100)
    message = [randint(0, 1) for _ in range(3)]
    sleep(500)
    for bit in message:
        display.set_pixel(0 if bit else 4, 2, 9)
        sleep(600)
        display.clear()
        sleep(400)

    score = 0
    for bit in message:
        guess = read_button("?")
        if guess == bit:
            score += 1
        display.set_pixel(0 if guess else 4, 2, 9)
        sleep(300)
        display.clear()
        sleep(200)
    display.show(str(score))
    sleep(2500)
    display.clear()
    sleep(500)
