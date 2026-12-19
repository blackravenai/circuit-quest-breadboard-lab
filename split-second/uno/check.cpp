#include "PortJudge/Judge.h"
#include <cstdio>
using namespace judge;

// Same two buttons, but the players swap seats. Exchange bits 2 and 3.
static uint8_t swapSeats(uint8_t v) {
  return (v & 0xf3u) | ((v & 4u) << 1) | ((v & 8u) >> 1);
}

int main() {
  unsigned wrong = 0, asymmetric = 0, ties = 0, biased = 0;
  for (unsigned before = 0; before < 256; ++before) {
    for (unsigned now = 0; now < 256; ++now) {
      const bool a = (before & 4u) && !(now & 4u);
      const bool l = (before & 8u) && !(now & 8u);
      const Result expected = a && l ? tie : a ? left : l ? right : idle;
      const Result actual = decide(before, now);
      if (actual != expected) ++wrong;
      if (expected == tie) ++ties;
      const Result reverse = decide(swapSeats(before), swapSeats(now));
      const Result mirrored = actual == left ? right : actual == right ? left : actual;
      if (reverse != mirrored) ++asymmetric;
      // Common bug. The first branch silently claims every tie.
      const Result firstBranch = a ? left : l ? right : idle;
      if (firstBranch != expected) ++biased;
    }
  }
  std::printf("All 65536 pairs. Wrong %u, asymmetric %u, ties %u, left-first errors %u.\n",
              wrong, asymmetric, ties, biased);
  if (wrong || asymmetric || ties != 4096 || biased != ties) return 1;
  std::puts("Fast samples (FF FB F3) give A, L. Slow samples (FF F3) give tie.");
  return (decide(0xff, 0xfb) == left && decide(0xfb, 0xf3) == right &&
          decide(0xff, 0xf3) == tie) ? 0 : 1;
}
