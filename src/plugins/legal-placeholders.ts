import { legalTokens } from '../config';

type Node = { type: string; value?: string; children?: Node[] };

/** Remark plugin: swaps the bracketed placeholders in legal Markdown for the values in src/config.ts.
 *  The language is taken from the folder: src/legal/<lang>/... */
export function legalPlaceholders() {
  return (tree: Node, file: { path?: string }) => {
    const path = (file.path ?? '').replaceAll('\\', '/');
    const lang = /\/legal\/([a-z]{2})\//.exec(path)?.[1] ?? 'en';
    const tokens = Object.entries(legalTokens(lang));
    const walk = (node: Node) => {
      if (node.type === 'text' && node.value) {
        for (const [token, value] of tokens) node.value = node.value.split(token).join(value);
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
