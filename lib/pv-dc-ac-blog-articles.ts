const solutionImageDirectory = '/optimized/display/images/solutions/pv-dc-ac-protection'

function diagramPlaceholder(label: string) {
  return `<figure class="my-6 grid min-h-32 place-items-center rounded-lg border border-dashed border-gray-300 bg-gray-50">
  <span aria-hidden="true" class="h-9 w-12 rounded border border-gray-300 bg-white"></span>
  <figcaption class="sr-only">Diagram placeholder: ${label}</figcaption>
</figure>`
}

export const PV_DC_AC_BLOG_ARTICLES = [
  {
    post: {
      slug: "pv-combiner-vs-lightning-protection-vs-circuit-breaker-box",
      title: "PV Combiner Box vs. Lightning Protection Box vs. PV Circuit Breaker Box: Internal Protection Differences and RFQ Specs",
      description: "Compare internal protection in PV combiner boxes (MCB/QS + SPD + Fuse), lightning protection boxes (MCB + SPD), and PV circuit breaker boxes (MCB), plus how to write a clear RFQ.",
      tags: ["PV Combiner Box", "Comparison"],
      category: "Selection Guide",
      image: `${solutionImageDirectory}/pv-combiner-box.webp`,
      imageAlt: "PV Combiner Box",
      imageFit: "contain",
      publishedAt: "Dec 10, 2026",
      readingMinutes: 6,
    },
    detail: {
      title: "PV Combiner Box vs. Lightning Protection Box vs. PV Circuit Breaker Box: How Internal Protection Differs",
      metaTitle: "PV Combiner Box vs. Lightning Protection Box vs. PV Circuit Breaker Box: Internal Protection Differences and RFQ Specs",
      preserveMetaTitle: true,
      description: "Compare internal protection in PV combiner boxes (MCB/QS + SPD + Fuse), lightning protection boxes (MCB + SPD), and PV circuit breaker boxes (MCB), plus how to write a clear RFQ.",
      author: "UPprocure",
      wordCount: 1283,
      heroImageFit: "contain",
      ogImageDimensions: { width: 187, height: 242 },
      relatedPostSlugs: [
        "dc-ac-combiner-box-single-enclosure-guide",
        "battery-combiner-box-and-solar-isolator-switch-storage-guide",
      ],
      articleHtml: `<div class="prose-custom">
<a href="/solutions/pv-dc-ac-protection" class="mb-6 block rounded-lg border border-gray-200 border-t-[3px] border-t-[#15803D] bg-white p-4 hover:border-[#15803D]">
<span class="block font-semibold text-[#15803D]">PV DC/AC Protection Solutions</span>
<span class="mt-2 flex flex-wrap gap-2">
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">PV Combiner Box</span>
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">Lightning Protection Box</span>
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">PV Circuit Breaker Box</span>
</span>
</a>
<p class="mb-4 text-sm leading-7 text-gray-700">From the outside, a 4-string plastic PV combiner box, a 4-string lightning protection box, and a 4-string PV circuit breaker box can look nearly identical. All three are built inside the same outdoor DIN-rail enclosure families (<code class="[overflow-wrap:anywhere]">LQX-N</code> at IP68, and <code class="[overflow-wrap:anywhere]">LQX-A</code> or <code class="[overflow-wrap:anywhere]">LQX-C</code> at IP65), use similar cable entries, and operate across overlapping 500V to 1000V DC voltages.</p>
<p class="mb-4 text-sm leading-7 text-gray-700">That exterior similarity is one of the most common sources of procurement mismatches in solar sourcing. When an inquiry simply asks for a "4-string 1000V DC box," a supplier cannot tell whether the project needs full string fusing and surge protection, surge protection with a breaker only, or a standalone circuit breaker enclosure.</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Understanding the exact internal protection stack inside each box—and how circuit wiring differs across all three—prevents over-specifying unnecessary components or accidentally omitting required string fuses or SPDs.</p>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">Side-by-Side Comparison of Internal Protection</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">Across standard plastic PV protection enclosures, the difference comes down to which combination of circuit breaker (<code class="[overflow-wrap:anywhere]">MCB</code>), rotary isolator switch (<code class="[overflow-wrap:anywhere]">QS</code>), surge protective device (<code class="[overflow-wrap:anywhere]">SPD</code>), and string fuse (<code class="[overflow-wrap:anywhere]">Fuse</code>) sits on the DIN rail:</p>
<div class="my-5 overflow-x-auto rounded-lg border border-gray-200 focus-visible:outline-2 focus-visible:outline-[#15803D]" tabindex="0" role="region" aria-label="Enclosure Type / Core Internal Protection / Printed Voltage &amp; Current Range / Catalog Circuit Layout">
<table class="w-full min-w-max border-collapse text-left text-sm leading-6 text-gray-700 [&_td]:border-t [&_th]:bg-gray-50 [&_th]:text-gray-900 [&_:is(th,td)]:max-w-64 [&_:is(th,td)]:border-gray-200 [&_:is(th,td)]:p-3 [&_:is(th,td)]:align-top">
<thead><tr>
<th scope="col">Enclosure Type</th>
<th scope="col">Core Internal Protection</th>
<th scope="col">Printed Voltage &amp; Current Range</th>
<th scope="col">Catalog Circuit Layout</th>
</tr></thead>
<tbody>
<tr>
<td><strong class="font-semibold text-gray-900">PV Combiner Box</strong></td>
<td><strong class="font-semibold text-gray-900">MCB + SPD + Fuse</strong> or <strong class="font-semibold text-gray-900">QS + SPD + Fuse</strong></td>
<td>Plastic: DC 500V / 600V / 1000V (1–32A in; 16–125A or 32A out)<br>Metal LQT: DC 500V / 600V / 1000V / 1500V (up to 800A out)</td>
<td>Combining (e.g., 2-in/1-out to 6-in/1-out; up to 24-in/1-out in metal LQT) and multi-output layouts</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Lightning Protection Box</strong></td>
<td><strong class="font-semibold text-gray-900">MCB + SPD</strong> <em>(selected 1000V models also offer QS + SPD)</em></td>
<td>DC 500V / 600V / 1000V (16–125A, 16–63A, or 32A on QS models)</td>
<td>Pass-through only: 1-in/1-out to 7-in/7-out</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">PV Circuit Breaker Box</strong></td>
<td><strong class="font-semibold text-gray-900">MCB</strong></td>
<td>DC 500V / 600V / 1000V / 1200V (16–125A or 16–63A)</td>
<td>Pass-through only: 1-in/1-out to 15-in/15-out</td>
</tr>
</tbody>
</table>
</div>
<blockquote class="my-5 border-l-2 border-[#15803D] bg-green-50 px-4 py-3 text-sm leading-7 text-gray-700"><strong class="font-semibold text-gray-900">Note on anti-reverse diodes:</strong> In this product line, diode protection (<code class="[overflow-wrap:anywhere]">Diode</code>) is specified only on the <strong class="font-semibold text-gray-900">metal <code class="[overflow-wrap:anywhere]">LQT</code> PV combiner box tier</strong> (and as standalone 1000V inline diode connectors), not across standard plastic PV combiner boxes. Do not assume diode protection is included unless you explicitly request the metal <code class="[overflow-wrap:anywhere]">LQT</code> tier or specify diodes in a custom build.</blockquote>
${diagramPlaceholder("Internal protection in the PV Combiner Box, Lightning Protection Box, and PV Circuit Breaker Box")}
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">1. PV Combiner Box: Full String Protection (<code class="[overflow-wrap:anywhere]">MCB + SPD + Fuse</code> or <code class="[overflow-wrap:anywhere]">QS + SPD + Fuse</code>)</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">A PV combiner box is the most complete protection assembly of the three. Inside a plastic combiner box (<code class="[overflow-wrap:anywhere]">LQX-N</code>, <code class="[overflow-wrap:anywhere]">LQX-A</code>, or <code class="[overflow-wrap:anywhere]">LQX-C</code>), each incoming PV string passes through a DC fuse holder and fuse link (1–32A input per string in standard tables) before reaching surge protection (<code class="[overflow-wrap:anywhere]">SPD</code>) and a DC disconnect/overcurrent device—either a DC miniature circuit breaker (<code class="[overflow-wrap:anywhere]">MCB</code>) or a rotary isolator switch (<code class="[overflow-wrap:anywhere]">QS</code>).</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Two structural details separate a PV combiner box from the other two families:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li><strong class="font-semibold text-gray-900">Dedicated string fusing:</strong> When multiple PV strings are wired in parallel onto a single output (for example, 3-in/1-out, 4-in/1-out, or 6-in/1-out in plastic boxes, or up to 24-in/1-out in metal <code class="[overflow-wrap:anywhere]">LQT</code> boxes), healthy strings can back-feed fault current into a faulted string. Individual string fuses isolate that faulted string.</li>
<li><strong class="font-semibold text-gray-900">Choice of combining or multi-output topology:</strong> Standard plastic models support both combining configurations (<code class="[overflow-wrap:anywhere]">2-in/1-out</code> through <code class="[overflow-wrap:anywhere]">6-in/1-out</code>, <code class="[overflow-wrap:anywhere]">4-in/2-out</code>, <code class="[overflow-wrap:anywhere]">6-in/2-out</code>) and independent pass-through layouts (<code class="[overflow-wrap:anywhere]">1-in/1-out</code> through <code class="[overflow-wrap:anywhere]">6-in/6-out</code>). Where projects step up to 1500V DC, high combined output currents (up to 800A), or 8–24 strings, the metal <code class="[overflow-wrap:anywhere]">LQT</code> PV combiner box tier adds molded-case circuit breakers (<code class="[overflow-wrap:anywhere]">MCCB</code>) and optional diode protection.</li>
</ol>
<p class="mb-4 text-sm leading-7 text-gray-700"><strong class="font-semibold text-gray-900">When to choose it:</strong> Parallel string combining into an inverter MPPT input, installations requiring string-level fuse isolation alongside surge arresters and a local disconnect, or commercial arrays stepping up to metal <code class="[overflow-wrap:anywhere]">LQT</code> 1500V DC / high-current combining.</p>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">2. Lightning Protection Box: Surge + Disconnect Without String Fuses (<code class="[overflow-wrap:anywhere]">MCB + SPD</code>)</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">A lightning protection box removes the string fuse holders and keeps two protection layers: a switching/overcurrent device (<code class="[overflow-wrap:anywhere]">MCB</code>, or rotary <code class="[overflow-wrap:anywhere]">QS</code> on 1000V 32A versions) paired with a DC surge protective device (<code class="[overflow-wrap:anywhere]">SPD</code>).</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Look closely at the circuit configurations in the catalog for this family: <strong class="font-semibold text-gray-900">every standard lightning protection box is wired N-in/N-out</strong>—from <code class="[overflow-wrap:anywhere]">1-in/1-out</code> up to <code class="[overflow-wrap:anywhere]">7-in/7-out</code> in <code class="[overflow-wrap:anywhere]">LQX-N</code> (500V/600V DC), up to <code class="[overflow-wrap:anywhere]">6-in/6-out</code> in <code class="[overflow-wrap:anywhere]">LQX-A</code> and <code class="[overflow-wrap:anywhere]">LQX-C</code> (500V/600V DC) and <code class="[overflow-wrap:anywhere]">LQX-N</code> (1000V DC), and up to <code class="[overflow-wrap:anywhere]">4-in/4-out</code> in <code class="[overflow-wrap:anywhere]">LQX-A</code> and <code class="[overflow-wrap:anywhere]">LQX-C</code> (1000V DC).</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Because strings remain separate rather than paralleled inside the box, each circuit feeds its own MPPT input on the inverter. Removing fuse holders also leaves a more compact DIN-rail footprint and fewer termination points when string fusing is unnecessary (for example, single-string-per-MPPT designs) or already handled upstream.</p>
<p class="mb-4 text-sm leading-7 text-gray-700"><strong class="font-semibold text-gray-900">When to choose it:</strong> Multi-MPPT string inverters where each string runs straight through (N-in/N-out) and the site needs external DC surge protection plus a local breaker or isolator disconnect, without paying for or maintaining redundant string fuse links.</p>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">3. PV Circuit Breaker Box: Overcurrent and Isolation Only (<code class="[overflow-wrap:anywhere]">MCB</code>)</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">A PV circuit breaker box contains only DC miniature circuit breakers (<code class="[overflow-wrap:anywhere]">MCB</code>) inside the waterproof enclosure—no surge protective device (<code class="[overflow-wrap:anywhere]">SPD</code>) and no string fuses.</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Because only MCBs occupy the DIN rail, this family packs higher circuit density into standard plastic enclosures and extends to higher rated voltages in the plastic line:</p>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">500V and 600V DC:</strong> up to <code class="[overflow-wrap:anywhere]">15-in/15-out</code> in <code class="[overflow-wrap:anywhere]">LQX-N</code> (IP68) and up to <code class="[overflow-wrap:anywhere]">12-in/12-out</code> in <code class="[overflow-wrap:anywhere]">LQX-A</code> and <code class="[overflow-wrap:anywhere]">LQX-C</code> (IP65).</li>
<li><strong class="font-semibold text-gray-900">1000V and 1200V DC:</strong> up to <code class="[overflow-wrap:anywhere]">6-in/6-out</code> across <code class="[overflow-wrap:anywhere]">LQX-N</code>, <code class="[overflow-wrap:anywhere]">LQX-A</code>, and <code class="[overflow-wrap:anywhere]">LQX-C</code> (<code class="[overflow-wrap:anywhere]">16–125A</code> at 1000V DC; <code class="[overflow-wrap:anywhere]">16–63A</code> at 1200V DC).</li>
</ul>
<p class="mb-4 text-sm leading-7 text-gray-700">Like the lightning protection box, every catalog configuration is N-in/N-out pass-through. It provides short-circuit protection, overload protection, and manual circuit isolation only.</p>
<p class="mb-4 text-sm leading-7 text-gray-700"><strong class="font-semibold text-gray-900">When to choose it:</strong> Installations where DC surge protection is already integrated inside the inverter or positioned in a separate surge cabinet, and the installer needs a weatherproof multi-circuit DC breaker bank for isolation and overcurrent protection at 500V–1200V DC.</p>
${diagramPlaceholder("N-in/1-out string combining and N-in/N-out pass-through circuits")}
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">How to Write Your Inquiry Clearly</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">To get an accurate quote on the first reply—without back-and-forth emails clarifying missing fuses or SPDs—include these five items in your RFQ:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li><strong class="font-semibold text-gray-900">Exact internal protection stack:</strong> State explicitly whether you want <code class="[overflow-wrap:anywhere]">MCB + SPD + Fuse</code>, <code class="[overflow-wrap:anywhere]">QS + SPD + Fuse</code>, <code class="[overflow-wrap:anywhere]">MCB + SPD</code>, or <code class="[overflow-wrap:anywhere]">MCB</code> only. If you need metal <code class="[overflow-wrap:anywhere]">LQT</code> combiner boxes with <code class="[overflow-wrap:anywhere]">MCCB</code> or <code class="[overflow-wrap:anywhere]">Diode</code>, write that explicitly.</li>
<li><strong class="font-semibold text-gray-900">Input-to-output circuit ratio:</strong> Specify both numbers (for example, <code class="[overflow-wrap:anywhere]">4-in / 1-out</code> combining vs. <code class="[overflow-wrap:anywhere]">4-in / 4-out</code> pass-through). Never write "4-string box" alone.</li>
<li><strong class="font-semibold text-gray-900">Rated DC voltage:</strong> State the required voltage tier (<code class="[overflow-wrap:anywhere]">500V</code>, <code class="[overflow-wrap:anywhere]">600V</code>, <code class="[overflow-wrap:anywhere]">1000V</code>, <code class="[overflow-wrap:anywhere]">1200V</code>, or <code class="[overflow-wrap:anywhere]">1500V DC</code>). Remember that <code class="[overflow-wrap:anywhere]">1200V DC</code> plastic boxes appear in the PV Circuit Breaker Box family, while <code class="[overflow-wrap:anywhere]">1500V DC</code> combiner boxes step into the metal <code class="[overflow-wrap:anywhere]">LQT</code> tier.</li>
<li><strong class="font-semibold text-gray-900">Input and output current ratings:</strong> Give per-string current (e.g., <code class="[overflow-wrap:anywhere]">1–32A</code>, or <code class="[overflow-wrap:anywhere]">1–35A</code> at 1500V DC) and required output breaker/isolator rating (<code class="[overflow-wrap:anywhere]">32A</code>, <code class="[overflow-wrap:anywhere]">16–63A</code>, <code class="[overflow-wrap:anywhere]">16–125A</code>, or <code class="[overflow-wrap:anywhere]">63–800A</code> on metal <code class="[overflow-wrap:anywhere]">LQT</code>).</li>
<li><strong class="font-semibold text-gray-900">Enclosure tier preference:</strong> Indicate whether the project requires <code class="[overflow-wrap:anywhere]">LQX-N</code> (IP68), <code class="[overflow-wrap:anywhere]">LQX-A</code> (IP65), <code class="[overflow-wrap:anywhere]">LQX-C</code> (IP65), or metal <code class="[overflow-wrap:anywhere]">LQT</code> (IP65). Keep in mind the catalog's relative service-life ranking across plastic tiers: <code class="[overflow-wrap:anywhere]">LQX-N &gt; LQX-A &gt; LQX-C</code>.</li>
</ol>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">Example: Ambiguous vs. Clear RFQ Phrasing</h3>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">Ambiguous:</strong> <em>"Please quote 20 pcs 4-string 1000V DC solar box."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Combiner Box):</strong> <em>"Please quote 20 pcs PV Combiner Box, 4-in/1-out, 1000V DC, 15A string fuse per input, 63A output MCB + SPD + Fuse, LQX-N (IP68) plastic enclosure."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Lightning Protection Box):</strong> <em>"Please quote 20 pcs Lightning Protection Box, 4-in/4-out pass-through, 1000V DC, 32A MCB + SPD (no fuses), LQX-A (IP65) plastic enclosure."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Circuit Breaker Box):</strong> <em>"Please quote 20 pcs PV Circuit Breaker Box, 4-in/4-out pass-through, 1200V DC, 32A MCB only (no SPD, no fuses), LQX-N (IP68) plastic enclosure."</em></li>
</ul>
</div>`,
      closingHtml: `<h2 class="mb-3 text-xl font-bold text-gray-900">Need Help Matching Internal Protection to Your Project?</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">UPprocure supplies standard and project-configured PV combiner boxes, lightning protection boxes, and PV circuit breaker boxes with CE, RoHS, and ISO 9001 quality documentation. Send your circuit ratio, DC voltage, current rating, and internal protection list to receive a tailored quotation.</p>
<ul class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-700">
<li><a class="btn-primary" href="https://www.upprocure.com/contact#rfq">Request a quote</a></li>
<li><strong class="font-semibold text-gray-900">Email:</strong> <a class="text-[#15803D] underline hover:text-[#166534]" href="mailto:sales@upprocure.com">sales@upprocure.com</a></li>
<li><strong class="font-semibold text-gray-900">WhatsApp:</strong> <a class="text-[#15803D] underline hover:text-[#166534]" href="https://wa.me/8613552727303">+86-13552727303</a></li>
</ul>`,
    },
  },
  {
    post: {
      slug: "dc-ac-combiner-box-single-enclosure-guide",
      title: "DC/AC Combiner Box Guide: Putting DC and AC Protection in One Enclosure",
      description: "Learn what a DC/AC combiner box integrates, how standard 500V/1000V DC and 110/220V AC models are configured, code and layout checks, and how to specify one in an RFQ.",
      tags: ["PV Combiner Box", "DC vs AC"],
      category: "Technical Knowledge",
      image: `${solutionImageDirectory}/dc-ac-combiner-box.webp`,
      imageAlt: "DC/AC Combiner Box",
      imageFit: "contain",
      publishedAt: "Dec 10, 2026",
      readingMinutes: 8,
    },
    detail: {
      title: "DC/AC Combiner Box: When and How to House DC and AC Protection in One Enclosure",
      metaTitle: "DC/AC Combiner Box Guide: Putting DC and AC Protection in One Enclosure",
      preserveMetaTitle: true,
      description: "Learn what a DC/AC combiner box integrates, how standard 500V/1000V DC and 110/220V AC models are configured, code and layout checks, and how to specify one in an RFQ.",
      author: "UPprocure",
      wordCount: 1707,
      heroImageFit: "contain",
      ogImageDimensions: { width: 187, height: 242 },
      relatedPostSlugs: [
        "pv-combiner-vs-lightning-protection-vs-circuit-breaker-box",
        "battery-combiner-box-and-solar-isolator-switch-storage-guide",
      ],
      articleHtml: `<div class="prose-custom">
<a href="/solutions/pv-dc-ac-protection" class="mb-6 block rounded-lg border border-gray-200 border-t-[3px] border-t-[#15803D] bg-white p-4 hover:border-[#15803D]">
<span class="block font-semibold text-[#15803D]">PV DC/AC Protection Solutions</span>
<span class="mt-2 flex flex-wrap gap-2">
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">DC/AC Combiner Box</span>
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">PV Combiner Box</span>
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">AC Components</span>
</span>
</a>
<p class="mb-4 text-sm leading-7 text-gray-700">In small-to-midsize residential and light commercial solar installations, wall space next to a string or hybrid inverter fills up quickly. Mounting a separate DC combiner box on one side of the inverter and an AC distribution breaker box on the other adds extra wall penetrations, conduit runs, mounting brackets, and on-site wiring time.</p>
<p class="mb-4 text-sm leading-7 text-gray-700">A <strong class="font-semibold text-gray-900">DC/AC combiner box</strong> addresses that footprint problem directly by consolidating DC PV string protection and AC output circuit protection inside a single outdoor plastic enclosure (<code class="[overflow-wrap:anywhere]">LQX</code> series). Before specifying one for a project, however, buyers and installers need to understand what is built into standard catalog units, where custom builds begin, and which site-level safety and code checks still apply when DC and AC circuits share one housing.</p>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">What Goes Inside a Single DC/AC Combiner Box</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">Rather than mixing DC and AC circuits electrically, a DC/AC combiner box organizes two distinct DIN-rail protection zones within one enclosure with dedicated bottom cable entries for each side:</p>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">DC PV protection side:</strong> Handles incoming solar array strings with DC protection devices—such as DC fuse holders, DC surge protection (<code class="[overflow-wrap:anywhere]">SPD</code>), and either a DC circuit breaker (<code class="[overflow-wrap:anywhere]">MCB</code>) or rotary isolator switch (<code class="[overflow-wrap:anywhere]">QS</code>) depending on the model.</li>
<li><strong class="font-semibold text-gray-900">AC circuit protection side:</strong> Handles inverter AC output / load or grid circuits using modular AC protection components (such as AC MCBs and related AC switching or protection devices rated for the target AC voltage and current).</li>
</ul>
<p class="mb-4 text-sm leading-7 text-gray-700">Because both sections arrive pre-assembled and wired on internal DIN rails (single-row in compact models or two-row in deeper/taller enclosures), installers mount one cabinet instead of two and land the DC and AC field cables at their respective terminals.</p>
${diagramPlaceholder("DC PV and AC protection zones inside a DC/AC combiner box")}
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">Broad Family Range vs. Standard Catalog Models</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">When sourcing DC/AC combiner boxes, it is important to distinguish between the <strong class="font-semibold text-gray-900">broad customizable family envelope</strong> and the <strong class="font-semibold text-gray-900">off-the-shelf standard models</strong> listed in the selection table:</p>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">Broad family capability:</strong> DC <code class="[overflow-wrap:anywhere]">500–1500V</code>, AC <code class="[overflow-wrap:anywhere]">110–400V</code>, rated current <code class="[overflow-wrap:anywhere]">16–125A</code>, in <code class="[overflow-wrap:anywhere]">LQX</code> plastic enclosures (IP65/IP68 outdoor waterproof, UV-resistant, flame-retardant family).</li>
<li><strong class="font-semibold text-gray-900">Standard listed catalog configurations:</strong> Built around residential and single-phase / split-phase small-commercial layouts:</li>
</ul>
<div class="my-5 overflow-x-auto rounded-lg border border-gray-200 focus-visible:outline-2 focus-visible:outline-[#15803D]" tabindex="0" role="region" aria-label="Standard Configuration Type / DC Rated Voltage / AC Rated Voltage / Rated Current / Circuit Layout / Reference Enclosure Size">
<table class="w-full min-w-max border-collapse text-left text-sm leading-6 text-gray-700 [&_td]:border-t [&_th]:bg-gray-50 [&_th]:text-gray-900 [&_:is(th,td)]:max-w-64 [&_:is(th,td)]:border-gray-200 [&_:is(th,td)]:p-3 [&_:is(th,td)]:align-top">
<thead><tr>
<th scope="col">Standard Configuration Type</th>
<th scope="col">DC Rated Voltage</th>
<th scope="col">AC Rated Voltage</th>
<th scope="col">Rated Current</th>
<th scope="col">Circuit Layout</th>
<th scope="col">Reference Enclosure Size</th>
</tr></thead>
<tbody>
<tr>
<td><strong class="font-semibold text-gray-900">Compact DC 1-in/1-out + AC (LQX-N style)</strong></td>
<td>500V DC</td>
<td>110/220V AC</td>
<td>DC/AC 16–125A</td>
<td>DC 1-1, AC 2-2</td>
<td>225 × 331 × 120 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Compact DC 2-in/1-out + AC (LQX-N style)</strong></td>
<td>500V DC</td>
<td>110/220V AC</td>
<td>DC/AC 16–125A</td>
<td>DC 2-1, AC 2-2</td>
<td>225 × 331 × 120 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Compact DC 2-in/2-out + AC (LQX-N style)</strong></td>
<td>500V DC</td>
<td>110/220V AC</td>
<td>DC/AC 16–125A</td>
<td>DC 2-2, AC 2-2</td>
<td>225 × 331 × 120 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">1000V DC Isolator + AC (LQX-N style)</strong></td>
<td>1000V DC</td>
<td>110/220V AC</td>
<td>DC 32A; AC 16–125A</td>
<td>DC 2-2, AC 2-2</td>
<td>225 × 331 × 120 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Two-Row DC 2-in/2-out + AC (LQX-N style)</strong></td>
<td>500V DC</td>
<td>110/220V AC</td>
<td>DC/AC 16–125A</td>
<td>DC 2-2, AC 2-2</td>
<td>425 × 331 × 120 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Compact Window-Door DC + AC (LQX-A style)</strong></td>
<td>500V DC</td>
<td>110/220V AC</td>
<td>DC/AC 16–125A</td>
<td>DC 1-1 or DC 2-2, AC 2-2</td>
<td>258 × 298 × 125 mm / 285 × 410 × 130 mm</td>
</tr>
</tbody>
</table>
</div>
<p class="mb-4 text-sm leading-7 text-gray-700">Notice two practical takeaways from the table:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li>If your project runs <strong class="font-semibold text-gray-900">500V or 1000V DC</strong> with <strong class="font-semibold text-gray-900">1–2 PV strings</strong> and <strong class="font-semibold text-gray-900">110/220V AC</strong>, standard catalog models match directly.</li>
<li>If your project requires <strong class="font-semibold text-gray-900">1500V DC</strong>, <strong class="font-semibold text-gray-900">three-phase 400V AC</strong>, more than <strong class="font-semibold text-gray-900">2 DC strings</strong>, or additional AC devices from the AC Components catalog—such as <strong class="font-semibold text-gray-900">RCCB</strong> (16–125A), <strong class="font-semibold text-gray-900">RCBO</strong> (16–125A), <strong class="font-semibold text-gray-900">OUPA</strong> adjustable overvoltage/undervoltage protectors (AC 80–300V 2P or AC 80–400V 4P), or <strong class="font-semibold text-gray-900">ATS / MTS</strong> transfer switches (AC 110/220/400V)—that build falls under <strong class="font-semibold text-gray-900">custom configuration</strong> rather than a standard table row.</li>
</ol>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">When One Enclosure Makes Sense—and When to Keep DC and AC Separate</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">Consolidating DC and AC protection works well in specific installations, but it is not the right fit for every site. Evaluate four practical factors before deciding:</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">1. Inverter Footprint and Installation Speed</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">For 1-to-2-string residential rooftops, backup hybrid systems, or compact commercial walls, a single pre-wired DC/AC combiner box cuts enclosure mounting in half and keeps DC array feeders and AC inverter connections grouped neatly next to the inverter.</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">2. Local Electrical Code and Segregation Rules</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">Electrical inspection standards vary by region. Some jurisdictions allow DC and AC protection devices inside a single enclosure with clear labeling and wiring separation, while others require a dedicated physical barrier or separate enclosures for DC PV and AC grid circuits. Because the standard catalog table does not specify an internal rigid partition barrier between the DC and AC sides, <strong class="font-semibold text-gray-900">verify local inspection rules first</strong>—and if a barrier or separate enclosures are required, specify that upfront.</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">3. Maintenance Safety During Service</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">Opening the front door of a DC/AC combiner box exposes both the DC array circuits (which remain energized whenever the panels are illuminated) and the AC utility/inverter circuits in the same workspace. Clear internal circuit identification, distinct DC vs. AC conductor routing, and visible isolation switching (<code class="[overflow-wrap:anywhere]">MCB</code> or rotary <code class="[overflow-wrap:anywhere]">QS</code>) are essential for safe field service.</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">4. Future Expansion and AC Complexity</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">If the AC side needs a full distribution board—for example, multiple load branch circuits, an automatic transfer switch (<code class="[overflow-wrap:anywhere]">ATS</code>) for grid/PV/generator changeover, an adjustable overvoltage/undervoltage protector (<code class="[overflow-wrap:anywhere]">OUPA</code>), residual current devices (<code class="[overflow-wrap:anywhere]">RCCB</code> or <code class="[overflow-wrap:anywhere]">RCBO</code>), or three-phase 400V AC distribution above compact breaker counts—squeezing everything into a small residential DC/AC box quickly runs out of DIN-rail space and wiring room. In those installations, splitting the DC side (using a dedicated <strong class="font-semibold text-gray-900">PV Combiner Box</strong>, <strong class="font-semibold text-gray-900">Lightning Protection Box</strong>, or <strong class="font-semibold text-gray-900">PV Circuit Breaker Box</strong>) from a separate AC distribution enclosure (configured with a <strong class="font-semibold text-gray-900">Waterproof Junction Box</strong> and modular <strong class="font-semibold text-gray-900">AC Components</strong>) keeps wiring layout, circuit labeling, and future additions much cleaner.</p>
${diagramPlaceholder("Combined and separate DC and AC protection enclosures")}
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">Pre-Order Layout and Enclosure Checks</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">Even when a single-enclosure DC/AC combiner box fits your project architecture, confirm four catalog details before placing an order:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li><strong class="font-semibold text-gray-900">Single-row vs. two-row DIN-rail footprint:</strong> In the standard <code class="[overflow-wrap:anywhere]">LQX-N</code> DC/AC selection table, compact 500V DC models (<code class="[overflow-wrap:anywhere]">DC 1-1</code>, <code class="[overflow-wrap:anywhere]">DC 2-1</code>, <code class="[overflow-wrap:anywhere]">DC 2-2</code>) and the 1000V DC isolator model (<code class="[overflow-wrap:anywhere]">DC 2-2</code>) share a <code class="[overflow-wrap:anywhere]">225 × 331 × 120 mm</code> single-row footprint, while the two-row 500V DC <code class="[overflow-wrap:anywhere]">2-in/2-out</code> version steps up to <code class="[overflow-wrap:anywhere]">425 × 331 × 120 mm</code>. The <code class="[overflow-wrap:anywhere]">LQX-A</code> window-door versions measure <code class="[overflow-wrap:anywhere]">258 × 298 × 125 mm</code> and <code class="[overflow-wrap:anywhere]">285 × 410 × 130 mm</code>. If your AC side adds wider devices—such as a 2P/4P <code class="[overflow-wrap:anywhere]">RCCB</code> or <code class="[overflow-wrap:anywhere]">RCBO</code>, an <code class="[overflow-wrap:anywhere]">OUPA</code>, or a transfer switch (<code class="[overflow-wrap:anywhere]">ATS</code>/<code class="[overflow-wrap:anywhere]">MTS</code>)—confirm total DIN-rail module width early so the enclosure provides sufficient internal wiring clearance.</li>
<li><strong class="font-semibold text-gray-900">Exact internal bill of materials on both sides:</strong> On the DC side, standard <code class="[overflow-wrap:anywhere]">500V DC</code> rows use <code class="[overflow-wrap:anywhere]">MCB</code>-based protection while the <code class="[overflow-wrap:anywhere]">1000V DC</code> <code class="[overflow-wrap:anywhere]">2-in/2-out</code> row uses a <code class="[overflow-wrap:anywhere]">32A</code> rotary isolator (<code class="[overflow-wrap:anywhere]">QS</code>). On the AC side, the catalog table lists voltage (<code class="[overflow-wrap:anywhere]">110/220V AC</code>), current (<code class="[overflow-wrap:anywhere]">16–125A</code>), and circuit ratio (<code class="[overflow-wrap:anywhere]">AC 2-2</code>) without itemizing every AC component per row. Always specify the exact AC devices you need from the <strong class="font-semibold text-gray-900">AC Components</strong> lineup—such as AC <code class="[overflow-wrap:anywhere]">MCB</code> (<code class="[overflow-wrap:anywhere]">AC 230/400V</code>, <code class="[overflow-wrap:anywhere]">16–63A</code> or <code class="[overflow-wrap:anywhere]">80–125A</code>), <code class="[overflow-wrap:anywhere]">RCCB</code> or <code class="[overflow-wrap:anywhere]">RCBO</code> (<code class="[overflow-wrap:anywhere]">AC 230/400V</code>, <code class="[overflow-wrap:anywhere]">16–125A</code>), <code class="[overflow-wrap:anywhere]">OUPA</code> (<code class="[overflow-wrap:anywhere]">AC 80–300V</code> 2P at <code class="[overflow-wrap:anywhere]">1–40/63/80A</code> or <code class="[overflow-wrap:anywhere]">AC 80–400V</code> 4P at <code class="[overflow-wrap:anywhere]">1–63/100A</code>), <code class="[overflow-wrap:anywhere]">ATS</code> (<code class="[overflow-wrap:anywhere]">AC 110/220/400V</code>, <code class="[overflow-wrap:anywhere]">63/100/125A</code> millisecond-level; <code class="[overflow-wrap:anywhere]">AC 230/400V</code>, <code class="[overflow-wrap:anywhere]">63/125A</code> mini; or <code class="[overflow-wrap:anywhere]">AC 400V</code>, <code class="[overflow-wrap:anywhere]">100–3200A</code> PC-level), or <code class="[overflow-wrap:anywhere]">MTS</code> (<code class="[overflow-wrap:anywhere]">AC 110/220/400V</code>, <code class="[overflow-wrap:anywhere]">40/63/125A</code>).</li>
<li><strong class="font-semibold text-gray-900">Enclosure tier and outdoor placement:</strong> Standard DC/AC combiner boxes belong to the <code class="[overflow-wrap:anywhere]">LQX</code> plastic outdoor enclosure series (<code class="[overflow-wrap:anywhere]">IP65/IP68</code> family range, UV-resistant, flame-retardant). Confirm whether your site favors the solid hinged door of <code class="[overflow-wrap:anywhere]">LQX-N</code> or the transparent inspection window of <code class="[overflow-wrap:anywhere]">LQX-A</code>, keeping in mind the catalog's relative service-life ranking across plastic enclosure tiers (<code class="[overflow-wrap:anywhere]">LQX-N &gt; LQX-A &gt; LQX-C</code>).</li>
<li><strong class="font-semibold text-gray-900">DC/AC segregation and cable entries:</strong> Because DC PV conductors and AC inverter/grid conductors enter the bottom of the same housing, verify both your entry hardware (PV connectors vs. cable glands on the DC side; cable glands on the AC side) and whether local electrical inspection requires an internal physical barrier between the DC and AC DIN-rail zones.</li>
</ol>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">How to Specify a DC/AC Combiner Box in Your RFQ</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">Because the DC/AC combiner box family covers both standard <code class="[overflow-wrap:anywhere]">500V/1000V DC</code> + <code class="[overflow-wrap:anywhere]">110/220V AC</code> assemblies and custom configurations up to <code class="[overflow-wrap:anywhere]">1500V DC</code> and <code class="[overflow-wrap:anywhere]">400V AC</code>, include these five points in your inquiry to avoid back-and-forth clarifications:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li><strong class="font-semibold text-gray-900">DC voltage, circuit ratio, and protection type:</strong> State the rated DC voltage (<code class="[overflow-wrap:anywhere]">500V</code>, <code class="[overflow-wrap:anywhere]">1000V</code>, or custom up to <code class="[overflow-wrap:anywhere]">1500V DC</code>), exact DC input-to-output ratio (<code class="[overflow-wrap:anywhere]">DC 1-in/1-out</code>, <code class="[overflow-wrap:anywhere]">DC 2-in/1-out</code>, <code class="[overflow-wrap:anywhere]">DC 2-in/2-out</code>, or higher custom string counts), required DC current (<code class="[overflow-wrap:anywhere]">16–125A</code>, or <code class="[overflow-wrap:anywhere]">32A</code> for <code class="[overflow-wrap:anywhere]">1000V DC</code> rotary isolator units), and whether the DC side should use <code class="[overflow-wrap:anywhere]">MCB</code> or rotary <code class="[overflow-wrap:anywhere]">QS</code> alongside DC <code class="[overflow-wrap:anywhere]">SPD</code> and string fuses.</li>
<li><strong class="font-semibold text-gray-900">AC voltage, phase, current, and device list:</strong> State the AC voltage (<code class="[overflow-wrap:anywhere]">110/220V AC</code> or custom three-phase <code class="[overflow-wrap:anywhere]">400V AC</code>), AC circuit count and current rating (<code class="[overflow-wrap:anywhere]">16–125A</code>), and the exact AC protection or switching devices to populate (<code class="[overflow-wrap:anywhere]">MCB</code>, <code class="[overflow-wrap:anywhere]">RCCB</code>, <code class="[overflow-wrap:anywhere]">RCBO</code>, <code class="[overflow-wrap:anywhere]">OUPA</code>, <code class="[overflow-wrap:anywhere]">ATS</code>, or <code class="[overflow-wrap:anywhere]">MTS</code>).</li>
<li><strong class="font-semibold text-gray-900">Enclosure style and target IP rating:</strong> Indicate <code class="[overflow-wrap:anywhere]">LQX-N</code> (single-row or two-row solid door) or <code class="[overflow-wrap:anywhere]">LQX-A</code> (transparent window door), along with your required outdoor protection level within the <code class="[overflow-wrap:anywhere]">LQX</code> family (<code class="[overflow-wrap:anywhere]">IP65</code> or <code class="[overflow-wrap:anywhere]">IP68</code>).</li>
<li><strong class="font-semibold text-gray-900">Segregation and labeling rules:</strong> Note upfront if your local inspection authority requires a rigid internal divider between DC and AC zones or specific external warning and circuit markings.</li>
<li><strong class="font-semibold text-gray-900">Cable entry preference:</strong> Confirm PV connectors vs. cable glands for the DC strings and the required cable gland count for the AC side.</li>
</ol>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">Example: Ambiguous vs. Clear RFQ Phrasing</h3>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">Ambiguous:</strong> <em>"Please quote 30 pcs solar DC/AC combiner box for a residential hybrid inverter."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Standard Catalog Build):</strong> <em>"Please quote 30 pcs DC/AC Combiner Box, DC side 2-in/2-out at 1000V DC with 32A rotary isolator (QS) + DC SPD + string fuses; AC side 2-in/2-out at 110/220V AC with 63A AC MCBs; LQX-N outdoor plastic enclosure, PV connectors on DC entries and cable glands on AC entries."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Custom AC Configuration):</strong> <em>"Please quote 30 pcs custom DC/AC Combiner Box, DC side 2-in/2-out at 500V DC (32A DC MCB + DC SPD + string fuses); AC side 220V AC 63A with AC MCB + 2P RCBO + 2P OUPA (AC 80–300V); two-row LQX-N enclosure with internal DC/AC partition barrier."</em></li>
</ul>
</div>`,
      closingHtml: `<h2 class="mb-3 text-xl font-bold text-gray-900">Need Help Configuring a DC/AC Combiner Box for Your Project?</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">UPprocure supplies standard catalog and project-configured DC/AC combiner boxes, dedicated PV protection enclosures, and modular AC and DC components backed by CE, RoHS, and ISO 9001 quality documentation. Send your DC and AC voltages, circuit ratios, current ratings, and required internal devices to receive a tailored quotation.</p>
<ul class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-700">
<li><a class="btn-primary" href="https://www.upprocure.com/contact#rfq">Request a quote</a></li>
<li><strong class="font-semibold text-gray-900">Email:</strong> <a class="text-[#15803D] underline hover:text-[#166534]" href="mailto:sales@upprocure.com">sales@upprocure.com</a></li>
<li><strong class="font-semibold text-gray-900">WhatsApp:</strong> <a class="text-[#15803D] underline hover:text-[#166534]" href="https://wa.me/8613552727303">+86-13552727303</a></li>
</ul>`,
    },
  },
  {
    post: {
      slug: "battery-combiner-box-and-solar-isolator-switch-storage-guide",
      title: "Battery Combiner Boxes and Solar Isolator Switches: DC Protection and Isolation on the Storage Side",
      description: "Compare copper-busbar battery parallel boxes, metal LQT MCB/MCCB battery combiner boxes (250V–1500V DC, 63–800A), and 1200V/1500V DC 32A/23A solar isolator switches for hybrid and storage RFQs.",
      tags: ["PV Combiner Box", "System Design"],
      category: "Application",
      image: `${solutionImageDirectory}/battery-combiner-box.webp`,
      imageAlt: "Battery Combiner Box",
      imageFit: "contain",
      publishedAt: "Dec 10, 2026",
      readingMinutes: 9,
    },
    detail: {
      title: "Battery Combiner Box and Solar Isolator Switch: Sizing DC Protection and Isolation for Storage Systems",
      metaTitle: "Battery Combiner Boxes and Solar Isolator Switches: DC Protection and Isolation on the Storage Side",
      preserveMetaTitle: true,
      description: "Compare copper-busbar battery parallel boxes, metal LQT MCB/MCCB battery combiner boxes (250V–1500V DC, 63–800A), and 1200V/1500V DC 32A/23A solar isolator switches for hybrid and storage RFQs.",
      author: "UPprocure",
      wordCount: 1937,
      heroImageFit: "contain",
      ogImageDimensions: { width: 191, height: 242 },
      relatedPostSlugs: [
        "pv-combiner-vs-lightning-protection-vs-circuit-breaker-box",
        "dc-ac-combiner-box-single-enclosure-guide",
      ],
      articleHtml: `<div class="prose-custom">
<a href="/solutions/pv-dc-ac-protection" class="mb-6 block rounded-lg border border-gray-200 border-t-[3px] border-t-[#15803D] bg-white p-4 hover:border-[#15803D]">
<span class="block font-semibold text-[#15803D]">PV DC/AC Protection Solutions</span>
<span class="mt-2 flex flex-wrap gap-2">
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">Battery Combiner Box</span>
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">Solar Isolator Switch</span>
<span class="rounded bg-green-50 px-2 py-1 text-xs font-medium text-gray-700">DC Components</span>
</span>
</a>
<p class="mb-4 text-sm leading-7 text-gray-700">Once battery packs are added to a residential hybrid inverter or a commercial energy storage installation, DC electrical protection spans two very different operating zones. On the battery trunk, multiple packs parallel onto high-current conductors that require short-circuit and overload tripping across <code class="[overflow-wrap:anywhere]">63A</code> to <code class="[overflow-wrap:anywhere]">800A</code> (or a <code class="[overflow-wrap:anywhere]">600A</code> busbar assembly). On the PV input and high-voltage low-current DC switching paths, non-polarized rotary disconnect switches handle manual isolation up to <code class="[overflow-wrap:anywhere]">1200V</code> or <code class="[overflow-wrap:anywhere]">1500V DC</code> at <code class="[overflow-wrap:anywhere]">32A/23A</code>.</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Mixing up those two roles is one of the most frequent specification errors in hybrid and storage sourcing. Buyers sometimes order a copper-busbar parallel box without realizing it contains no circuit breakers, or attempt to use a <code class="[overflow-wrap:anywhere]">32A</code> rotary <strong class="font-semibold text-gray-900">Solar Isolator Switch</strong> on a high-current battery feeder where a DC molded-case circuit breaker (<code class="[overflow-wrap:anywhere]">MCCB</code>) is required. Understanding how the <strong class="font-semibold text-gray-900">Battery Combiner Box</strong> lineup and the <strong class="font-semibold text-gray-900">Solar Isolator Switch</strong> family are engineered—and where each belongs in a storage system—keeps both safety and procurement aligned from the first inquiry.</p>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">Two Battery Combiner Box Architectures: Copper-Busbar Parallel vs. Metal MCB/MCCB</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">The <strong class="font-semibold text-gray-900">Battery Combiner Box</strong> family is organized around two distinct physical and electrical architectures. Choosing between them depends on whether overcurrent protection sits inside the combiner cabinet or in separate per-pack disconnect boxes upstream.</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">1. Plastic Copper-Busbar Parallel Box (<code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code>, IP68)</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">Built in an <code class="[overflow-wrap:anywhere]">LQX-N</code> IP68 plastic enclosure (<code class="[overflow-wrap:anywhere]">480 × 340 × 135 mm</code>), the <code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code> is a <code class="[overflow-wrap:anywhere]">4-in/4-out</code>, <code class="[overflow-wrap:anywhere]">600A</code> parallel busbar box. Inside the housing are two heavy copper busbars—one positive (<code class="[overflow-wrap:anywhere]">Inverter+</code> with <code class="[overflow-wrap:anywhere]">BAT1+</code> through <code class="[overflow-wrap:anywhere]">BAT4+</code> terminals) and one negative (<code class="[overflow-wrap:anywhere]">Inverter-</code> with <code class="[overflow-wrap:anywhere]">BAT1-</code> through <code class="[overflow-wrap:anywhere]">BAT4-</code> terminals)—and <strong class="font-semibold text-gray-900">no internal circuit breakers, fuses, or surge devices</strong>.</p>
<p class="mb-4 text-sm leading-7 text-gray-700">Two catalog details matter before specifying this model:</p>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">Pair with external per-pack disconnect/breaker boxes:</strong> In the catalog wiring architecture, each of the four battery packs runs through its own dedicated <code class="[overflow-wrap:anywhere]">1-in/1-out</code> metal battery disconnect box (housing a DC MCCB) before landing on the <code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code> copper busbars and feeding the inverter. The plastic parallel box consolidates the parallel bus connections; the upstream disconnect boxes provide per-pack overcurrent protection and isolation.</li>
<li><strong class="font-semibold text-gray-900">Verify system voltage upfront:</strong> The catalog selection row for <code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code> does not print a rated voltage value. Confirm your nominal and maximum battery bank voltage during RFQ review to verify insulation and clearance suitability for your project.</li>
</ul>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">2. Metal <code class="[overflow-wrap:anywhere]">LQT</code> Battery Combiner and Disconnect Boxes (IP65, <code class="[overflow-wrap:anywhere]">MCB</code> or <code class="[overflow-wrap:anywhere]">MCCB</code>)</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">When you want overcurrent protection, short-circuit protection, and circuit isolation integrated directly inside a single cabinet, the <code class="[overflow-wrap:anywhere]">LQT</code> IP65 metal series combines internal busbars with DC miniature circuit breakers (<code class="[overflow-wrap:anywhere]">MCB</code>) or DC molded-case circuit breakers (<code class="[overflow-wrap:anywhere]">MCCB</code>) across four printed voltage tiers from <code class="[overflow-wrap:anywhere]">250V DC</code> up to <code class="[overflow-wrap:anywhere]">1500V DC</code>:</p>
<div class="my-5 overflow-x-auto rounded-lg border border-gray-200 focus-visible:outline-2 focus-visible:outline-[#15803D]" tabindex="0" role="region" aria-label="Battery Enclosure Tier / Internal Protection / Enclosure &amp; IP / Printed Rated Voltage / Printed Rated Current / Catalog Circuit Ratios / Reference Size Range">
<table class="w-full min-w-max border-collapse text-left text-sm leading-6 text-gray-700 [&_td]:border-t [&_th]:bg-gray-50 [&_th]:text-gray-900 [&_:is(th,td)]:max-w-64 [&_:is(th,td)]:border-gray-200 [&_:is(th,td)]:p-3 [&_:is(th,td)]:align-top">
<thead><tr>
<th scope="col">Battery Enclosure Tier</th>
<th scope="col">Internal Protection</th>
<th scope="col">Enclosure &amp; IP</th>
<th scope="col">Printed Rated Voltage</th>
<th scope="col">Printed Rated Current</th>
<th scope="col">Catalog Circuit Ratios</th>
<th scope="col">Reference Size Range</th>
</tr></thead>
<tbody>
<tr>
<td><strong class="font-semibold text-gray-900">Parallel Busbar Box (<code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code>)</strong></td>
<td>Copper busbar only <em>(use with external per-pack breakers)</em></td>
<td><code class="[overflow-wrap:anywhere]">LQX-N</code> plastic, IP68</td>
<td>Not printed in table — confirm per project</td>
<td>600A</td>
<td>4-in/4-out</td>
<td>480 × 340 × 135 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Metal Battery Combiner (250V DC)</strong></td>
<td>DC MCB</td>
<td><code class="[overflow-wrap:anywhere]">LQT</code> metal, IP65</td>
<td>250V DC</td>
<td>63–125A</td>
<td>4-in/4-out to 9-in/9-out</td>
<td>400 × 450 × 190 mm to 650 × 450 × 190 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Metal Battery Combiner (500V DC)</strong></td>
<td>DC MCCB (1P or 2P series)</td>
<td><code class="[overflow-wrap:anywhere]">LQT</code> metal, IP65</td>
<td>500V DC</td>
<td>63–250A</td>
<td>3-in/3-out to 9-in/9-out; 1-in/2-out to 1-in/8-out</td>
<td>300 × 400 × 160 mm to 1050 × 650 × 210 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Metal Battery Combiner (1000V DC)</strong></td>
<td>DC MCCB</td>
<td><code class="[overflow-wrap:anywhere]">LQT</code> metal, IP65</td>
<td>1000V DC</td>
<td>63–320A</td>
<td>3-in/3-out to 9-in/9-out; 1-in/2-out to 1-in/8-out</td>
<td>600 × 500 × 220 mm to 600 × 800 × 220 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Metal Battery Combiner (1500V DC)</strong></td>
<td>DC MCCB</td>
<td><code class="[overflow-wrap:anywhere]">LQT</code> metal, IP65</td>
<td>1500V DC</td>
<td>400–800A</td>
<td>3-in/3-out to 5-in/5-out</td>
<td>480 × 350 × 210 mm to 650 × 550 × 270 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Single-Pack Metal Disconnect Box</strong></td>
<td>DC MCCB</td>
<td><code class="[overflow-wrap:anywhere]">LQT</code> metal, IP65</td>
<td>500V DC / 1000V DC</td>
<td>125–250A (500V); 125–320A (1000V)</td>
<td>1-in/1-out</td>
<td>360 × 140 × 160 mm</td>
</tr>
</tbody>
</table>
</div>
<p class="mb-4 text-sm leading-7 text-gray-700">Three practical catalog notes apply to the metal <code class="[overflow-wrap:anywhere]">LQT</code> battery series:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li><strong class="font-semibold text-gray-900">Custom high-channel builds:</strong> While standard tables list up to <code class="[overflow-wrap:anywhere]">9-in/9-out</code> and <code class="[overflow-wrap:anywhere]">1-in/8-out</code>, metal <code class="[overflow-wrap:anywhere]">LQT</code> battery combiner boxes can be customized up to <code class="[overflow-wrap:anywhere]">24-in/24-out</code> to match project schematics. Listed dimensions in the <code class="[overflow-wrap:anywhere]">LQT</code> battery table are for reference only.</li>
<li><strong class="font-semibold text-gray-900">Breakers only as standard:</strong> Standard <code class="[overflow-wrap:anywhere]">LQT</code> battery combiner boxes are built as <code class="[overflow-wrap:anywhere]">Metal case + MCB or MCCB</code>. They do not include DC surge protective devices (<code class="[overflow-wrap:anywhere]">SPD</code>) or string fuses by default; if your energy storage design requires battery-side surge protection or DC fusing, request it explicitly as a custom build.</li>
<li><strong class="font-semibold text-gray-900">Specify voltage and current—not model codes alone:</strong> Several multi-channel <code class="[overflow-wrap:anywhere]">LQT</code> battery model designations repeat across the <code class="[overflow-wrap:anywhere]">1000V DC (63–320A)</code> and <code class="[overflow-wrap:anywhere]">1500V DC (400–800A)</code> rows. Always write out your rated DC voltage, current per channel, and circuit ratio in your inquiry.</li>
</ol>
${diagramPlaceholder("Copper-busbar and metal battery combiner box architectures")}
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">Solar Isolator Switch Lineup: Compact IP66 Units vs. Multi-String Isolator Boxes</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">The <strong class="font-semibold text-gray-900">Solar Isolator Switch</strong> family consists of <strong class="font-semibold text-gray-900">non-polarized</strong> rotary DC disconnect switches in flame-retardant housings built to completely disconnect DC circuits manually. Across the catalog, they are supplied in two main product formats:</p>
<div class="my-5 overflow-x-auto rounded-lg border border-gray-200 focus-visible:outline-2 focus-visible:outline-[#15803D]" tabindex="0" role="region" aria-label="Solar Isolator Format / Enclosure &amp; IP / Printed Rated Voltage / Printed Rated Current / Circuits / Poles / Reference Size Range">
<table class="w-full min-w-max border-collapse text-left text-sm leading-6 text-gray-700 [&_td]:border-t [&_th]:bg-gray-50 [&_th]:text-gray-900 [&_:is(th,td)]:max-w-64 [&_:is(th,td)]:border-gray-200 [&_:is(th,td)]:p-3 [&_:is(th,td)]:align-top">
<thead><tr>
<th scope="col">Solar Isolator Format</th>
<th scope="col">Enclosure &amp; IP</th>
<th scope="col">Printed Rated Voltage</th>
<th scope="col">Printed Rated Current</th>
<th scope="col">Circuits / Poles</th>
<th scope="col">Reference Size Range</th>
</tr></thead>
<tbody>
<tr>
<td><strong class="font-semibold text-gray-900">4P Bare Rotary Switch</strong></td>
<td>Bare switch for panel or enclosure mounting</td>
<td>1200V / 1500V DC</td>
<td>32A / 23A</td>
<td>4P</td>
<td>72 × 66 × 95 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Compact Enclosed Switch (PV Connectors / Cable Glands)</strong></td>
<td>Compact housing, IP66</td>
<td>1200V / 1500V DC</td>
<td>32A / 23A</td>
<td>1-in/1-out or 2-in/2-out</td>
<td>157 × 180 × 110 mm to 230 × 104 × 110 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Multi-String Isolator Box (<code class="[overflow-wrap:anywhere]">LQX-N</code>)</strong></td>
<td><code class="[overflow-wrap:anywhere]">LQX-N</code> plastic, IP68</td>
<td>1200V DC</td>
<td>32A</td>
<td>1-in/1-out to 6-in/6-out</td>
<td>186 × 130 × 120 mm to 425 × 331 × 120 mm</td>
</tr>
<tr>
<td><strong class="font-semibold text-gray-900">Multi-String Isolator Box (<code class="[overflow-wrap:anywhere]">LQX-A</code>)</strong></td>
<td><code class="[overflow-wrap:anywhere]">LQX-A</code> plastic, IP65</td>
<td>1200V DC</td>
<td>32A</td>
<td>1-in/1-out to 6-in/6-out</td>
<td>210 × 142 × 100 mm to 422 × 298 × 135 mm</td>
</tr>
</tbody>
</table>
</div>
<p class="mb-4 text-sm leading-7 text-gray-700">Key differences to watch when selecting within this lineup:</p>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">Voltage ceiling differs between compact units and multi-string boxes:</strong> The 4P bare switches and compact IP66 enclosed switches are rated <code class="[overflow-wrap:anywhere]">1200V/1500V DC</code> at <code class="[overflow-wrap:anywhere]">32A/23A</code>, whereas the pre-assembled <code class="[overflow-wrap:anywhere]">LQX-N</code> (IP68) and <code class="[overflow-wrap:anywhere]">LQX-A</code> (IP65) multi-string isolator boxes are listed at <code class="[overflow-wrap:anywhere]">1200V DC</code>, <code class="[overflow-wrap:anywhere]">32A</code> across <code class="[overflow-wrap:anywhere]">1-in/1-out</code> to <code class="[overflow-wrap:anywhere]">6-in/6-out</code>.</li>
<li><strong class="font-semibold text-gray-900">Entry hardware options on compact IP66 switches:</strong> Compact IP66 models are available with pre-installed PV connectors (top/bottom or side entry, or pre-wired connector leads on <code class="[overflow-wrap:anywhere]">2-in/2-out</code> units) or cable glands (<code class="[overflow-wrap:anywhere]">1-in/1-out</code> and <code class="[overflow-wrap:anywhere]">1-or-2-in / 1-or-2-out</code> versions).</li>
<li><strong class="font-semibold text-gray-900">Plastic enclosure tier ranking:</strong> For multi-string isolator boxes (<code class="[overflow-wrap:anywhere]">LQX-N</code> vs. <code class="[overflow-wrap:anywhere]">LQX-A</code>), keep in mind the catalog's relative service-life ranking across plastic enclosure series: <code class="[overflow-wrap:anywhere]">LQX-N &gt; LQX-A &gt; LQX-C</code>.</li>
</ul>
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">Where a Solar Isolator Switch Belongs in a Storage System—and Where It Does Not</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">In a hybrid PV-plus-storage architecture, knowing where a rotary <strong class="font-semibold text-gray-900">Solar Isolator Switch</strong> ends and a breaker-equipped <strong class="font-semibold text-gray-900">Battery Combiner Box</strong> begins prevents both undersized switching hardware and missing fault protection:</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">1. Manual Disconnection Is Not Overcurrent Protection</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">A rotary solar isolator switch is designed to <strong class="font-semibold text-gray-900">manually disconnect a circuit</strong> cleanly during installation, inspection, or maintenance. It has <strong class="font-semibold text-gray-900">no thermal-magnetic tripping mechanism</strong> and cannot clear a battery short circuit or sustained overload. Because lithium and lead-acid battery banks can deliver high fault current, every battery circuit requires automatic overcurrent protection—via DC MCBs or DC MCCBs inside a <strong class="font-semibold text-gray-900">Battery Combiner Box</strong>, or individual breakers and solar fuses sourced from the <strong class="font-semibold text-gray-900">DC Components</strong> lineup (DC MCBs <code class="[overflow-wrap:anywhere]">250–1000V DC</code> / <code class="[overflow-wrap:anywhere]">300–1200V DC</code> at <code class="[overflow-wrap:anywhere]">16–63A</code>; DC MCCBs <code class="[overflow-wrap:anywhere]">250–1000V DC</code> at <code class="[overflow-wrap:anywhere]">63–250A</code>, <code class="[overflow-wrap:anywhere]">1000/1500V DC</code> at <code class="[overflow-wrap:anywhere]">63–320A</code>, and <code class="[overflow-wrap:anywhere]">1500V DC</code> at <code class="[overflow-wrap:anywhere]">400–800A</code>; solar fuse holders <code class="[overflow-wrap:anywhere]">1000V DC</code> <code class="[overflow-wrap:anywhere]">1–63A</code> and <code class="[overflow-wrap:anywhere]">1500V DC</code> <code class="[overflow-wrap:anywhere]">1–125A</code>).</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">2. Respect the <code class="[overflow-wrap:anywhere]">32A/23A</code> Current Boundary</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">Most residential low-voltage battery trunks and commercial storage strings operate well above <code class="[overflow-wrap:anywhere]">32A</code>—squarely inside the <code class="[overflow-wrap:anywhere]">63–125A</code> (<code class="[overflow-wrap:anywhere]">250V DC</code>), <code class="[overflow-wrap:anywhere]">63–250A</code> (<code class="[overflow-wrap:anywhere]">500V DC</code>), <code class="[overflow-wrap:anywhere]">63–320A</code> (<code class="[overflow-wrap:anywhere]">1000V DC</code>), <code class="[overflow-wrap:anywhere]">400–800A</code> (<code class="[overflow-wrap:anywhere]">1500V DC</code>), or <code class="[overflow-wrap:anywhere]">600A</code> parallel busbar envelopes. A <code class="[overflow-wrap:anywhere]">32A/23A</code> rotary solar isolator switch must never be installed on a battery feeder whose continuous or peak charge/discharge current exceeds its rating.</p>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">3. Practical Storage-Side Roles for Non-Polarized Solar Isolator Switches</h3>
<p class="mb-4 text-sm leading-7 text-gray-700">Because these rotary isolators are <strong class="font-semibold text-gray-900">non-polarized</strong> and rated up to <code class="[overflow-wrap:anywhere]">1200V/1500V DC</code>, they fit cleanly in two places within a hybrid energy storage installation:</p>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">On the PV array side of the hybrid inverter:</strong> Providing visible, accessible manual shutdown for <code class="[overflow-wrap:anywhere]">1</code> to <code class="[overflow-wrap:anywhere]">6</code> PV strings (<code class="[overflow-wrap:anywhere]">≤32A</code> at <code class="[overflow-wrap:anywhere]">1200V DC</code>, or <code class="[overflow-wrap:anywhere]">≤23A</code> at <code class="[overflow-wrap:anywhere]">1500V DC</code> on compact IP66 switches) alongside array-side protection such as a <strong class="font-semibold text-gray-900">PV Combiner Box</strong> (<code class="[overflow-wrap:anywhere]">MCB + SPD + Fuse</code> or <code class="[overflow-wrap:anywhere]">QS + SPD + Fuse</code>), a <strong class="font-semibold text-gray-900">Lightning Protection Box</strong> (<code class="[overflow-wrap:anywhere]">MCB + SPD</code>), or a <strong class="font-semibold text-gray-900">PV Circuit Breaker Box</strong> (<code class="[overflow-wrap:anywhere]">MCB</code>). <em>(Note: anti-reverse diode protection is specified only on the metal <code class="[overflow-wrap:anywhere]">LQT</code> PV combiner tier and standalone 1000V inline diode connectors, not across plastic PV boxes or battery combiner boxes.)</em></li>
<li><strong class="font-semibold text-gray-900">On high-voltage, low-current DC storage circuits within <code class="[overflow-wrap:anywhere]">32A/23A</code>:</strong> Where a high-voltage battery rack, DC-coupled auxiliary path, or single low-current DC branch stays strictly within <code class="[overflow-wrap:anywhere]">32A</code> (<code class="[overflow-wrap:anywhere]">1200V DC</code>) or <code class="[overflow-wrap:anywhere]">23A</code> (<code class="[overflow-wrap:anywhere]">1500V DC</code>) <strong class="font-semibold text-gray-900">and</strong> already has dedicated upstream short-circuit and overload protection (DC MCB, DC MCCB, or properly rated DC fuse), a non-polarized rotary isolator switch can provide a clean manual service disconnect without polarity constraints during bidirectional charge/discharge current flow.</li>
</ul>
${diagramPlaceholder("Hybrid PV and energy storage DC protection")}
<hr class="my-6 border-gray-200">
<h2 class="mt-8 mb-3 text-xl font-bold text-gray-900">How to Specify Battery Combiner Boxes and Solar Isolator Switches in Your RFQ</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">To receive an accurate first-round quotation for storage-side DC hardware, include these five items in your RFQ:</p>
<ol class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-decimal">
<li><strong class="font-semibold text-gray-900">Exact architecture and internal protection:</strong> Specify whether you need a metal <code class="[overflow-wrap:anywhere]">LQT</code> <strong class="font-semibold text-gray-900">Battery Combiner Box</strong> (<code class="[overflow-wrap:anywhere]">DC MCB</code> or <code class="[overflow-wrap:anywhere]">DC MCCB</code>), a <code class="[overflow-wrap:anywhere]">600A</code> copper-busbar parallel box (<code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code>) paired with <code class="[overflow-wrap:anywhere]">1-in/1-out</code> per-pack MCCB disconnect boxes, or a <strong class="font-semibold text-gray-900">Solar Isolator Switch</strong> (4P bare, IP66 compact switch, or <code class="[overflow-wrap:anywhere]">LQX-N</code>/<code class="[overflow-wrap:anywhere]">LQX-A</code> multi-string isolator box). If battery-side <code class="[overflow-wrap:anywhere]">DC SPD</code> or fuses are required, state that as a custom addition.</li>
<li><strong class="font-semibold text-gray-900">Rated DC voltage:</strong> Give the nominal and maximum system DC voltage (<code class="[overflow-wrap:anywhere]">250V</code>, <code class="[overflow-wrap:anywhere]">500V</code>, <code class="[overflow-wrap:anywhere]">1000V</code>, or <code class="[overflow-wrap:anywhere]">1500V DC</code> for metal <code class="[overflow-wrap:anywhere]">LQT</code> battery combiners; <code class="[overflow-wrap:anywhere]">1200V</code> or <code class="[overflow-wrap:anywhere]">1500V DC</code> for solar isolator switches). Always state your battery bank voltage when inquiring about <code class="[overflow-wrap:anywhere]">LQX-NBAT4-600A</code>, since rated voltage is not listed in its catalog row.</li>
<li><strong class="font-semibold text-gray-900">Per-channel and total current:</strong> Specify per-pack charge/discharge current and combined trunk current (<code class="[overflow-wrap:anywhere]">63–125A</code>, <code class="[overflow-wrap:anywhere]">63–250A</code>, <code class="[overflow-wrap:anywhere]">63–320A</code>, <code class="[overflow-wrap:anywhere]">400–800A</code>, or <code class="[overflow-wrap:anywhere]">600A</code> parallel busbar), or confirm circuit current stays within <code class="[overflow-wrap:anywhere]">32A</code> (<code class="[overflow-wrap:anywhere]">1200V DC</code>) / <code class="[overflow-wrap:anywhere]">23A</code> (<code class="[overflow-wrap:anywhere]">1500V DC</code>) for rotary isolators.</li>
<li><strong class="font-semibold text-gray-900">Input-to-output ratio and pole count:</strong> State the exact circuit count (<code class="[overflow-wrap:anywhere]">1-in/1-out</code> single-pack disconnect, <code class="[overflow-wrap:anywhere]">1-in/2-out</code> to <code class="[overflow-wrap:anywhere]">1-in/8-out</code>, <code class="[overflow-wrap:anywhere]">3-in/3-out</code> to <code class="[overflow-wrap:anywhere]">9-in/9-out</code>, or custom up to <code class="[overflow-wrap:anywhere]">24-in/24-out</code> in metal <code class="[overflow-wrap:anywhere]">LQT</code>), and note <code class="[overflow-wrap:anywhere]">1P</code> vs. <code class="[overflow-wrap:anywhere]">2P</code> MCCB preference on <code class="[overflow-wrap:anywhere]">500V DC</code> battery builds. For isolators, state <code class="[overflow-wrap:anywhere]">4P</code> bare, <code class="[overflow-wrap:anywhere]">1-in/1-out</code>, <code class="[overflow-wrap:anywhere]">2-in/2-out</code>, or <code class="[overflow-wrap:anywhere]">1-in/1-out</code> to <code class="[overflow-wrap:anywhere]">6-in/6-out</code> isolator boxes.</li>
<li><strong class="font-semibold text-gray-900">Enclosure tier and cable entries:</strong> Indicate <code class="[overflow-wrap:anywhere]">LQX-N</code> (<code class="[overflow-wrap:anywhere]">IP68</code>), <code class="[overflow-wrap:anywhere]">LQX-A</code> (<code class="[overflow-wrap:anywhere]">IP65</code>), compact <code class="[overflow-wrap:anywhere]">IP66</code> isolator housing, or metal <code class="[overflow-wrap:anywhere]">LQT</code> (<code class="[overflow-wrap:anywhere]">IP65</code>). For compact isolators, specify PV connectors vs. cable glands.</li>
</ol>
<h3 class="mt-5 mb-2 text-base font-semibold text-gray-900">Example: Ambiguous vs. Clear RFQ Phrasing</h3>
<ul class="my-4 space-y-2 pl-5 text-sm leading-7 text-gray-700 list-disc">
<li><strong class="font-semibold text-gray-900">Ambiguous:</strong> <em>"Please quote 10 pcs 500V battery combiner box and 20 pcs solar isolator switch for an energy storage project."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Metal Battery Combiner):</strong> <em>"Please quote 10 pcs Battery Combiner Box, LQT metal IP65, 500V DC, 4-in/4-out, 2P DC MCCB rated 160A per channel (within 63–250A series), wall-mounted."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Parallel Busbar + Per-Pack Disconnects):</strong> <em>"Please quote 10 sets for a 500V DC battery bank: each set includes 1 × LQX-NBAT4-600A IP68 plastic 4-in/4-out 600A copper-busbar parallel box (please confirm suitability for 500V DC) + 4 × LQT metal IP65 1-in/1-out 500V DC 200A MCCB disconnect boxes."</em></li>
<li><strong class="font-semibold text-gray-900">Clear (Solar Isolator Switches):</strong> <em>"Please quote 20 pcs compact IP66 Solar Isolator Switch, non-polarized, 1200V DC, 32A, 2-in/2-out with PV connectors, plus 5 pcs LQX-N IP68 4-in/4-out 1200V DC 32A multi-string isolator boxes."</em></li>
</ul>
</div>`,
      closingHtml: `<h2 class="mb-3 text-xl font-bold text-gray-900">Need Help Sizing Battery Combiner Boxes or Solar Isolator Switches?</h2>
<p class="mb-4 text-sm leading-7 text-gray-700">UPprocure supplies standard and custom-configured battery combiner boxes, copper-busbar parallel boxes, solar isolator switches, and modular DC protection components with CE, RoHS, and ISO 9001 quality documentation. Share your battery voltage, per-pack and trunk currents, circuit ratio, and isolation requirements to receive a tailored quotation.</p>
<ul class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-700">
<li><a class="btn-primary" href="https://www.upprocure.com/contact#rfq">Request a quote</a></li>
<li><strong class="font-semibold text-gray-900">Email:</strong> <a class="text-[#15803D] underline hover:text-[#166534]" href="mailto:sales@upprocure.com">sales@upprocure.com</a></li>
<li><strong class="font-semibold text-gray-900">WhatsApp:</strong> <a class="text-[#15803D] underline hover:text-[#166534]" href="https://wa.me/8613552727303">+86-13552727303</a></li>
</ul>`,
    },
  },
] as const
