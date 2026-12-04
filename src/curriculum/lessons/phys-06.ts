import type { WrittenLesson } from './index'

export const phys06: WrittenLesson = {
  id: 'phys-06',
  story: 'In 1836 Faraday built a cube of wood and wire twelve feet on a side, covered it in foil, charged it until sparks flew from its corners \u2014 and climbed inside with his most sensitive electroscope. It did not move.',
  sections: [
    {
      stage: 'history',
      title: 'Counting lines through a surface',
      blocks: [
        { kind: 'prose', text: `Coulomb's law gives the field of any arrangement of charges by adding up point contributions. For anything but the simplest shapes that sum is hard. Mathematicians of the late eighteenth century found a short cut that works whenever the arrangement has symmetry.

Lagrange (1773) found the key relation in the theory of gravitation, and Gauss proved it in general form in 1813 and applied it to electricity and magnetism in the 1830s and 1840s. Stated in Faraday's language, it is almost obvious: **the number of field lines leaving any closed surface is proportional to the charge inside it.** Lines begin and end only on charges; so a surface enclosing no charge has as many lines going in as coming out, and a surface enclosing charge $Q$ has a net outflow proportional to $Q$ — whatever its shape, and wherever the charge sits inside.

Faraday demonstrated the most important consequence in 1836. He built a large insulated room covered in conducting foil, charged it heavily from an electrostatic machine, and went inside with an electroscope. Nothing inside responded, however strongly the outside was charged. The charge on a conductor sits on its outer surface, and the field inside a closed conductor is zero. We still call such an enclosure a **Faraday cage**.` },
      ],
    },
    {
      stage: 'need',
      title: 'Symmetry, and protection',
      blocks: [
        { kind: 'prose', text: `Gauss's law earns its place twice over.

**As a calculation tool**, it turns hard integrals into one line for spheres, cylinders and planes — which happen to be the shapes of cables, busbars, capacitor plates, transmission conductors, and the charged spheres of laboratory equipment. Most first-estimate field calculations in high-voltage engineering are Gauss's law.

**As a principle**, it explains why conductors shield. Every screened cable, every shielded enclosure, every coaxial connector, and the reason you are safe inside a car or an aircraft struck by lightning, follow from what Faraday saw inside his cage.

And it is the first of [[em-07|Maxwell's four equations]] — the one that says charges are the sources of electric field.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Flux: how much field passes through',
      blocks: [
        { kind: 'prose', text: `Define the **electric flux** through a small patch of surface as the field strength times the patch's area, counting only the component of the field perpendicular to the patch. A field skimming along a surface contributes nothing; a field striking it head-on contributes fully. In Faraday's picture, flux counts the lines that pierce the surface.

Now take a point charge and surround it with a sphere of radius $r$. The field is $q/(4\\pi\\varepsilon_0 r^2)$ everywhere on the sphere and perpendicular to it. The total flux is field times area:

$$\\frac{q}{4\\pi\\varepsilon_0 r^2} \\times 4\\pi r^2 = \\frac{q}{\\varepsilon_0}$$

The radius has cancelled. That is the inverse-square law at work: the field weakens exactly as fast as the area grows. And because the lines are continuous, deforming the sphere into any other closed surface around the charge changes nothing — lines that tilt through a slanted patch cross a larger area with a weaker perpendicular component, and the two effects cancel exactly. Charges outside the surface send lines in on one side and out on the other, contributing nothing net.` },
        { kind: 'figure', figure: 'gauss-surfaces', caption: 'Gaussian surfaces chosen to match the symmetry: a sphere round a point charge, a cylinder round a line charge, a pillbox through a sheet. On each, the field is either constant and perpendicular or exactly parallel, so the flux integral becomes a product.' },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why the inside of a conductor is empty',
      blocks: [
        { kind: 'prose', text: `Put extra charge on a metal object. Like charges repel, and in a conductor they are free to move, so they push one another as far apart as they can — which means onto the outer surface. They stop moving when the field inside the metal has become zero, because only then is there no force left to move them.

Now apply Gauss's law to a surface drawn just inside the metal. The field there is zero, so the flux is zero, so the enclosed charge is zero. There is no net charge anywhere inside the bulk of a conductor in equilibrium.

Hollow the conductor out. If the cavity contains no charge, the field in the cavity is zero too: any field line in the cavity would have to start and end on the cavity wall, and a charge moving along that line would gain energy going round a loop, which electrostatics does not allow. So a closed conductor — even a thin foil one — completely screens its interior from external static fields. Faraday's electroscope did not move because there was no field for it to feel.

The converse also holds: a charge placed *inside* a closed conductor induces an equal charge on the outside — [[phys-02|the ice pail]] — so a cage does not hide what is inside it unless the cage is earthed.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Field at a conductor\u2019s surface, and why shielding is frequency-dependent',
      blocks: [
        { kind: 'prose', text: `Just outside a conductor, the field is perpendicular to the surface. Apply Gauss's law to a tiny pillbox straddling the surface: no flux through the inside face (the field is zero there), none through the sides (the field is perpendicular), so all the flux crosses the outer face, and $E = \\sigma/\\varepsilon_0$, where $\\sigma$ is the local surface charge density. Where the surface curves sharply, $\\sigma$ is high, and so is the field — the physics behind corona and lightning rods from [[phys-05|the previous lesson]].

**Electric shielding** works for static and slowly varying electric fields because charges on the shield rearrange themselves to cancel the field inside. Even a thin layer of metal, or a mesh, does this well.

**Magnetic shielding is a different matter.** A static magnetic field passes straight through aluminium or copper; Gauss's law for electricity has nothing to say about it. An alternating magnetic field induces eddy currents in a conducting shield that oppose it, but only if the shield is thick compared with the **skin depth** — and at 50 Hz that is about 9 mm in copper and 12 mm in aluminium. A thin aluminium box that blocks a 50 Hz electric field completely will do almost nothing to a 50 Hz magnetic field. Low-frequency magnetic shielding needs high-permeability material such as mu-metal or silicon steel, which diverts the flux rather than blocking it.

At radio frequencies, skin depths are micrometres, and a thin metal enclosure shields both fields well. Then the weak points are the **apertures** — seams, slots, ventilation holes and cable entries.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Gauss\u2019s law and its standard results',
      blocks: [
        { kind: 'equation',
          tex: '\\oint_S \\vec{E}\\cdot\\dd\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}',
          name: 'Gauss\u2019s law',
          meaning: `The total electric flux out of any closed surface equals the charge enclosed divided by $\\varepsilon_0$. It holds for any surface and any arrangement; it is useful for calculation only when symmetry lets you choose a surface on which the field is constant or zero.`,
          symbols: [
            { sym: 'S', desc: 'any closed surface', unit: '\u2014' },
            { sym: 'Q_{\\text{enc}}', desc: 'net charge inside the surface', unit: 'C' },
          ] },
        { kind: 'derivation',
          title: 'Three symmetric cases',
          steps: [
            { tex: 'E\\cdot 4\\pi r^2 = \\frac{Q}{\\varepsilon_0} \;\\Rightarrow\; E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}', why: 'Spherical symmetry: a sphere of radius $r$ concentric with a spherical charge. Outside a uniformly charged sphere the field is exactly that of a point charge at its centre.' },
            { tex: 'E\\cdot 2\\pi r L = \\frac{\\lambda L}{\\varepsilon_0} \;\\Rightarrow\; E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}', why: 'Cylindrical symmetry: a cylinder of radius $r$ and length $L$ around a line charge. The ends contribute no flux because the field is radial.' },
            { tex: 'E\\cdot 2A = \\frac{\\sigma A}{\\varepsilon_0} \;\\Rightarrow\; E = \\frac{\\sigma}{2\\varepsilon_0}', why: 'Planar symmetry: a pillbox through an infinite sheet. Flux leaves through both faces; the field does not depend on distance from the sheet at all.' },
            { tex: 'E\\cdot A = \\frac{\\sigma A}{\\varepsilon_0} \;\\Rightarrow\; E = \\frac{\\sigma}{\\varepsilon_0}', why: 'At a conductor\u2019s surface: the pillbox has flux only through its outer face, since the field inside the metal is zero. Twice the field of an isolated sheet with the same charge density.' },
          ],
          result: `Four results that cover spheres, wires, coaxial cables, parallel plates and conductor surfaces. Between two parallel plates carrying $\\pm\\sigma$, the two sheet fields add between the plates and cancel outside, giving $E = \\sigma/\\varepsilon_0$ in the gap and zero elsewhere \u2014 the starting point for [[phys-08|capacitance]].` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'How much charge a sphere can hold',
      blocks: [
        { kind: 'example',
          title: 'A charged sphere in air',
          given: `A smooth metal sphere of radius 10 cm is charged in air, which breaks down at about $3\\ \\text{MV/m}$.`,
          find: `The maximum charge it can hold, and the surface charge density at that point.`,
          steps: [
            { text: `**Field at the surface**, from Gauss's law (the sphere looks like a point charge from outside):`, tex: 'E = \\frac{Q}{4\\pi\\varepsilon_0 R^2}' },
            { text: `**Set it equal to the breakdown strength and solve:**`, tex: 'Q = 4\\pi\\varepsilon_0 R^2 E_{\\text{bd}} = 1.113\\times10^{-10} \\times 0.01 \\times 3\\times10^{6} = 3.34\\ \\mu\\mathrm{C}' },
            { text: `**Surface charge density:**`, tex: '\\sigma = \\varepsilon_0 E_{\\text{bd}} = 8.854\\times10^{-12} \\times 3\\times10^{6} = 26.6\\ \\mu\\mathrm{C/m^2}' },
          ],
          answer: `About $3.3\\ \\mu\\text{C}$ before the air around it breaks down, corresponding to a surface charge density of about $27\\ \\mu\\text{C/m}^2$ \u2014 a limit set by the air, not the sphere.`,
          check: `Because $Q \\propto R^2$ at fixed breakdown field, larger spheres hold much more charge. That is why Van de Graaff generators have large, smooth domes, and why high-voltage terminals use large-radius toroids. The surface density limit, $\\varepsilon_0 E_{\\text{bd}}$, is independent of shape: what shape does is decide where it is reached first.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Cages, screens and coaxial cables',
      blocks: [
        { kind: 'prose', text: `**Cable screens.** Medium- and high-voltage cables have an earthed metallic screen over the insulation. Inside it the field is radial and well defined, so the insulation is stressed predictably; outside it the electric field is zero, so the cable can be touched, buried or laid beside others safely.

**Coaxial cable.** The outer conductor confines the field of the inner one entirely to the space between them. Signals cannot leak out, and external electric fields cannot get in — the basis of instrumentation, RF and video cabling.

**Shielded enclosures and screened rooms.** For EMC testing, MRI suites and sensitive measurement, rooms are lined with metal sheet or mesh, with special doors, filtered power entries and honeycomb ventilation panels.

**Vehicles and aircraft in lightning.** The metal body is a Faraday cage: the strike current flows over the outer skin and the field inside stays low. (The shape matters less than continuity: carbon-composite aircraft have conductive meshes embedded in their skins for this reason.)

**Live-line working.** Linemen working on energised high-voltage conductors wear conductive suits that form a personal Faraday cage, and are bonded to the line potential.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing a shield that works',
      blocks: [
        { kind: 'prose', text: `**Know which field you are fighting.** Electric fields are stopped by any conductive, earthed enclosure. Low-frequency magnetic fields are not; they need thickness, high permeability or cancellation by geometry (twisting conductors, keeping go and return together). Most shielding failures at power frequency come from confusing the two.

**Apertures leak.** At high frequencies a slot behaves like an antenna, and transmits efficiently when its length approaches half a wavelength. A common rule keeps the longest dimension of any aperture below about one-twentieth of the shortest wavelength of concern for roughly 20 dB of shielding. At 1 GHz ($\\lambda = 30$ cm) that is 15 mm. Seams are made with conductive gaskets; ventilation uses honeycomb that acts as a waveguide below cut-off.

**Cable entries defeat cages.** A wire passing into a shielded box carries interference straight in. Every cable crossing the boundary must be filtered, or its screen bonded to the enclosure all the way round (a 360° bond, not a pigtail).

**Earthing the screen.** A floating screen picks up whatever potential its surroundings impose. Screens are earthed — and whether at one end or both is a design decision: one end avoids circulating currents at power frequency; both ends give better high-frequency shielding. Cable screens on MV systems are typically bonded at both ends or cross-bonded, and the induced screen currents are included in the thermal rating.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What Gauss\u2019s law cannot do alone',
      blocks: [
        { kind: 'prose', text: `**Symmetry is required for calculation.** Gauss's law is always true, but it gives the field directly only when symmetry tells you the field is constant over a surface. A cube of charge, a finite wire or two unequal spheres need superposition, potential theory or numerical methods.

**Infinite shapes are idealisations.** "Infinite" lines and planes are good models only far from their ends and edges. Near the edge of a capacitor plate the field fringes and strengthens; near the end of a cable screen the stress concentrates, which is why cable terminations need stress control.

**Shielding is never perfect.** Real shields have finite conductivity, seams, apertures and penetrations. Shielding effectiveness is quoted in decibels and varies strongly with frequency.

**Magnetic fields obey a different Gauss's law.** For magnetism, the flux through any closed surface is always zero, because there are no magnetic charges. That is why magnetic fields cannot be screened the same way \u2014 see [[em-01|magnetism]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p6q1', type: 'numeric',
      prompt: `A long straight wire carries a uniform charge of $2.0\\ \\mu\\text{C/m}$. What is the field magnitude 5.0 cm from it, in kV/m?`,
      answer: 719, unit: 'kV/m', tolerance: 0.02,
      solution: `$$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2.0\\times10^{-6}}{2\\pi \\times 8.854\\times10^{-12} \\times 0.05} = \\frac{2.0\\times10^{-6}}{2.782\\times10^{-12}} = 7.19\\times10^{5}\\ \\text{V/m}$$

About 719 kV/m \u2014 a quarter of the breakdown strength of air, at five centimetres. Closer to the wire it is higher still, which is why thin high-voltage conductors suffer corona.`,
      hint: `Use a cylindrical Gaussian surface: $E = \\lambda/(2\\pi\\varepsilon_0 r)$.`,
    },
    {
      id: 'p6q2', type: 'mcq',
      prompt: `A point charge sits inside a closed surface but not at its centre. Moving the charge to a different point inside the surface changes:`,
      choices: [
        { text: `The total flux through the surface`, why: 'Total flux depends only on the enclosed charge.' },
        { text: `The distribution of flux over the surface, but not its total`, correct: true, why: 'Correct. The field pattern on the surface changes; the net outflow does not.' },
        { text: `Neither the total nor the distribution`, why: 'The local field on the surface certainly changes as the charge moves nearer one side.' },
        { text: `The enclosed charge`, why: 'The charge is the same; only its position has changed.' },
      ],
      solution: `Gauss's law fixes the total flux at $Q/\\varepsilon_0$ regardless of where inside the surface the charge sits. But the local field on the surface is stronger on the side nearer the charge and weaker on the far side. More of the flux leaves through the near side, but the total is unchanged. This is why Gauss's law alone cannot give the field unless symmetry forces the field to be uniform over the surface.`,
    },
    {
      id: 'p6q3', type: 'mcq',
      prompt: `A thin aluminium enclosure is installed around equipment near a busbar carrying 2000 A at 50 Hz. Which interference does it block effectively?`,
      choices: [
        { text: `Both the 50 Hz electric and magnetic fields`, why: 'Thin aluminium is far thinner than the 50 Hz skin depth of about 12 mm and does little to the magnetic field.' },
        { text: `The 50 Hz electric field, but not the 50 Hz magnetic field`, correct: true, why: 'Correct. Electric fields are cancelled by surface charges; low-frequency magnetic fields need thickness or high-permeability material.' },
        { text: `The 50 Hz magnetic field, but not the electric field`, why: 'It is the other way round.' },
        { text: `Neither, because aluminium is not magnetic`, why: 'Being non-magnetic does not stop it shielding electric fields.' },
      ],
      solution: `Any earthed conductive enclosure cancels an external electric field with rearranged surface charges \u2014 that is Gauss's law at work. A 50 Hz magnetic field is different: aluminium shields it only through eddy currents, and only when the shield is comparable to or thicker than the skin depth (about 12 mm for aluminium at 50 Hz). A thin enclosure barely attenuates it. Busbar magnetic interference is reduced by distance, by arranging conductors so their fields cancel, or by high-permeability shielding.`,
    },
    {
      id: 'p6q4', type: 'mcq',
      prompt: `Why is the field inside an empty cavity in a conductor zero, even if the conductor is charged?`,
      choices: [
        { text: `Because the charge of the conductor sits on its outer surface and any field line in the cavity would have to start and end on the cavity wall, which electrostatics forbids`, correct: true, why: 'Correct. With no charge in the cavity and the wall at one potential, no field line can exist there.' },
        { text: `Because metal absorbs electric fields`, why: 'Metals do not absorb static fields; their charges rearrange to cancel them.' },
        { text: `Because the cavity is in a vacuum`, why: 'A vacuum does not prevent fields.' },
        { text: `It is not zero; it equals the field outside`, why: 'That is the opposite of what Faraday observed.' },
      ],
      solution: `The conductor is an equipotential. A field line inside the cavity would run from one point of the wall to another, and the potential would have to fall along it \u2014 but both ends are at the same potential. So there can be no field line, and the field in a charge-free cavity is zero. External charges simply redistribute the charge on the outer surface.`,
    },
    {
      id: 'p6q5', type: 'mcq',
      prompt: `A shielded enclosure must provide about 20 dB of attenuation up to 2 GHz. Using the $\\lambda/20$ rule, what is the largest acceptable slot length?`,
      choices: [
        { text: `About 7.5 mm`, correct: true, why: 'Correct. At 2 GHz, $\\lambda = 15$ cm, and one-twentieth of that is 7.5 mm.' },
        { text: `About 75 mm`, why: 'That is $\\lambda/2$, which is where a slot radiates most efficiently.' },
        { text: `About 15 cm`, why: 'That is a whole wavelength.' },
        { text: `Any size, because slots do not matter`, why: 'Slots are usually the dominant leakage path.' },
      ],
      solution: `Wavelength at 2 GHz: $c/f = 3\\times10^{8}/2\\times10^{9} = 0.15$ m. One-twentieth is 7.5 mm. A slot behaves like an antenna and transmits efficiently as its length approaches half a wavelength; keeping it to a small fraction of the shortest wavelength of concern keeps it a poor antenna. Long seams are therefore closed with gaskets or fastened at short intervals.`,
    },
  ],

  problems: [
    {
      id: 'p6p1', level: 1,
      statement: `A charge of $10\\ \\text{nC}$ sits at the centre of a cube of side 20 cm.

Find the total electric flux through the cube and the flux through one face. What changes if the charge is moved to one corner of the cube, just inside?`,
      solution: `**Total flux:**

$$\\Phi = \\frac{Q}{\\varepsilon_0} = \\frac{10\\times10^{-9}}{8.854\\times10^{-12}} = 1129\\ \\text{V\\,m}$$

**Through one face**, by symmetry, a sixth of it: $188\\ \\text{V\\,m}$.

**Charge at a corner.** The total is unchanged as long as the charge is inside, at $1129$ V m. But the faces are no longer equivalent: the three faces meeting at that corner receive almost no flux (the field skims along them), and nearly all the flux leaves through the three far faces. Gauss's law gives the total; symmetry is what lets you share it out \u2014 and here the symmetry is gone.

(A neat consequence: if the charge sits exactly *at* a corner, an eighth of its flux enters this cube, because eight cubes meet at a corner and share it equally \u2014 so the flux would be $141$ V m.)`,
      answer: `1129 V\u00b7m in total, 188 V\u00b7m per face. Moved to a corner but still inside, the total is unchanged but the far faces take nearly all of it.`,
    },
    {
      id: 'p6p2', level: 2,
      statement: `A coaxial cable has an inner conductor of radius 0.50 mm and an earthed outer conductor of inner radius 2.0 mm. The inner conductor carries $+50\\ \\text{nC/m}$.

Find the field just outside the inner conductor, just inside the outer one, and outside the cable. Explain why the outer conductor carries $-50$ nC/m on its inner surface, and what this implies for stress on the insulation.`,
      solution: `**Between the conductors**, a cylindrical Gaussian surface encloses only the inner conductor's charge:

$$E(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$$

At $r = 0.50$ mm:

$$E = \\frac{50\\times10^{-9}}{2\\pi \\times 8.854\\times10^{-12} \\times 5\\times10^{-4}} = 1.80\\times10^{6}\\ \\text{V/m}$$

At $r = 2.0$ mm, four times smaller: $4.49\\times10^{5}$ V/m.

**Outside the cable.** The field inside the metal of the outer conductor must be zero, so a Gaussian surface within that metal must enclose zero charge \u2014 which means the inner surface of the outer conductor carries $-50$ nC/m. Because the outer conductor is earthed, its outer surface carries nothing. A Gaussian surface outside the cable then encloses $+50 - 50 = 0$, and the field outside is zero.

**Implications for the insulation.** The stress is highest at the inner conductor, four times the stress at the outer, because the field falls as $1/r$. The insulation is most heavily stressed in a thin layer next to the core, and that is where breakdown would start. Real cables put a semiconducting screen directly over the conductor to smooth out the strands, since every strand surface would otherwise be a small radius of curvature with a local field enhancement. Optimising the ratio of radii for a given voltage is a classic problem solved in [[phys-07|the next lesson]], once potential is available.`,
      answer: `$1.80$ MV/m at the inner conductor, $0.45$ MV/m at the outer, zero outside. The outer conductor\u2019s inner surface carries $-50$ nC/m to make the field in its metal zero; stress peaks at the core, so the core screen must be smooth.`,
    },
    {
      id: 'p6p3', level: 3,
      statement: `A sensitive measurement instrument sits 1.5 m from a 400 V switchboard with busbars carrying up to 1600 A at 50 Hz, and also near a 900 MHz radio. It shows interference at both frequencies.

Diagnose which field is responsible at each frequency and design a shielding scheme. Quantify the skin depths, the aperture limits, and explain what you would do with the cables entering the enclosure.`,
      solution: `**At 50 Hz, the problem is almost certainly magnetic.** The busbar voltage is only 400 V, so the electric field 1.5 m away is small and easily screened by any earthed metal. The current, however, is large. If the go and return conductors are separated by $s = 0.1$ m, the net field at 1.5 m is roughly that of a two-wire line:

$$B \\approx \\frac{\\mu_0 I s}{2\\pi r^2} = \\frac{4\\pi\\times10^{-7} \\times 1600 \\times 0.1}{2\\pi \\times 1.5^2} = 14\\ \\mu\\text{T}$$

That is a substantial power-frequency field \u2014 about a third of the Earth's static field, and alternating \u2014 which will induce voltages in any loop of wire in the instrument.

**Skin depths at 50 Hz:** $\\delta = \\sqrt{\\rho/(\\pi f \\mu)}$.

- Copper: $\\sqrt{1.72\\times10^{-8}/(\\pi \\times 50 \\times 4\\pi\\times10^{-7})} = 9.3$ mm
- Aluminium: $11.6$ mm
- Mu-metal ($\\mu_r \\sim 20\\,000$ at low field): about $0.1$ mm \u2014 but its value lies mainly in diverting flux rather than eddy currents.

A thin aluminium box would block the 50 Hz electric field and do almost nothing to the magnetic one.

**Remedies for 50 Hz, in order of cost-effectiveness:**

1. *Fix the source geometry.* Bring the go and return busbars closer or interleave the phases; the field falls with conductor separation and as $1/r^2$ (or faster) for a balanced arrangement.
2. *Distance.* The two-wire field falls as $1/r^2$; doubling the distance quarters it.
3. *Reduce the victim's loop area.* Twisted pairs, signal and return routed together, compact layout. Induced voltage is proportional to loop area.
4. *Magnetic shielding* with high-permeability alloy or nested layers, where nothing else suffices \u2014 expensive and sensitive to saturation and mechanical stress.

**At 900 MHz, the problem is the radio's electromagnetic field**, coupling through apertures and cables. Here a thin enclosure works: the skin depth of aluminium at 900 MHz is about 2.7 \u00b5m, so even 1 mm sheet is hundreds of skin depths thick.

- Wavelength: $\\lambda = 3\\times10^{8}/9\\times10^{8} = 33$ cm. 
- Aperture limit for about 20 dB: $\\lambda/20 \\approx 17$ mm. Seams need conductive gaskets or screws at intervals below this. Ventilation through honeycomb panels, which act as waveguides below cut-off.
- Display windows: conductive-coated glass or fine mesh.

**Cables \u2014 usually the real culprit.** Every cable entering the enclosure is an antenna that carries interference inside, bypassing the shield entirely.

- Screened cables with the screen bonded **360\u00b0** to the enclosure wall at the entry point (a gland), not via a pigtail, which has inductance and is nearly useless at 900 MHz.
- Power and unscreened signal lines through feed-through filters mounted in the wall.
- Consider the 50 Hz aspect too: bonding a screen at both ends closes a loop that the busbar field can drive current around. If that causes trouble at 50 Hz, a capacitor at one end bonds the screen at RF while breaking the 50 Hz loop.

**Verify.** Measure before and after with a magnetic field probe at 50 Hz and a spectrum analyser at 900 MHz. Shielding work done without measurement usually addresses the wrong path.`,
      answer: `50 Hz: magnetic field from the busbar current (~14 \u00b5T at 1.5 m); skin depths of ~9\u201312 mm make thin shields useless, so fix busbar geometry, add distance, shrink loop areas, and use mu-metal only if needed. 900 MHz: thin metal suffices (\u03b4 \u2248 3 \u00b5m); keep apertures below ~17 mm, and treat cables with 360\u00b0 screen bonds and feed-through filters.`,
    },
  ],
}
