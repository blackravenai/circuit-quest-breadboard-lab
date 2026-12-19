// A sampling experiment for the ATmega328P Uno R3, not a debouncer.
// Open the serial monitor at 115200. Send t for the synthetic example.
#if !defined(__AVR_ATmega328P__)
#error This sketch uses the ATmega328P mapping of the classic Uno R3.
#endif
#include "Judge.h"

uint8_t lastSample;
void report(uint8_t previous, uint8_t current) {
  switch (judge::decide(previous, current)) {
    case judge::left:  Serial.println(F("A")); break;
    case judge::right: Serial.println(F("L")); break;
    case judge::tie:   Serial.println(F("tie")); break;
    case judge::idle:  break;
  }
}

void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(3, INPUT_PULLUP);
  Serial.begin(115200);
  lastSample = PIND;
}

void loop() {
  // Capture D2 and D3 in a single port read. No write to PIND.
  const uint8_t sample = PIND;
  report(lastSample, sample);
  lastSample = sample;
  if (Serial.read() == 't') {
    // Replay hypothetical snapshots without writing to any pin.
    report(0xff, 0xfb);
    report(0xfb, 0xf3);
    report(0xff, 0xf3);
  }
}
