import { layerOrder, type Layer } from '../data';

/** One span drawn as a bundle of strands, one per layer. Decorative: the text beside it carries the meaning. */
export function Strands({ layers }: { layers: Layer[] }) {
  const used = layerOrder.filter((l) => layers.includes(l));
  return (
    <span className="strands" aria-hidden="true">
      {used.length ? used.map((l) => <i key={l} data-layer={l} />) : <i />}
    </span>
  );
}
