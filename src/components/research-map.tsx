'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { SiteLink } from './site-link';
import { Graph, layout } from '@dagrejs/dagre';
import { Background, BaseEdge, Controls, MarkerType, Position, ReactFlow, useNodesState, type Edge, type EdgeProps, type Node, type XYPosition } from '@xyflow/react';
import '@xyflow/react/style.css';
import type { ConnectionKind, MapConnection, MapPaper } from '@/data/research-map';

const colors: Record<ConnectionKind, string> = {
  Method: '#356c6a', Structure: '#926036', Question: '#74608b',
};
const edgeId = (c: MapConnection) => c.from + ':' + c.to;
const narrowScreen = '(max-width: 640px)';
function subscribeScreen(update: () => void) {
  const screen = window.matchMedia(narrowScreen);
  screen.addEventListener('change', update);
  return () => screen.removeEventListener('change', update);
}

type GraphProps = { papers: MapPaper[]; connections: MapConnection[] };
type CanvasProps = GraphProps & {
  vertical: boolean; active: string; connection?: MapConnection;
  choosePaper: (slug: string) => void; chooseEdge: (edge: MapConnection) => void;
};

const fields: Record<MapPaper['topic'], string> = {
  'coding-theory': 'Coding theory', 'reasoning-evaluation': 'Reasoning',
  'document-retrieval': 'Retrieval', 'time-series-forecasting': 'Forecasting',
};

type ReadingEdge = Edge<{ connection: MapConnection; bends: XYPosition[] }>;
function ReadingPath({ sourceX, sourceY, targetX, targetY, data, ...props }: EdgeProps<ReadingEdge>) {
  // Dagre's bends carry long connections around intervening papers.
  const points = [...(data?.bends ?? []), { x: targetX, y: targetY }];
  let path = `M ${sourceX} ${sourceY}`;
  for (const [index, point] of points.entries()) {
    const next = points[index + 1];
    path += next
      ? ` Q ${point.x} ${point.y} ${(point.x + next.x) / 2} ${(point.y + next.y) / 2}`
      : ` L ${point.x} ${point.y}`;
  }
  return <BaseEdge path={path} style={props.style} markerEnd={props.markerEnd} interactionWidth={props.interactionWidth} />;
}
const edgeTypes = { reading: ReadingPath };

function makeLayout({ papers, connections }: GraphProps, vertical: boolean) {
  const graph = new Graph().setGraph({
    rankdir: vertical ? 'TB' : 'LR', ranksep: vertical ? 55 : 42, nodesep: 14, edgesep: 10,
  }).setDefaultEdgeLabel(() => ({}));
  const width = 164, height = 56;
  for (const p of papers) graph.setNode(p.slug, { width, height });
  for (const c of connections) graph.setEdge(c.from, c.to);
  layout(graph);
  const nodes: Node[] = papers.map(p => {
    const { x, y } = graph.node(p.slug);
    return {
      id: p.slug, position: { x: x - width / 2, y: y - height / 2 },
      style: { width, height }, ariaLabel: p.title,
      sourcePosition: vertical ? Position.Bottom : Position.Right,
      targetPosition: vertical ? Position.Top : Position.Left,
      data: { label: <><span className="map-node-year">{p.year} · {fields[p.topic]}</span><span className="map-node-title" title={p.title}>{p.shortTitle}</span></> },
    };
  });
  const bends = new Map<string, XYPosition[]>(connections.map(c => [
    edgeId(c), graph.edge(c.from, c.to).points.slice(1, -1),
  ]));
  return { nodes, bends };
}

function Canvas({ papers, connections, vertical, active, connection, choosePaper, chooseEdge }: CanvasProps) {
  const initial = useMemo(() => makeLayout({ papers, connections }, vertical), [papers, connections, vertical]);
  const [nodes, , onNodesChange] = useNodesState(initial.nodes);
  const edges = connections.map(c => {
    const selected = connection === c;
    return {
      id: edgeId(c), source: c.from, target: c.to, type: 'reading', zIndex: selected ? 2 : 0,
      ariaLabel: `${c.kind}: ${c.note}`, interactionWidth: 22,
      markerEnd: { type: MarkerType.ArrowClosed, color: colors[c.kind], width: 11, height: 11 },
      style: { stroke: colors[c.kind], strokeWidth: selected ? 3.4 : 1.6, opacity: selected ? 1 : 0.58,
        strokeDasharray: c.kind === 'Question' ? '5 3' : c.kind === 'Structure' ? '2 2' : undefined },
      data: { connection: c, bends: initial.bends.get(edgeId(c)) ?? [] },
    };
  });
  const fit = { padding: '6%' as const, maxZoom: 1.25 };
  return (
    <ReactFlow forceColorMode="light" nodes={nodes.map(n => ({ ...n, className: n.id === active ? 'map-active' :
      n.id === connection?.to || n.id === connection?.from ? 'map-partner' : '' }))}
      edgeTypes={edgeTypes} edges={edges} onNodesChange={onNodesChange} fitView fitViewOptions={fit} minZoom={0.12} maxZoom={2.6}
      nodesConnectable={false} edgesReconnectable={false} deleteKeyCode={null} zoomOnScroll={false}
      preventScrolling={false} zoomOnDoubleClick={false} attributionPosition="bottom-right"
      onNodeClick={(_, node) => choosePaper(node.id)}
      onEdgeClick={(_, edge) => chooseEdge(edge.data.connection)}
      onKeyDownCapture={event => {
        if (event.key !== 'Enter') return;
        const target = event.target as HTMLElement;
        const node = target.closest('.react-flow__node')?.getAttribute('data-id');
        const edge = target.closest('.react-flow__edge')?.getAttribute('data-id');
        if (node) choosePaper(node);
        const selected = connections.find(c => edgeId(c) === edge);
        if (selected) chooseEdge(selected);
      }}>
      <Background color="#c6c8b7" gap={24} size={0.85} />
      <Controls position="top-right" showInteractive={false} fitViewOptions={fit} />
    </ReactFlow>
  );
}

