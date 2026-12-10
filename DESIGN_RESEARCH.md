# Portfolio design research

Research preceded application changes. Public references were reviewed through primary-site extracts and search-indexed first-party content. Those extracts establish content, hierarchy and link structure. They do not establish animation timing, breakpoint behaviour or exact visual treatment. Local browser screenshots capture the actual old portfolio separately. The live domain did not resolve through the research tool. Some inspiration sites returned access errors.

## Engineering portfolio review

| Portfolio | What the public material shows |
| --- | --- |
| [Ori Algave](https://orialgave.com/) | An index leads to CAD, analysis, build evidence and failures. |
| [Tayo](https://tayoproject.dev/) | The wing case puts a hand-calculation-to-FEA comparison in the preview. |
| [Seojoon Kwon](https://www.seojoonkwon.com/) | Propulsion and CNC summaries name the role, tools and practical work. |
| [Luca Obwegs](https://lucaobwegs.com/) | Hardware progress and simulation validation are distinct project states. |
| [Nhan Dang](https://tranthunhan.github.io/) | A personal engineering index provides a direct route into project work. |
| [Evan Comiskey](https://evancomiskey.com/) | A dedicated project portfolio gives engineering work its own destination. |
| [Erin Menezes](https://sites.google.com/view/erinmenezes/home) | Project-specific navigation gives the work priority. |
| [Mak Islam](https://www.makislam.ca/) | Mechanical engineering and robotics share one professional identity. |
| [Brandon Tsui](https://www.btsui.dev/) | The personal engineering site uses projects as evidence of capability. |
| [Avanthika Vuppala](https://www.avanthikavuppala.com/) | A featured avionics CFD case leads into a second tier of mechanical projects. |
| [Chase Norvell](https://chasenorvell.com/) | Mechanical engineering projects get dedicated portfolio space. |
| [Dragos Patca](https://patcadragos.github.io/index.html) | Mechatronics project indexing makes mixed hardware and software work discoverable. |
| [Rithik Bala](https://rithik-bala.github.io/Portfolio/index.html) | A dedicated portfolio turns multidisciplinary work into scannable entries. |
| [Reza Babapiri](https://reza-babapiri.github.io/index.html) | The site frames engineering work as a collection of projects. |
| [Jaafar Yazbik](https://jaafaryazbik.me/) | Project revisions and progress communicate the maturity of builds. |
| [Aarrav Anil](https://aarravanil.com/assets/documents/ML_doc.pdf) | A dedicated ML technical portfolio gives computational work room for methods and evaluation. |

The [MIT MechE Communication Lab](https://mitcommlab.mit.edu/meche/commkit/portfolio/) calls for quick parsing, technical visuals, individual contributions and results tied to objectives. [MIT's Maker Portfolio guidance](https://mitadmissions.org/apply/firstyear/portfolios-additional-material/) also values substantial original work. Lead with the rig's purpose and status, distinguish Shawn's actions from team outcomes, and reserve test claims for published evidence. Keep contact and résumé available across routes.

## Technology and design references

| Site | Pattern observed in public material |
| --- | --- |
| [Apple Mac](https://www.apple.com/mac/) | Product names and product choices organise the page. |
| [Linear](https://linear.app/) | Product workflows and interface previews carry the narrative. |
| [Vercel](https://vercel.com/) | Developer workflows make infrastructure concrete. |
| [OpenAI](https://openai.com/) | An editorial index gives priority to named releases and research. |
| [Anthropic](https://www.anthropic.com/) | Research, company news and product announcements have distinct entry points. |
| [SpaceX](https://www.spacex.com/) | Missions and vehicles supply the organising subjects. |
| [Figure](https://www.figure.ai/) | Named hardware and demonstrations anchor the company's claims. |
| [Anduril](https://www.anduril.com/) | The public page identifies the engineering mission directly. The extract was limited to the headline. |
| [Rivian](https://rivian.com/) | A lineup and specific vehicle uses structure the story. |
| [Porsche](https://www.porsche.com/) | Model families are fast entry points into product detail. |
| [NVIDIA](https://www.nvidia.com/) | Research, products and developer material are discoverable by subject. |
| [Nothing](https://nothing.tech/) | Individual hardware products anchor a catalogue with direct product links. |
| [Teenage Engineering](https://teenage.engineering/) | Tools and devices have a distinctive product vocabulary and individual pages. |
| [Stripe](https://stripe.com/) | Use cases lead into specific products and capabilities. |
| [Framer](https://www.framer.com/) | Examples of finished work support the product proposition. |
| [Tesla](https://www.tesla.com/) | Named vehicles and direct product actions provide fast entry points. |

[Awwwards' Active Theory V6](https://www.awwwards.com/sites/active-theory-v6) supplies a motion-led studio reference through its award entry and stills. [SiteInspire](https://www.siteinspire.com/) and [Minimal Gallery](https://minimal.gallery/) give curated editorial references. [Lapa Ninja](https://www.lapa.ninja/) is a landing-page catalogue and [Mobbin](https://mobbin.com/) is useful for comparing interaction patterns. Godly, Land-book and Behance returned access errors. Boston Dynamics presented an interstitial during the homepage check. The clearest translation to a portfolio is specific imagery, one clear action at a time, and different amounts of space for work with different levels of evidence.

## Avoiding generic AI design

A [frontend community discussion](https://www.reddit.com/r/claude/comments/1uyhw7o/how_do_you_get_claude_to_stop_producing_the_same/) repeatedly associates centred heroes, uniform cards and purple effects with generic output. An [editorial critique](https://www.techradar.com/pro/website-building/the-ultimate-guide-to-editing-ai-generated-websites) highlights interchangeable structure and vague copy. These are qualitative sources. For this site, actual hardware and editorial proportions are the distinguishing material. Use a square portrait crop, open ruled sections, muted amber, one dominant project, and a compact technical type style for figure labels. Geist is already available in the project and can be self-hosted through its package. A system monospace face keeps figure labels compact.

## Motion and implementation options

| Technique | Visual fit | Delivery trade-off |
| --- | --- | --- |
| SVG streamlines | Crisp, accessible as a static asset | Good fallback. Updating hundreds of points through DOM paths adds avoidable work. |
| Canvas 2D streamlines | Coherent flow and fine lines around a single shape | Bounded drawing cost and no dependencies. Needs a static fallback and an explicit motion lifecycle. |
| Canvas contours or finite-element style mesh | Legible engineering geometry | Strong option for a structural case. A regular mesh competes with the portrait and relates less directly to EDF work. |
| Particle advection | Can show direction and local velocity | Dots commonly obscure the flow geometry on small screens. |
| WebGL shaders or Three.js | Strong for 3D geometry, volume and dense fluid effects | Greater implementation cost and GPU variability for an effect that can be drawn with 2D paths. |
| Numerical fluid simulation | Relevant for an actual analysis tool | Unnecessary for a decorative field and requires careful validation to make physical claims. |

[Bartosz Ciechanowski's airfoil article](https://ciechanow.ski/airfoil/) shows how coherent flow paths can explain a shape. The portfolio uses its own procedural curve geometry with damped pointer deflection and moving line segments. [MDN Canvas optimisation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas), [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) and [Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) inform drawing and scheduling. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) informs focus, target spacing and motion controls. [Web Vitals](https://web.dev/articles/vitals) gives performance metrics. Use the official Next.js [image](https://nextjs.org/docs/app/api-reference/components/image), [metadata](https://nextjs.org/docs/app/api-reference/file-conventions/metadata) and [ESLint](https://nextjs.org/docs/app/api-reference/config/eslint) documentation for the existing App Router stack.

## Baseline audit

Chrome captured home and all five case-study routes at 1440px and 390px before edits. The original layout had a strong name and useful portrait, readable summaries, predictable URLs and direct contact links. On desktop and mobile, the first screen lacked a direct route to work or a résumé. The About and skills blocks delayed access to projects. EDF appeared twice and opened with repeated placeholder media. Project pages preserved useful engineering content but put photos before context, repeated rounded containers and generic sidebar copy, and offered no next-project path or image enlargement.

The local checkout confirmed Next.js 16.2.1, React dependencies, TypeScript, Tailwind 4 and npm lockfile. The app only rendered the homepage and dynamic case-study route. Shared UI scaffolding and the alternate stylesheet were outside this rendering path. The asset contact sheet identified three rotor-tooling photographs, two kart photographs, two cargo CAD views, a motion-render asset without a verified project association, and overlapping whistle visuals. Keep originals. Use the whistle board photograph and the earmuff image to show different aspects of that system.

Public GitHub discovery found EDF, DS3000, AISE 4010, the internship portal, NearMiss, the portfolio and an employer-named project. EDF supplies relevant public evidence for the existing featured case and confirms that ML validation is planned. The group repositories describe image detection and electricity-load forecasting but do not establish Shawn's specific contributions from the reviewed READMEs. [EDF Test Rig](https://github.com/shicks44/EDF_Test_Rig) · [DS3000](https://github.com/shicks44/DS3000-Group-8) · [AISE 4010](https://github.com/shicks44/AISE-4010-Section3-Group1) The portal's README is scaffold documentation, NearMiss focuses on a browser game, and no independent Raspberry Pi case or approved employer project material was established. Keep the focus on the existing five cases.

## Direction selection

| Direction | Credibility and usability | Originality and engineering fit | Performance, accessibility and maintenance |
| --- | --- | --- | --- |
| Photo-led technical portfolio | Direct work and contact routes, scannable problem and ownership | Strong image-led composition with an airflow study tied to aerospace interest | Server-rendered pages, scoped canvas, native modal and static media |
| Light engineering report | Excellent print legibility, fast scanning | Familiar documentation style with less depth on arrival | Lowest animation cost and low maintenance |
| Immersive engineering simulation | High impact on a large display, slower route to evidence | Strong motion and spatial character | Highest GPU, reduced-motion, mobile navigation and maintenance cost |

Choose the photo-led direction. The homepage moves from identity and actions to one propulsion feature, an index of four distinct builds, experience, skills and contact. Case studies use a shared hierarchy but let the evidence dictate each story. Charcoal and warm off-white provide contrast, while amber connects actions and the field.

## Rendered review and refinements

1. **Frontend design**. Compared the 1440px and 390px hero renders with the baseline. Kept the portrait square-edged, strengthened type hierarchy, and tightened mobile actions so the first screen shows the name, discipline, photograph and actions together. Compared the animated, unbroken flow lines with the static reference. The animation adds moving highlights and a subtle deflection while keeping identical overall geometry.
2. **Engineering review**. Read the rendered index, project headers and case studies. Moved engineering visuals above the long-form narrative and added a direct jump to engineering details. Checked asset identity against the contact sheet, moved the wearable prototype image to the lead and grouped supporting mobile images. Included the EDF's development state and documented the test channels without adding a performance claim.
3. **Implementation review**. Tested every route at ten widths. Fixed the two visible-name errors flagged by axe, simplified the mobile menu and modal keyboard paths, and confirmed the static flow under reduced motion. Production checks and lab metrics are in [qa/README.md](qa/README.md).

The sandboxed local Chrome browser could render the project but returned network errors for the public reference sites, and the live portfolio domain failed DNS in that browser. Reference-site motion and breakpoint behaviour therefore remain unverified. The design review uses the source extracts and award entry for public references, and actual Chrome renders for the old and redesigned code.
