import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Golden Hour — original J'adore-inspired kitchen perfume, one 10 ml bottle (not the proprietary formula).
Skin-safe fragrance oils, in drops (pipette): Base: musk 4, vanilla 3, cedar 2, blackberry 2. Heart: jasmine 6, lily-of-the-valley 4, tuberose 3, freesia 3, rose 3, orchid 2, plum 2, violet 2. Top: pear 4, melon 3, magnolia 3, peach 3, mandarin 4, bergamot 3. Plus perfumer's alcohol 8 g.
In a clean glass vial, add base oils first and swirl, then heart oils one by one, swirling after each. Add top oils last, pour in alcohol, cap and shake 10 seconds until clear.
Label and macerate in a dark cupboard 2 weeks, shaking daily; it opens sunlit and fruity, blooms white-floral, then settles warm, musky, softly woody. Patch-test one drop inside your elbow, wait 24 hours, and stop use if it itches or reddens.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
