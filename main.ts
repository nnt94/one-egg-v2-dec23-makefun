// One Egg, One Seriously Upgraded Breakfast — make.fun entry v2
// "'Nduja Silk Scramble", replacing v1 "Five-Minute Salsa Shakshuka"
// (ranked 3,795/4,248 in round 1).
// Live verify 08:38 VN 23/12/2026: accepting submissions, entry fee
// null (detail and quota), can_submit true, entries_made 1,
// day_left 3/3, field 6,243 submissions, paid places 10, pot $2.01
// USDC, R2 cutoff 07:04:32 VN 24/12, deadline 07:05 VN 25/12.
// Program writes ONE plain-text line to /output/entry.txt (brief:
// under 180 characters, no URLs or hashtags) and prints exactly
// that line. Judge: an everyday home cook weighing on-brief one
// addition/trick, instant craving, simplicity, flavor punch, and
// whether the single addition feels smart and effective.
// Field scan: first 2,000 readable titles of 6,243. Crowded by
// title word: crisp 581, breakfast 536, chili 489, butter 206,
// lacy 197, lace 162, yolk 159, parmesan 156, jammy 118, miso 112,
// fried 108, feta 96, skirt 92, brown 87, frico 66, basted 65,
// pesto 22, scramble 27-32. Dominant mechanism: a fried egg in
// chili crisp with lacy edges and a jammy yolk, plus feta or
// parmesan cheese skirts and miso brown butter. v1 poached the egg
// in salsa (shakshuka in only 6 titles, salsa 5) and still ranked
// in the bottom tenth, so v2 changes mechanism entirely: no
// frying, no poaching in sauce, no cheese crust — a soft scramble
// whose texture, not a topping, is the upgrade.
// Candidates, each a different mechanism, exact title counts:
//  1. 'nduja silk scramble ('nduja 2, scramble 32): melt a teaspoon
//     of spicy Calabrian pork paste, stir the beaten egg low and
//     slow into silky ribbons glossed with its fat; the paste is
//     already salted, so nothing else is needed.
//  2. furikake tamagoyaki (furikake 1, tamagoyaki 0, rolled 0):
//     whisk the egg with a teaspoon of furikake, pour in thirds
//     into a small pan, rolling each layer into a neat log with
//     sesame and seaweed in every slice.
//  3. dukkah-crusted soft egg (dukkah 0, crust 45): soft-boil
//     6 1/2 minutes, peel warm, roll in a tablespoon of dukkah for
//     a crunchy hazelnut-sesame crust around a jammy yolk.
//  4. pickle-brine poach (pickle 2, brine 1, poach 4): poach the
//     egg in simmering pickle brine cut with water for dill-and-
//     garlic whites with no chopping.
//  5. egg-drop stock ribbons (stock 0, soup 2, ribbons 1): swirl
//     the beaten egg in a thin stream into simmering chicken
//     stock for a two-minute savory breakfast soup.
//  6. XO silk scramble (xo 3): sizzle a teaspoon of XO sauce, stir
//     the egg low into silky curds glossed with dried-shrimp and
//     chilli umami.
// Picked #1: it is the only candidate that scores on every judge
// axis at once. One teaspoon of one jarred addition does three
// jobs — cooking fat, seasoning and sauce — so the line can
// honestly end "no salt needed", which is the smart-trick proof.
// Stirring low and slow for a stated 90 seconds turns one egg
// into silky ribbons, a texture almost none of the fried-lace
// field offers, and spicy smoky pork fat is the strongest craving
// and flavor punch of the six. Rejected: tamagoyaki (#2) is
// distinctive but rolling thirds reads fiddly to an everyday cook,
// so it loses on simplicity; dukkah (#3) is visual but peeling a
// warm soft egg and coating it risks a broken yolk, and "crust"
// already fills 45 titles via cheese; pickle-brine (#4) is a
// clever trick with niche craving; egg-drop soup (#5) is simplest
// but the flavor punch is only as good as the stock; XO (#6) is
// luxurious but needs explaining dried shrimp and scallop, which
// spends the line's characters on a glossary instead of craving,
// while 'nduja can be sold in three words: spicy, smoky, pork.
// The parent draft ("the yolk breaks character exactly once, on
// cue, over the toast") was dropped: it is a joke about an egg,
// not a recipe, so it would fail on-brief one addition/trick and
// flavor punch no matter how charming the theatre metaphor is.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision pass (23/12/2026): tightened the first draft's line in
// three places. "Pour in one beaten egg" replaces "add" because
// pouring is the actual motion that makes ribbons; "stir low and
// slow" replaces "stir gently" because low heat is the technique
// that keeps the curds silky instead of rubbery, and the judge
// rewards a trick they can copy; "glossed in" replaces plain "in"
// so the pork fat reads as a sauce coating every ribbon, which is
// the craving image. "No salt needed" replaces "no extra salt
// needed" — shorter, and the stronger claim is also the true one
// since 'nduja is cured and salted. Rejected in the same pass:
// naming it "Calabrian" in the line (geography spends characters
// the flavor words earn back), adding toast to serve it on (a
// second addition the brief forbids), and "breakfast, upgraded"
// as a closer (the field's most repeated phrase, and it claims
// what the ribbons already prove).
const line =
  "Melt 1 teaspoon 'nduja in a small pan, pour in one beaten egg and stir low and slow for 90 seconds: silky ribbons glossed in spicy, smoky pork fat, no salt needed.";

// Brief: single plain-text line, under 180 characters, no URLs or
// hashtags. Enforce the brief limit.
const LIMIT = 179;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.includes("#") || /https?:|www\./i.test(line)) {
  throw new Error("line must contain no URLs or hashtags");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, brief allows under 180`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
