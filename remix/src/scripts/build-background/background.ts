import { clamp, range, zip } from "es-toolkit";

const width = 1800;
const height = 1200;
const boardThickness = 14;
const postWidth = 34;
const panelTone = 13;
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const layers = [
  "panel",
  "book",
  "leaning",
  "detail",
  "object",
  "frame",
  "top",
] as const;

type Layer = (typeof layers)[number];
type Point = readonly [number, number];
type FeatureKind =
  | "box"
  | "cat"
  | "cup"
  | "mascot"
  | "plant"
  | "stack"
  | "vine"
  | "volumes";

interface Feature {
  readonly at: number;
  readonly kind: FeatureKind;
}

interface Bay {
  readonly features: readonly (readonly Feature[])[];
  readonly left: number;
  readonly right: number;
}

interface Compartment {
  readonly ceiling: number;
  readonly features: readonly Feature[];
  readonly floor: number;
  readonly left: number;
  readonly minimumFactor: number;
  readonly right: number;
}

interface Fill {
  readonly layer: Layer;
  readonly path: string;
  readonly tone: number;
}

interface Stroke extends Fill {
  readonly width: number;
}

interface Label {
  readonly content: string;
  readonly layer: Layer;
  readonly tone: number;
  readonly x: readonly number[];
  readonly y: number;
}

interface StackedBook {
  readonly left: number;
  readonly length: number;
  readonly tone?: number;
  readonly top: number;
}

const bays: readonly Bay[] = [
  {
    features: [
      [],
      [],
      [
        { at: 0.3, kind: "plant" },
        { at: 0.56, kind: "box" },
      ],
      [{ at: 0.46, kind: "cat" }],
      [],
    ],
    left: -14,
    right: 716,
  },
  {
    features: [
      [{ at: 0.3, kind: "plant" }],
      [],
      [],
      [{ at: 0.3, kind: "cup" }],
      [],
    ],
    left: 750,
    right: 1092,
  },
  {
    features: [
      [
        { at: 0.32, kind: "stack" },
        { at: 0.78, kind: "vine" },
      ],
      [],
      [{ at: 0.02, kind: "volumes" }],
      [{ at: 0.42, kind: "mascot" }],
      [],
    ],
    left: 1126,
    right: 1814,
  },
];

class Random {
  #state: number;

  constructor(seed: number) {
    this.#state = seed;
  }

  // Mulberry32
  next(): number {
    this.#state = (this.#state + 0x6d2b79f5) | 0;
    const value = Math.imul(
      this.#state ^ (this.#state >>> 15),
      1 | this.#state,
    );
    const mixed =
      (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;

    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  }

  range(minimum: number, maximum: number): number {
    return minimum + this.next() * (maximum - minimum);
  }

  integer(minimum: number, maximum: number): number {
    return Math.floor(this.range(minimum, maximum + 1));
  }

  chance(probability: number): boolean {
    return this.next() < probability;
  }

  pick<T>(values: readonly [T, ...T[]]): T {
    return values[Math.floor(this.next() * values.length)] ?? values[0];
  }
}

const color = (tone: number): string => `#${tone.toString(16).repeat(3)}`;

const formatPoint = ([x, y]: Point): string =>
  `${Math.round(x)} ${Math.round(y)}`;

class Canvas {
  readonly #fills: Fill[] = [];
  readonly #strokes: Stroke[] = [];
  readonly #labels: Label[] = [];

  fill(layer: Layer, tone: number, path: string): void {
    this.#fills.push({ layer, path, tone: clamp(Math.round(tone), 0, 15) });
  }

  stroke(layer: Layer, tone: number, width: number, path: string): void {
    this.#strokes.push({ layer, path, tone, width });
  }

  label(
    layer: Layer,
    tone: number,
    x: readonly number[],
    y: number,
    content: string,
  ): void {
    this.#labels.push({ content, layer, tone, x, y });
  }

