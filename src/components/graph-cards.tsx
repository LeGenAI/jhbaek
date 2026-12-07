const vertices = [[20, 13], [50, 9], [62, 34], [35, 48], [10, 35]];
const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 3]];

function Graph({ removed }: { removed?: number }) {
  return (
    <svg viewBox="0 0 72 58" className="mx-auto w-full max-w-28" aria-hidden="true">
      {edges.filter(edge => !edge.includes(removed)).map(([a, b]) =>
        <line key={a + '-' + b} x1={vertices[a][0]} y1={vertices[a][1]} x2={vertices[b][0]} y2={vertices[b][1]} stroke="#648176" strokeWidth="1.8" />
      )}
      {vertices.map(([x, y], index) => index !== removed &&
        <circle key={index} cx={x} cy={y} r="3.5" fill="#173f35" />
      )}
    </svg>
  );
}

export function GraphCards() {
  return (
    <figure className="rounded border border-[#c8d1c6] bg-[#f1f4ec] p-4 text-center">
      <div className="mx-auto w-24"><Graph /></div>
      <p className="mb-3 text-xs font-semibold">Original graph</p>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((removed, index) => (
          <div className="rounded border border-[#c8d1c6] bg-[#faf9f4] p-2" key={removed}>
            <Graph removed={removed} /><span className="text-xs">Card {index + 1}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-[#4a6258]">Each card omits a different vertex and its edges.</figcaption>
    </figure>
  );
}
