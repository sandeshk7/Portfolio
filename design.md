# Design system

## Idea
The moon has opened its eye and the soul is sealed. Roughly 70% professional portfolio, 30% supernatural. The Infinite Tsukuyomi moon, the seal and the purple flame are the only recurring motifs.

## Colour
Tokens are at the top of `src/styles/index.css`.

| Role | Values |
| :--- | :--- |
| Ground | Void #08070B, Shadow #100D14, Charcoal #17131D |
| Danger | Crimson #B5122A, Death #E32636, Maroon #4A0715 |
| Spirit | Spirit #7138A8, Phantom #A66CFF, Chakra #29153F |
| Text | Ghost #F2EDF5, Ash #99919F |
| Rare highlight | Seal gold #C8A45D, technique numbers only |

Muted #625B68 is too dark for text; use it for placeholders and locked icons. Small red text uses Ember #F0505C, a lifted Death Red that stays readable.

## Type
- Everything: Manrope. Titles in capitals
- Japanese: Noto Serif JP, decoration only

## Motion
- The opening is the Eight Trigrams Seal. It lasts about two seconds, plays on every load, and any input skips it
- Sections rise in once
- With reduced motion on, the opening is skipped and the scenes hold still
