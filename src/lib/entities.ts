const NAMED_ENTITIES: Record<string, string> = {
  nbsp: " ",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  hellip: "…",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  times: "×",
  euro: "€",
  amp: "&",
};

/** Turns the codes WordPress puts in text ("&#8217;") into normal characters. */
export function decodeEntities(value: string): string {
  return value.replace(
    /&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi,
    (match, decimal?: string, hex?: string, name?: string) => {
      if (name) {
        return NAMED_ENTITIES[name.toLowerCase()] ?? match;
      }

      const code = decimal ? Number(decimal) : Number.parseInt(hex ?? "", 16);

      if (!(code > 0 && code <= 0x10ffff)) {
        return match;
      }

      return code === 160 ? " " : String.fromCodePoint(code);
    },
  );
}