  rectangle(
    layer: Layer,
    tone: number,
    x: number,
    y: number,
    width: number,
    height: number,
  ): void {
    const roundedWidth = Math.round(width);
    const roundedHeight = Math.round(height);

    if (roundedWidth > 0 && roundedHeight > 0) {
      this.fill(
        layer,
        tone,
        `M${formatPoint([x, y])}h${roundedWidth}v${roundedHeight}h${-roundedWidth}z`,
      );
    }
  }

  // Shapes of a tone share a path. So they all wind clockwise not to cut holes
  // into each other.
  polygon(layer: Layer, tone: number, points: readonly Point[]): void {
    this.fill(
      layer,
      tone,
      `M${(zip(points, [...points.slice(1), ...points.slice(0, 1)]).reduce(
        (area, [[x, y], [nextX, nextY]]) => area + x * nextY - nextX * y,
        0,
      ) < 0
        ? points.toReversed()
        : points
      )
        .map(formatPoint)
        .join("L")}z`,
    );
  }

  circle(
    layer: Layer,
    tone: number,
    x: number,
    y: number,
    radius: number,
  ): void {
    const roundedRadius = Math.round(radius);

    this.fill(
      layer,
      tone,
      `M${Math.round(x) - roundedRadius} ${Math.round(y)}a${roundedRadius} ${roundedRadius} 0 1 1 ${2 * roundedRadius} 0a${roundedRadius} ${roundedRadius} 0 1 1 ${-2 * roundedRadius} 0z`,
    );
  }

  // The angle turns clockwise from straight up.
  leaf(
    layer: Layer,
    tone: number,
    x: number,
    y: number,
    angle: number,
    length: number,
    spread: number,
  ): void {
    const tipX = x + Math.sin(angle) * length;
    const tipY = y - Math.cos(angle) * length;
    const middleX = (x + tipX) / 2;
    const middleY = (y + tipY) / 2;
    const normalX = Math.cos(angle) * spread;
    const normalY = Math.sin(angle) * spread;

    this.fill(
      layer,
      tone,
      `M${formatPoint([x, y])}Q${formatPoint([middleX - normalX, middleY - normalY])} ${formatPoint([tipX, tipY])}Q${formatPoint([middleX + normalX, middleY + normalY])} ${formatPoint([x, y])}z`,
    );
  }

