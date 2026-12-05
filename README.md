# Enqiao Lu - Personal Website

Personal academic website for Enqiao Lu, a Computer Science and Technology undergraduate at the School of Data Science, The Chinese University of Hong Kong, Shenzhen. Publication status and CV updated December 2026: SpikeOPD accepted at AAAI 2027; ICLR 2027 review scores: 3/3/3. Includes an exchange at Nanyang Technological University (August-December 2026).

Live site: <https://joelu20051115.github.io/>

Background: user-supplied waterfront tree photograph (`assets/campus-background.jpg`), rendered with a 90% pale blue/white CSS overlay for readable text. The original photograph is unchanged.

December 2026 redesign follows the composition of https://sp4595.github.io/: fixed navigation, sticky profile and simple section rules. Each publication has its own full-width main figure below its title, authors and links. SpikeOPD uses the exact overview image supplied by the user on December 5. The original black-and-white border collie hops above section and paper headings and moves to other visible headings as the reader scrolls. Reduced-motion preferences disable hopping and smooth transitions.

All four papers use white-trimmed original PDF figures, displayed as vector SVG exports. Click any figure to open its cropped PDF. The workshop figure is capped at 560px wide; the other figures fill their rows. The collie flips left/right with movement, has a visible takeoff/landing cycle, and finishes its jump before returning to idle. No build tools or third-party runtime requests are needed. Run `python -m http.server 8796` to preview and `python tests/validate_site.py` to check content, anchors and local assets.

## Research interests

- Embodied AI
- LLM post-training
- Reinforcement Learning
- Multimodal large language models

## Repository structure

- `index.html` - page content and metadata
- `styles.css` - responsive visual design
- `script.js` - navigation and scroll interactions
- `profile.png` - profile portrait
- `assets/Enqiao_Lu_CV.pdf` - current English CV (December 2026)
- `assets/papers/` - main figures from the four manuscripts
- `assets/logos/` - original institution logos
- `assets/border-collie.webp` - original transparent mascot, generated with built-in imagegen
- `assets/figure-provenance.json` - figure, logo, icon and mascot sources, plus the mascot prompt
- `assets/LICENSE-acad-homepage.txt` - upstream MIT notice (Yi Ren, 2022)
- `assets/icons/LICENSE-font-awesome.txt` - Font Awesome Free licensing

Visual reference: [Mingcong Lei](https://sp4595.github.io/), based on [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io). Original reference author text, portrait and research figures are not included. Original Font Awesome Free 6.4.0 SVG icons are distributed with their license.

Contact: <124090411@link.cuhk.edu.cn>
