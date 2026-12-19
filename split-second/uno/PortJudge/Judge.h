#pragma once
#include <stdint.h>

namespace judge {
// Classic Uno R3. D2 and D3 have pull-ups, so a pressed button reads 0.
enum Result : uint8_t { idle, left, right, tie };

inline uint8_t pressed(uint8_t sample) {
  return static_cast<uint8_t>((sample ^ 0xffu) >> 2) & 3u;
}

// An edge is a 0-to-1 transition in the two-bit pressed mask.
// Both players get the same sampling interval. Test both bits before deciding.
inline Result decide(uint8_t previous, uint8_t current) {
  const uint8_t edges = pressed(current) & ~pressed(previous);
  switch (edges) {
    case 1: return left;
    case 2: return right;
    case 3: return tie;
    default: return idle;
  }
}
}  // namespace judge
