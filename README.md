# One-Star Review, Written by the Cat

Entry for the make.fun bounty
`u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91`
($2, deadline 5 Dec 2026 19:05 WIB).

## The entry

A house cat's one-star review of its owner's work-from-home setup,
written in the cat's own voice:

> One star. He bought a $90 chair and sits on my spot.
> I run meetings from inside the keyboard. No treats served.

111 characters (112 bytes with the trailing newline), 22 words — inside
the 1–130 character gate and roughly 20 words.

## Why this angle

One concrete, drawable image (the cat running meetings from inside the
keyboard), one specific number ($90 chair), one clear feline grievance
(the stolen spot), and a punchline closer. No generic list of complaints.

## Verification

Run `MAKEFUN_OUTPUT_DIR=/tmp/cat-out node main.ts` twice and diff the
outputs; both runs must be identical, and `entry.txt` must be 111
characters of review text plus a trailing newline.

## How it runs

`main.ts` (Node 22) writes the review to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It removes
any stale `entry.txt` first, never the output directory itself, and the
output is a fixed string, so two runs are byte-identical.
