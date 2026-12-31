import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';

interface RoofLayerSpec {
  id: string;
  name: string;
  role: string;
  detail: string;
  inspectionFocus: string;
  color: string;
  stroke: string;
  height: number;
}

interface RoofSystemSpec {
  id: string;
  label: string;
  serviceId: string;
  headline: string;
  summary: string;
  warranty: string;
  windRating: string;
  idealFor: string;
  layers: RoofLayerSpec[];
}

const ROOF_SYSTEMS: RoofSystemSpec[] = [
  {
    id: 'tpo',
    label: 'TPO Single-Ply',
    serviceId: 'new-construction-replacement',
    headline: 'Reflective heat-welded single-ply assembly',
    summary:
      'Industry-standard commercial flat roof engineered for UV reflectivity, high wind uplift resistance, and watertight heat-welded seams over large spans.',
    warranty: 'Up to 30-year manufacturer NDL',
    windRating: 'High-wind adhered or mechanically attached',
    idealFor: 'Distribution centers, airports, retail, corporate offices',
    layers: [
      {
        id: 'membrane',
        name: 'TPO Reflective Membrane',
        role: 'Primary Weatherproofing Layer',
        detail:
          '60- to 80-mil white thermoplastic membrane with hot-air welded seams that fuse into a continuous monolithic sheet while reflecting solar heat.',
        inspectionFocus: 'Seam weld integrity, puncture checks, and curb flashings',
        color: '#F1F5F9',
        stroke: '#94A3B8',
        height: 30,
      },
      {
        id: 'coverboard',
        name: 'High-Density Cover Board',
        role: 'Impact & Hail Shield',
        detail:
          'Gypsum or HD polyiso board positioned directly under the membrane to resist hail impact, foot traffic indentation, and fire spread.',
        inspectionFocus: 'Compression checks beneath rooftop mechanical walkways',
        color: '#CBD5E1',
        stroke: '#64748B',
        height: 24,
      },
      {
        id: 'insulation',
        name: 'Tapered Polyiso Insulation',
        role: 'Thermal Efficiency & Drainage',
        detail:
          'Multi-layer staggered insulation panels sloped toward interior drains and perimeter scuppers to eliminate standing ponding water.',
        inspectionFocus: 'Core moisture scans and low-spot ponding verification',
        color: '#94A3B8',
        stroke: '#475569',
        height: 38,
      },
      {
        id: 'vapor',
        name: 'Vapor Retarder Sheet',
        role: 'Interior Moisture Control',
        detail:
          'Self-adhered air and vapor retarder applied over the substrate where interior humidity or building pressurization demands condensation control.',
        inspectionFocus: 'Perimeter tie-ins and roof penetration continuity',
        color: '#334155',
        stroke: '#1E293B',
        height: 18,
      },
      {
        id: 'deck',
        name: 'Corrugated Structural Deck',
        role: 'Load-Bearing Foundation',
        detail:
          'Engineered steel or concrete structural roof deck verified for pull-out fastener strength, slope alignment, and load capacity before installation.',
        inspectionFocus: 'Underside corrosion review and fastener pull testing',
        color: '#0C1B33',
        stroke: '#020617',
        height: 34,
      },
    ],
  },
  {
    id: 'cold-storage',
    label: 'Cold Storage',
    serviceId: 'cold-storage-roofing',
    headline: 'Sub-zero vapor-sealed thermal envelope',
    summary:
      'Engineered specifically for refrigerated food processing and cold-chain logistics where extreme temperature differentials destroy conventional roofs.',
    warranty: 'Engineered NDL thermal envelope coverage',
    windRating: 'FM-approved severe uplift assemblies',
    idealFor: 'Freezer warehouses, food plants, cold-chain logistics, pharma',
    layers: [
      {
        id: 'membrane',
        name: 'Reinforced Single-Ply Cap',
        role: 'Exterior Barrier & Flashing',
        detail:
          'Heavy-duty PVC or TPO sheet welded around dense rooftop condenser arrays, refrigerant pipe racks, and pressure-relief hatches.',
        inspectionFocus: 'Pipe rack pitch pockets and exhaust curb transitions',
        color: '#E2E8F0',
        stroke: '#64748B',
        height: 28,
      },
      {
        id: 'coverboard',
        name: 'Rigid Thermal Protection Board',
        role: 'Membrane & Fastener Shield',
        detail:
          'Dense non-absorptive cover board protecting underlying insulation layers against heavy maintenance traffic and fastener thermal bridging.',
        inspectionFocus: 'Walkway pads and condenser access routes',
        color: '#CBD5E1',
        stroke: '#64748B',
        height: 24,
      },
      {
        id: 'insulation',
        name: 'Triple-Layer High-R Polyiso',
        role: 'Extreme Delta-T Insulation',
        detail:
          'Thick staggered insulation layers offset in all directions to lock in sub-zero interior temperatures and cut refrigeration energy load.',
        inspectionFocus: 'Infrared thermal scanning to catch hidden cold spots',
        color: '#64748B',
        stroke: '#334155',
        height: 46,
      },
      {
        id: 'vapor',
        name: 'Continuous Air / Vapor Barrier',
        role: 'Condensation & Ice Prevention',
        detail:
          'Critical sealed membrane bonded across the warm side of the deck to block humid outside air from condensing and freezing inside the roof.',
        inspectionFocus: 'Zero-gap perimeter seal verification at wall joints',
        color: '#DA291C',
        stroke: '#991B1B',
        height: 20,
      },
      {
        id: 'deck',
        name: 'Structural Freezer Deck',
        role: 'High-Load Cold-Chain Support',
        detail:
          'Heavy-gauge steel deck prepared and primed prior to vapor barrier adhesion with continuous interior air-lock coordination.',
        inspectionFocus: 'Thermal break continuity along expansion joints',
        color: '#0C1B33',
        stroke: '#020617',
        height: 30,
      },
    ],
  },
  {
    id: 'mod-bit',
    label: 'Modified Bitumen',
    serviceId: 'new-construction-replacement',
    headline: 'Multi-ply redundant asphalt protection',
    summary:
      'Redundant layered roofing engineered for dense rooftop mechanical equipment, heavy maintenance foot traffic, and maximum puncture resilience.',
    warranty: '20- to 30-year multi-ply NDL warranty',
    windRating: 'Redundant adhered / cold-applied uplift rating',
    idealFor: 'Hospitals, schools, high-traffic plants, downtown towers',
    layers: [
      {
        id: 'membrane',
        name: 'Granule-Surfaced Cap Sheet',
        role: 'UV & Abrasion Armor',
        detail:
          'Polymer-modified SBS or APP cap sheet embedded with ceramic granules to block UV degradation and withstand regular rooftop servicing.',
        inspectionFocus: 'Granule retention, lap bleed-out, and parapet seals',
        color: '#475569',
        stroke: '#1E293B',
        height: 28,
      },
      {
        id: 'interply',
        name: 'Reinforced Base / Interply',
        role: 'Secondary Redundant Barrier',
        detail:
          'Second continuous waterproof ply beneath the cap sheet providing redundant protection if heavy equipment punctures the top surface.',
        inspectionFocus: 'Blister checks and base flashing height clearance',
        color: '#334155',
        stroke: '#0F172A',
        height: 24,
      },
      {
        id: 'coverboard',
        name: 'Asphaltic Cover Board',
        role: 'Rigid Bonding Substrate',
        detail:
          'High-density fire-rated substrate creating a flat, stable surface for cold-applied adhesive or self-adhered multi-ply assembly.',
        inspectionFocus: 'Substrate adhesion integrity during phased tear-off',
        color: '#CBD5E1',
        stroke: '#64748B',
        height: 24,
      },
      {
        id: 'insulation',
        name: 'Tapered Polyiso System',
        role: 'Slope & Energy Code Compliance',
        detail:
          'Precision tapered insulation boards eliminating dead spots and bringing aging facilities up to current commercial R-value requirements.',
        inspectionFocus: 'Sump alignment around cast-iron roof drains',
        color: '#94A3B8',
        stroke: '#475569',
        height: 36,
      },
      {
        id: 'deck',
        name: 'Concrete or Steel Deck',
        role: 'Structural Substrate',
        detail:
          'Existing concrete slab or corrugated steel deck core-tested and remediated prior to new multi-ply application.',
        inspectionFocus: 'Structural drainage capacity and expansion joint spacing',
        color: '#0C1B33',
        stroke: '#020617',
        height: 32,
      },
    ],
  },
  {
    id: 'metal',
    label: 'Architectural Metal',
    serviceId: 'sheet-metal-waterproofing',
    headline: 'Standing-seam & ES-1 custom edge system',
    summary:
      'In-house fabricated architectural metal roofing, parapet coping, and concealed-fastener panels combining long service life with crisp geometry.',
    warranty: 'Multi-decade finish & watertightness coverage',
    windRating: 'ANSI/SPRI ES-1 tested wind uplift edges',
    idealFor: 'Corporate headquarters, campuses, civic buildings, showrooms',
    layers: [
      {
        id: 'panel',
        name: 'Standing-Seam Metal Panels',
        role: 'Primary Architectural Shell',
        detail:
          '24-gauge Kynar-coated steel or aluminum panels with mechanically seamed raised ribs that conceal fasteners and expand freely with temperature.',
        inspectionFocus: 'Clip tightness, end-lap sealants, and coping terminations',
        color: '#64748B',
        stroke: '#1E293B',
        height: 28,
      },
      {
        id: 'underlay',
        name: 'High-Temp Underlayment',
        role: 'Self-Sealing Backup Membrane',
        detail:
          'Full self-adhered high-temperature underlayment sealing around every clip fastener and valley transition beneath the metal skin.',
        inspectionFocus: 'Eave ice-dam coverage and ridge vent detailing',
        color: '#DA291C',
        stroke: '#991B1B',
        height: 20,
      },
      {
        id: 'sheathing',
        name: 'Exterior Deck Sheathing',
        role: 'Continuous Flat Support',
        detail:
          'Rigid structural sheathing board anchoring clip loads evenly and preventing panel oil-canning across broad architectural planes.',
        inspectionFocus: 'Flatness verification and fastener embedment depth',
        color: '#CBD5E1',
        stroke: '#64748B',
        height: 24,
      },
      {
        id: 'insulation',
        name: 'Rigid Thermal Insulation',
        role: 'Continuous Exterior R-Value',
        detail:
          'Continuous insulation plane minimizing thermal bridging between exterior metal panels and conditioned interior lobbies or atriums.',
        inspectionFocus: 'Air barrier continuity at fascia and soffit tie-ins',
        color: '#94A3B8',
        stroke: '#475569',
        height: 36,
      },
      {
        id: 'deck',
        name: 'Structural Framing / Deck',
        role: 'Engineered Substructure',
        detail:
          'Steel purlins or metal roof decking verified for wind uplift load paths, snow drift loads, and architectural overhang cantilevers.',
        inspectionFocus: 'Uplift attachment spacing at corners and perimeters',
        color: '#0C1B33',
        stroke: '#020617',
        height: 32,
      },
    ],
  },
];

