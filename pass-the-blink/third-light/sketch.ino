// Stop on Gold | Circuit Quest
// Pin 12 = green (hit). Pin 13 = red (miss).
// Change ROUND_2 to the other pin and run again.
const int ROUND_1 = 12;
const int ROUND_2 = 13;
const int ROUND_3 = 12;

void setup() {
  pinMode(12, OUTPUT);
  pinMode(13, OUTPUT);
}

void loop() {
  while (true) {
    digitalWrite(ROUND_1, HIGH);
    delay(600);
    digitalWrite(ROUND_1, LOW);
    delay(400);
    digitalWrite(ROUND_2, HIGH);
    delay(600);
    digitalWrite(ROUND_2, LOW);
    delay(400);
    digitalWrite(ROUND_3, HIGH);
    delay(600);
    digitalWrite(ROUND_3, LOW);
    delay(400);
    delay(2000);  // Pause before the next run.
  }
}