  render(): string {
    return [
      `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">`,
      ...layers.flatMap((layer) => [
        ...[
          ...Map.groupBy(
            this.#fills.filter((fill) => fill.layer === layer),
            ({ tone }) => tone,
          ),
        ]
          .toSorted(([one], [other]) => one - other)
          .map(
            ([tone, fills]) =>
              `<path d="${fills.map(({ path }) => path).join("")}" fill="${color(tone)}"/>`,
          ),
        ...[
          ...Map.groupBy(
            this.#strokes.filter((stroke) => stroke.layer === layer),
            ({ tone, width }) =>
              `stroke="${color(tone)}" stroke-linecap="round" stroke-width="${width}"`,
          ),
        ].map(
          ([attributes, strokes]) =>
            `<path d="${strokes.map(({ path }) => path).join("")}" fill="none" ${attributes}/>`,
        ),
        ...this.#labels
          .filter((label) => label.layer === layer)
          .map(
            ({ content, tone, x, y }) =>
              `<text fill="${color(tone)}" font-family="serif" font-size="14" text-anchor="middle" x="${x.join(" ")}" y="${y}">${content}</text>`,
          ),
      ]),
      "</svg>",
      "",
    ].join("\n");
  }
}

const contrast = (tone: number, amount: number): number =>
  tone >= 8 ? Math.max(2, tone - amount) : tone + amount + 1;

// Books get darker towards the bottom right as the page gradient does.
const baseTone = (x: number, y: number): number =>
  13.4 - 10 * (clamp(x / width, 0, 1) * 0.35 + clamp(y / height, 0, 1) * 0.65);

const bookTone = (random: Random, base: number, previous?: number): number => {
  const tone = clamp(
    Math.round(
      random.chance(0.1) ? random.range(2, 14) : base + random.range(-2, 2),
    ),
    1,
    14,
  );
  const visibleTone = tone === panelTone ? random.pick([12, 14]) : tone;

  return visibleTone === previous
    ? clamp(visibleTone + random.pick([-1, 1]), 1, 12)
    : visibleTone;
};

const randomBookWidth = (random: Random): number => {
  const kind = random.next();

  if (kind < 0.5) {
    return random.integer(10, 17);
  } else if (kind < 0.88) {
    return random.integer(18, 28);
  }

  return random.integer(29, 42);
};

const decorateBook = (
  canvas: Canvas,
  random: Random,
  tone: number,
  x: number,
  y: number,
  width: number,
  height: number,
): void => {
  if (width < 11 || !random.chance(0.58)) {
    return;
  }

  const kind = random.next();

  if (kind < 0.45) {
    canvas.rectangle(
      "detail",
      contrast(tone, random.integer(4, 7)),
      x + 2,
      y + height * random.range(0.1, 0.4),
      width - 4,
      height * random.range(0.16, 0.34),
    );
  } else if (kind < 0.8) {
    const bandTone = contrast(tone, random.integer(3, 5));
    const bandHeight = random.integer(3, 6);

    canvas.rectangle(
      "detail",
      bandTone,
      x,
      y + height * 0.07,
      width,
      bandHeight,
    );
    canvas.rectangle(
      "detail",
      bandTone,
      x,
      y + height * 0.07 + bandHeight * 2,
      width,
      bandHeight,
    );

    if (random.chance(0.5)) {
      canvas.rectangle(
        "detail",
        bandTone,
        x,
        y + height * 0.88,
        width,
        bandHeight,
      );
    }
  } else {
    canvas.rectangle(
      "detail",
      contrast(tone, random.integer(4, 7)),
      x + 2,
      y + height * random.range(0.78, 0.86),
      width - 4,
      random.integer(7, 12),
    );
  }
};

// Returns the position right after the book.
const drawLeaningBook = (
  canvas: Canvas,
  random: Random,
  tone: number,
  x: number,
  floor: number,
  height: number,
): number => {
  const angle = random.range(0.1, 0.24);
  const width = random.integer(14, 26);
  const length = height * random.range(0.82, 0.97);
  const pivot = x + Math.sin(angle) * length;
  const acrossX = Math.cos(angle) * width;
  const acrossY = -Math.sin(angle) * width;
  const upX = -Math.sin(angle) * length;
  const upY = -Math.cos(angle) * length;

  canvas.polygon("leaning", tone, [
    [pivot, floor],
    [pivot + acrossX, floor + acrossY],
    [pivot + acrossX + upX, floor + acrossY + upY],
    [pivot + upX, floor + upY],
  ]);

  return pivot + acrossX + 6;
};

const drawPot = (
  canvas: Canvas,
  random: Random,
  center: number,
  floor: number,
): { height: number; width: number } => {
  const width = random.integer(54, 68);
  const height = random.integer(46, 60);
  const tone = random.pick([7, 9, 11]);

  canvas.polygon("object", tone, [
    [center - width / 2, floor - height],
    [center + width / 2, floor - height],
    [center + width / 2 - 7, floor],
    [center - width / 2 + 7, floor],
  ]);
  canvas.rectangle(
    "object",
    tone + 2,
    center - width / 2 - 3,
    floor - height - 6,
    width + 6,
    10,
  );

  return { height, width };
};

const drawPlant = (
  canvas: Canvas,
  random: Random,
  x: number,
  floor: number,
  space: number,
): void => {
  const center = x + space / 2;

  for (const _ of range(random.integer(8, 11))) {
    canvas.leaf(
      "object",
      random.integer(4, 8),
      center + random.range(-8, 8),
      floor - 46,
      random.range(-1.25, 1.25),
      random.range(55, 125),
      random.range(13, 22),
    );
  }

  drawPot(canvas, random, center, floor);
};

// A potted plant whose tendrils hang down over the shelves below
const drawVine = (
  canvas: Canvas,
  random: Random,
  x: number,
  floor: number,
  space: number,
): void => {
  const center = x + space / 2;

  for (const _ of range(5)) {
    canvas.leaf(
      "object",
      random.integer(6, 9),
      center + random.range(-10, 10),
      floor - 46,
      random.range(-1.1, 1.1),
      random.range(40, 70),
      random.range(12, 18),
    );
  }

  const pot = drawPot(canvas, random, center, floor);

  for (const [side, length] of [
    [1, 590],
    [-1, 400],
    [1, 250],
  ] as const) {
    const start: Point = [
      center + (side * pot.width) / 2 - side * random.range(4, 16),
      floor - pot.height - 4,
    ];
    const lane = center + side * (pot.width / 2 + random.range(10, 26));
    const points = range(Math.round(length / 58)).map(
      (index): Point => [
        lane + random.range(-13, 13),
        start[1] + (index + 1) * 58,
      ],
    );

    canvas.stroke(
      "top",
      9,
      3,
      `M${formatPoint(start)}Q${formatPoint([lane, start[1] - 16])} ${points.map(formatPoint).join("T")}`,
    );

    for (const [index, [pointX, pointY]] of points.entries()) {
      canvas.leaf(
        "top",
        random.integer(10, 12),
        pointX,
        pointY,
        (index % 2 === 0 ? side : -side) * random.range(1.7, 2.5),
        random.range(28, 40),
        random.range(10, 14),
      );

      if (index === points.length - 1) {
        canvas.leaf(
          "top",
          11,
          pointX,
          pointY,
          random.range(2.9, 3.4),
          random.range(28, 36),
          11,
        );
      }
    }
  }
};

// Returns the top book.
const drawStack = (
  canvas: Canvas,
  random: Random,
  x: number,
  floor: number,
  space: number,
): StackedBook =>
  range(random.integer(3, 5)).reduce<StackedBook>(
    (previous) => {
      const tone = bookTone(random, baseTone(x, floor), previous.tone);
      const thickness = random.integer(13, 30);
      const length = Math.min(space - 16, random.integer(110, 180));
      const left = x + 8 + random.range(0, Math.max(0, space - 16 - length));
      const top = previous.top - thickness;

      canvas.rectangle("book", tone, left, top, length, thickness - 1);

      if (random.chance(0.5)) {
        canvas.rectangle(
          "detail",
          contrast(tone, random.integer(4, 6)),
          left + length * random.range(0.15, 0.5),
          top + 3,
          length * random.range(0.15, 0.3),
          thickness - 7,
        );
      }

      return { left, length, tone, top };
    },
    { left: x, length: 0, top: floor },
  );

const drawCup = (canvas: Canvas, x: number, floor: number): void => {
  const left = Math.round(x);
  const bottom = Math.round(floor);

  canvas.polygon("object", 14, [
    [left, bottom - 20],
    [left + 26, bottom - 20],
    [left + 23, bottom],
    [left + 3, bottom],
  ]);
  canvas.stroke("object", 14, 3, `M${left + 25} ${bottom - 16}q10 5 0 11`);
  canvas.stroke(
    "object",
    11,
    2,
    `M${left + 8} ${bottom - 26}q-6-8 0-15t0-15M${left + 18} ${bottom - 26}q-6-8 0-15t0-15`,
  );
};

const drawBox = (
  canvas: Canvas,
  random: Random,
  x: number,
  floor: number,
  space: number,
): void => {
  const width = Math.min(space - 16, random.integer(120, 160));
  const height = random.integer(64, 84);
  const left = x + (space - width) / 2;

  canvas.rectangle("object", 11, left, floor - height, width, height);
  canvas.rectangle(
    "top",
    7,
    left + width * 0.2,
    floor - height * 0.58,
    width * 0.6,
    7,
  );
  canvas.rectangle(
    "top",
    9,
    left + width * 0.3,
    floor - height * 0.58 + 13,
    width * 0.4,
    4,
  );
};

// A cat seen from behind with its tail hanging over the board
const drawCat = (
  canvas: Canvas,
  x: number,
  floor: number,
  space: number,
): void => {
  const center = Math.round(x + space / 2 - 12);
  const bottom = Math.round(floor);
  const tone = 3;

  canvas.fill(
    "top",
    tone,
    `M${formatPoint([center - 31, bottom])}C${formatPoint([center - 38, bottom - 52])} ${formatPoint([center - 17, bottom - 80])} ${formatPoint([center, bottom - 80])}C${formatPoint([center + 17, bottom - 80])} ${formatPoint([center + 38, bottom - 52])} ${formatPoint([center + 31, bottom])}z`,
  );
  canvas.circle("top", tone, center, bottom - 90, 19);
  canvas.polygon("top", tone, [
    [center - 18, bottom - 96],
    [center - 15, bottom - 120],
    [center - 2, bottom - 106],
  ]);
  canvas.polygon("top", tone, [
    [center + 18, bottom - 96],
    [center + 15, bottom - 120],
    [center + 2, bottom - 106],
  ]);
  canvas.stroke(
    "top",
    tone,
    9,
    `M${formatPoint([center + 22, bottom - 8])}C${formatPoint([center + 62, bottom - 6])} ${formatPoint([center + 50, bottom + 44])} ${formatPoint([center + 66, bottom + 62])}`,
  );
};

// The book with two eyes in the application icon
const drawMascot = (
  canvas: Canvas,
  x: number,
  floor: number,
  space: number,
): void => {
  const left = x + (space - 124) / 2;

  canvas.polygon("object", 11, [
    [left + 24, floor - 126],
    [left + 124, floor - 114],
    [left + 124, floor - 6],
    [left + 24, floor - 6],
  ]);
  canvas.polygon("object", 15, [
    [left, floor - 106],
    [left + 98, floor - 96],
    [left + 98, floor],
    [left, floor],
  ]);
  canvas.circle("top", 3, left + 25, floor - 27, 8);
  canvas.circle("top", 3, left + 67, floor - 23, 9);
};

// A dictionary in volumes from A to Z, which returns its width.
const drawVolumes = (
  canvas: Canvas,
  x: number,
  floor: number,
  clearance: number,
): number => {
  const volumeWidth = 21;
  const volumeHeight = Math.round(clearance * 0.84);
  const top = Math.round(floor - volumeHeight);
  const lefts = range(alphabet.length).map((index) =>
    Math.round(x + index * (volumeWidth + 1)),
  );

  for (const [index, left] of lefts.entries()) {
    canvas.rectangle(
      "book",
      index % 2 === 0 ? 4 : 5,
      left,
      top,
      volumeWidth,
      volumeHeight,
    );
    canvas.rectangle("detail", 13, left + 2, top + 26, volumeWidth - 4, 26);
    canvas.rectangle(
      "detail",
      10,
      left,
      top + volumeHeight - 34,
      volumeWidth,
      4,
    );
    canvas.rectangle("detail", 10, left, top + 10, volumeWidth, 4);
  }

  canvas.label(
    "detail",
    3,
    lefts.map((left) => left + Math.floor(volumeWidth / 2)),
    top + 44,
    alphabet,
  );

  return alphabet.length * (volumeWidth + 1) + 6;
};

const drawFeature = (
  canvas: Canvas,
  random: Random,
  kind: Exclude<FeatureKind, "volumes">,
  x: number,
  floor: number,
  space: number,
): void => {
  switch (kind) {
    case "box":
      drawBox(canvas, random, x, floor, space);
      break;
    case "cat":
      drawCat(canvas, x, floor, space);
      break;
    case "cup": {
      const { left, length, top } = drawStack(canvas, random, x, floor, space);

      drawCup(canvas, left + length * 0.55, top);
      break;
    }
    case "mascot":
      drawMascot(canvas, x, floor, space);
      break;
    case "plant":
      drawPlant(canvas, random, x, floor, space);
      break;
    case "stack":
      drawStack(canvas, random, x, floor, space);
      break;
    case "vine":
      drawVine(canvas, random, x, floor, space);
      break;
  }
};

const drawCompartment = (
  canvas: Canvas,
  random: Random,
  { ceiling, features, floor, left, minimumFactor, right }: Compartment,
): void => {
  const clearance = floor - ceiling;
  const pending = features.toSorted((one, other) => one.at - other.at);
  const offset = random.range(-1, 1);
  let x = left + random.integer(0, 6);
  let factor = random.range(minimumFactor, 0.96);
  let previousTone: number | undefined;
  let previousHeight = 0;

  canvas.rectangle("panel", 12, left, ceiling, right - left, 12);
  canvas.rectangle("panel", 11, left, ceiling, right - left, 4);

  while (x < right - 12) {
    const base = baseTone(x, (ceiling + floor) / 2) + offset;
    const [feature] = pending;

    if (feature && x >= left + (right - left) * feature.at) {
      pending.shift();

      if (
        previousHeight > 0 &&
        ["box", "mascot", "plant", "stack"].includes(feature.kind) &&
        random.chance(0.65)
      ) {
        x = drawLeaningBook(
          canvas,
          random,
          bookTone(random, base, previousTone),
          x,
          floor,
          previousHeight,
        );
      }

      if (feature.kind === "volumes") {
        x += drawVolumes(canvas, x, floor, clearance);
        previousTone = undefined;
        previousHeight = clearance * 0.84;
      } else {
        const space = Math.min(
          feature.kind === "cat" || feature.kind === "mascot"
            ? 160
            : random.integer(130, 200),
          right - x - 30,
        );

        if (space >= 110) {
          drawFeature(canvas, random, feature.kind, x, floor, space);
          x += space;
          previousTone = undefined;
          previousHeight = 0;
        }
      }
    } else {
      const tone = bookTone(random, base, previousTone);
      const bookWidth = Math.min(randomBookWidth(random), right - x);

      factor = random.chance(0.76)
        ? clamp(factor + random.range(-0.008, 0.008), minimumFactor, 0.96)
        : random.range(minimumFactor, 0.96);

      const bookHeight = clearance * factor;

      canvas.rectangle(
        "book",
        tone,
        x,
        floor - bookHeight,
        bookWidth,
        bookHeight,
      );
      decorateBook(
        canvas,
        random,
        tone,
        x,
        floor - bookHeight,
        bookWidth,
        bookHeight,
      );

      x += bookWidth + (random.chance(0.18) ? 2 : 0);
      previousTone = tone;
      previousHeight = bookHeight;
    }
  }
};

// Generates a grayscale illustration of bookshelves as an SVG document.
export const generateBackground = (seed: number): string => {
  const random = new Random(seed);
  const canvas = new Canvas();

  canvas.rectangle("panel", panelTone, 0, 0, width, height);

  for (const { features, left, right } of bays) {
    const boards = [112, 428, 740, 1000].map((y) => y + random.integer(-8, 8));

    for (const [index, [ceiling, floor, compartmentFeatures]] of zip(
      [-60, ...boards.map((y) => y + boardThickness)],
      [...boards, height + 70],
      features,
    ).entries()) {
      drawCompartment(canvas, random, {
        ceiling,
        features: compartmentFeatures,
        floor,
        left,
        // Fuller shelves keep the corner under the page gradient calm.
        minimumFactor: index < 3 ? 0.74 : 0.85,
        right,
      });
    }

    for (const y of boards) {
      canvas.rectangle("frame", 15, left, y, right - left, boardThickness);
    }
  }

  for (const { right } of bays.slice(0, -1)) {
    canvas.rectangle("frame", 15, right, 0, postWidth, height);
    canvas.rectangle("frame", 12, right + 16, 0, 2, height);
  }

  return canvas.render();
};
