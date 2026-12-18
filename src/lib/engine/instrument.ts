import * as parser from '@babel/parser';
import _traverse from '@babel/traverse';
import _generate from '@babel/generator';
import * as t from '@babel/types';

const traverse = (
  typeof _traverse === 'function' ? _traverse : (_traverse as { default: typeof _traverse }).default
) as typeof _traverse;
const generate = (
  typeof _generate === 'function' ? _generate : (_generate as { default: typeof _generate }).default
) as typeof _generate;

function recordCall(line: number, names: string[]) {
  return t.expressionStatement(
    t.callExpression(t.identifier('__record'), [
      t.numericLiteral(line),
      t.arrowFunctionExpression(
        [],
        t.objectExpression(names.map((name) => t.objectProperty(t.identifier(name), t.identifier(name)))),
      ),
    ]),
  );
}

export function instrument(code: string, names: string[]): string {
  const ast = parser.parse(code, { sourceType: 'script' });
  traverse(ast, {
    ForStatement(path) {
      if (!t.isBlockStatement(path.node.body)) return;
      path.node.body.body.unshift(recordCall(path.node.loc?.start.line ?? 1, names));
    },
    WhileStatement(path) {
      if (!t.isBlockStatement(path.node.body)) return;
      path.node.body.body.unshift(recordCall(path.node.loc?.start.line ?? 1, names));
    },
  });
  return generate(ast).code;
}