export function ResearchMap({ papers, connections }: GraphProps) {
  const narrow = useSyncExternalStore(subscribeScreen, () => matchMedia(narrowScreen).matches, () => false);
  const [view, setView] = useState<'all' | 'pair'>();
  const pair = (view ?? (narrow ? 'pair' : 'all')) === 'pair';
  const [active, setActive] = useState<string>(connections[0]?.from ?? papers[0].slug);
  const [choice, setChoice] = useState('');
  const paper = papers.find(p => p.slug === active)!;
  const adjacent = connections.filter(c => c.from === active || c.to === active);
  const connection = adjacent.find(c => edgeId(c) === choice) ?? adjacent[0];
  const otherSlug = (c: MapConnection) => c.from === active ? c.to : c.from;
  const other = connection && papers.find(p => p.slug === otherSlug(connection));
  const connected = useMemo(() => new Set<string>(connections.flatMap(c => [c.from, c.to])), [connections]);
  const mapped = useMemo(() => papers.filter(p => connected.has(p.slug)), [papers, connected]);
  const independent = papers.filter(p => !connected.has(p.slug));
  const visiblePapers = useMemo(() => pair ? mapped.filter(p => p.slug === active || p.slug === other?.slug) : mapped,
    [pair, active, other?.slug, mapped]);
  const visibleEdges = useMemo(() => pair ? connection ? [connection] : [] : connections, [pair, connection, connections]);
  function choosePaper(slug: string) {
    setActive(slug);
    setChoice('');
  }
  return (
    <section id="research-map" aria-label="Interactive research map" className="research-map">
      <div className="map-toolbar">
        <div className="map-view-toggle" aria-label="Graph view">
          <button type="button" aria-pressed={!pair} onClick={() => setView('all')}>Reading paths <span>{connections.length}</span></button>
          <button type="button" aria-pressed={pair} onClick={() => setView('pair')}>One connection</button>
        </div>
        <a href="#publications" className="source-link">Browse the list ↓</a>
      </div>
      <div className="map-layout">
        <div className="map-plot">
          <div className={'map-canvas' + (pair ? ' map-pair' : '')}>
            <Canvas key={(pair ? active + '/' + other?.slug : 'all') + narrow} papers={visiblePapers} connections={visibleEdges}
              vertical={narrow && pair} active={active} connection={connection} choosePaper={choosePaper}
              chooseEdge={c => { setActive(c.from); setChoice(edgeId(c)); }} />
          </div>
          <div className="map-legend">
            {(Object.keys(colors) as ConnectionKind[]).map(kind => <span key={kind}><i style={{ borderColor: colors[kind], borderTopStyle: kind === 'Question' ? 'dashed' : kind === 'Structure' ? 'dotted' : 'solid' }} />{kind}</span>)}
          </div>
        </div>
        <div className="map-inspector">
          <div className="map-selects">
            <label>Paper
              <select value={active} onChange={e => choosePaper(e.target.value)}>
                {mapped.map(p => <option key={p.slug} value={p.slug}>{p.shortTitle}</option>)}
              </select>
            </label>
            {connection && <label>Connected paper
              <select value={edgeId(connection)} onChange={e => setChoice(e.target.value)}>
                {adjacent.map(c => <option key={edgeId(c)} value={edgeId(c)}>{papers.find(p => p.slug === otherSlug(c))!.shortTitle}</option>)}
              </select>
            </label>}
          </div>
          <div className="map-reading" aria-live="polite">
            <h2>{connection?.title ?? paper.shortTitle}</h2>
            <p>{connection?.note ?? paper.summary}</p>
            <div className="map-sources">{connection?.sources.map(([label, href]) => <SiteLink key={href} href={href} className="source-link">{label} ↗︎</SiteLink>)}</div>
            <div className="map-articles flex flex-wrap gap-x-5">
              {[paper, ...(other ? [other] : [])].map(p => <Link key={p.slug} href={`/research/publications/${p.slug}`} className="source-link" aria-label={`Read article: ${p.title}`}>{p.shortTitle} →</Link>)}
            </div>
          </div>
        </div>
      </div>
      {independent.length > 0 && <details className="map-independent">
        <summary>Independent papers ({independent.length})</summary>
        <ul>{independent.map(p => <li key={p.slug}><Link className="source-link" href={'/research/publications/' + p.slug}>{p.shortTitle} →</Link></li>)}</ul>
      </details>}
    </section>
  );
}