interface RoofAssemblyExplorerProps {
  onSelectSystem: (serviceId: string) => void;
}

export function RoofAssemblyExplorer({ onSelectSystem }: RoofAssemblyExplorerProps) {
  const [systemId, setSystemId] = useState<string>(ROOF_SYSTEMS[0].id);
  const [exploded, setExploded] = useState<boolean>(true);
  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(0);

  const system = ROOF_SYSTEMS.find((s) => s.id === systemId) ?? ROOF_SYSTEMS[0];
  const activeLayer = system.layers[activeLayerIndex] ?? system.layers[0];

  const handleSystemChange = (id: string) => {
    setSystemId(id);
    setActiveLayerIndex(0);
  };

  // Calculate vertical stack coordinates cleanly for crisp isometric-style slab layers
  const baseStartY = exploded ? 36 : 92;
  const gap = exploded ? 18 : 2;

  return (
    <section
      id="systems"
      className="bg-[var(--bg)] py-20 lg:py-24 border-t border-[var(--border)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
              Interactive Engineering View
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
              Inspect how our commercial assemblies are built.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
              Select a roofing system and click any layer in the cross-section to inspect
              its protective role, warranty tier, and maintenance priority.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[var(--surface-muted)] p-1 border border-[var(--border)] self-start lg:self-auto"
            role="tablist"
            aria-label="Commercial roof system type"
          >
            {ROOF_SYSTEMS.map((item) => {
              const active = item.id === systemId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSystemChange(item.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[var(--primary-solid)] text-[var(--primary-solid-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col rounded-sm border border-[var(--border)] bg-[var(--bg-subtle)] blueprint-grid p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <p className="font-mono text-xs text-[var(--text-subtle)]">
                  {system.label} · {system.layers.length}-Layer Section
                </p>
                <p className="text-sm font-semibold text-[var(--text-heading)] mt-0.5">
                  {system.headline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExploded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap shrink-0"
              >
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {exploded ? 'Compact View' : 'Explode Layers'}
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center py-4 min-h-[340px]">
              <svg
                viewBox="0 0 600 330"
                className="w-full h-auto max-w-[580px] overflow-visible"
                role="img"
                aria-label={`${system.label} interactive layered roof cross-section`}
              >
                {system.layers.map((layer, index) => {
                  const isActive = index === activeLayerIndex;
                  const yOffset =
                    baseStartY +
                    index * (exploded ? 54 : 36) +
                    (isActive && exploded ? -4 : 0);

                  const topLeftX = 56;
                  const topRightX = 430;
                  const sideRightX = 486;
                  const slopeDy = 24;
                  const thickness = Math.round(layer.height * 0.62);

                  const topFace = `${topLeftX},${yOffset + slopeDy} ${topRightX},${yOffset} ${sideRightX},${yOffset + 22} ${topLeftX + 56},${yOffset + slopeDy + 22}`;
                  const frontFace = `${topLeftX},${yOffset + slopeDy} ${topLeftX + 56},${yOffset + slopeDy + 22} ${topLeftX + 56},${yOffset + slopeDy + 22 + thickness} ${topLeftX},${yOffset + slopeDy + thickness}`;
                  const rightFace = `${topLeftX + 56},${yOffset + slopeDy + 22} ${sideRightX},${yOffset + 22} ${sideRightX},${yOffset + 22 + thickness} ${topLeftX + 56},${yOffset + slopeDy + 22 + thickness}`;

                  return (
                    <g
                      key={`${system.id}-${layer.id}`}
                      onClick={() => setActiveLayerIndex(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveLayerIndex(index);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect layer ${index + 1}: ${layer.name}`}
                      aria-pressed={isActive}
                      className="cursor-pointer outline-none transition-transform duration-300 ease-out"
                      style={{
                        transform: isActive ? 'translateX(8px)' : 'translateX(0px)',
                      }}
                    >
                      {isActive && (
                        <polygon
                          points={topFace}
                          fill="none"
                          stroke="#DA291C"
                          strokeWidth="3"
                        />
                      )}
                      <polygon
                        points={topFace}
                        fill={layer.color}
                        stroke={isActive ? '#DA291C' : layer.stroke}
                        strokeWidth={isActive ? '2' : '1'}
                        className="transition-colors duration-200"
                      />
                      <polygon
                        points={frontFace}
                        fill={layer.color}
                        stroke={isActive ? '#DA291C' : layer.stroke}
                        strokeWidth={isActive ? '1.8' : '1'}
                        opacity="0.88"
                      />
                      <polygon
                        points={rightFace}
                        fill={layer.color}
                        stroke={isActive ? '#DA291C' : layer.stroke}
                        strokeWidth={isActive ? '1.8' : '1'}
                        opacity="0.72"
                      />
                      <line
                        x1={sideRightX}
                        y1={yOffset + 22 + thickness / 2}
                        x2={514}
                        y2={yOffset + 22 + thickness / 2}
                        stroke={isActive ? '#DA291C' : '#94A3B8'}
                        strokeWidth={isActive ? '2' : '1'}
                      />
                      <text
                        x={522}
                        y={yOffset + 26 + thickness / 2}
                        fontSize="12"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight={isActive ? '600' : '400'}
                        fill={isActive ? '#DA291C' : 'var(--text-subtle)'}
                      >
                        0{index + 1}
                      </text>
                    </g>
                  );
                })}
                <rect x="0" y={baseStartY + system.layers.length * gap + 220} width="1" height="1" fill="none" />
              </svg>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
              {system.layers.map((layer, index) => {
                const isActive = index === activeLayerIndex;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerIndex(index)}
                    className={`inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-heading)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    <span className="font-mono tabular-nums opacity-80">0{index + 1}</span>
                    <span>{layer.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-sm border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs text-[var(--accent)] tabular-nums">
                  Layer 0{activeLayerIndex + 1} of 0{system.layers.length} · {activeLayer.role}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-heading)]">
                  {activeLayer.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {activeLayer.detail}
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <h4 className="text-xs font-semibold text-[var(--text-subtle)]">
                  Maintenance Inspection Focus
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-heading)]">
                  {activeLayer.inspectionFocus}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[var(--text-subtle)]">Warranty Tier</dt>
                  <dd className="mt-0.5 font-medium text-[var(--text-heading)]">{system.warranty}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[var(--text-subtle)]">Wind & Uplift</dt>
                  <dd className="mt-0.5 font-medium text-[var(--text-heading)]">{system.windRating}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[var(--text-subtle)]">Best Suited For</dt>
                  <dd className="mt-0.5 text-[var(--text-muted)]">{system.idealFor}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={() => onSelectSystem(system.serviceId)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Request Bid for {system.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
