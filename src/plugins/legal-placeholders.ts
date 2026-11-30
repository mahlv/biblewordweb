import { LEGAL_TOKENS } from '../config';

type Node = { type: string; value?: string; children?: Node[] };

/** Remark plugin: swaps the bracketed placeholders in legal Markdown for the values in src/config.ts. */
export function legalPlaceholders() {
  return (tree: Node) => {
    const walk = (node: Node) => {
      if (node.type === 'text' && node.value) {
        for (const [token, value] of Object.entries(LEGAL_TOKENS)) {
          node.value = node.value.split(token).join(value);
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
