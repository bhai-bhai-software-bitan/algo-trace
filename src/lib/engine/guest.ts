import variant from '@jitl/quickjs-singlefile-browser-release-sync';
import { newQuickJSWASMModuleFromVariant, shouldInterruptAfterDeadline } from 'quickjs-emscripten-core';
import { instrument } from '@/lib/engine/instrument';
import type { CaseResult, RunCase, RunMode } from '@/lib/engine/protocol';

type QuickModule = Awaited<ReturnType<typeof newQuickJSWASMModuleFromVariant>>;
let modulePromise: Promise<QuickModule> | null = null;

function moduleOnce() {
  modulePromise ??= newQuickJSWASMModuleFromVariant(variant);
  return modulePromise;
}

export async function executeCase(input: {
  source: string;
  functionName: string;
  testCase: RunCase;
  mode: RunMode;
  tracked: string[];
  signal: AbortSignal;
}): Promise<CaseResult> {
  if (input.signal.aborted) return { id: input.testCase.id, error: { kind: 'cancelled', message: 'Cancelled.' } };
  if (!/^[A-Za-z_$][\w$]*$/.test(input.functionName)) {
    return { id: input.testCase.id, error: { kind: 'runtime', message: 'Invalid function name.' } };
  }
  const QuickJS = await moduleOnce();
  if (input.signal.aborted) return { id: input.testCase.id, error: { kind: 'cancelled', message: 'Cancelled.' } };
  const runtime = QuickJS.newRuntime();
  runtime.setMemoryLimit(32 * 1024 * 1024);
  runtime.setMaxStackSize(512 * 1024);
  runtime.setInterruptHandler(shouldInterruptAfterDeadline(Date.now() + 2000));
  const context = runtime.newContext();
  try {
    const source = input.mode === 'trace' ? instrument(input.source, input.tracked) : input.source;
    const program = `
      const __trace = [];
      function __record(line, read) {
        if (__trace.length >= 500) throw new Error('trace-limit');
        const variables = {};
        try { Object.assign(variables, read()); } catch (error) {}
        __trace.push({ step: __trace.length + 1, line, variables, changedVars: [] });
      }
      ${source}
      const __value = ${input.functionName}(...JSON.parse(${JSON.stringify(JSON.stringify(input.testCase.args))}));
      JSON.stringify({ value: __value, trace: __trace });
    `;
    const evaluated = context.evalCode(program);
    if (evaluated.error) {
      const dumped = context.dump(evaluated.error);
      evaluated.error.dispose();
      const text = typeof dumped === 'string' ? dumped : JSON.stringify(dumped);
      return {
        id: input.testCase.id,
        error: { kind: text.includes('trace-limit') ? 'trace-limit' : 'runtime', message: text },
      };
    }
    const encoded = context.dump(evaluated.value);
    evaluated.value.dispose();
    const parsed = JSON.parse(String(encoded)) as { value: unknown; trace: CaseResult['timeline'] };
    const timeline = input.mode === 'trace' ? parsed.trace : undefined;
    if (timeline && timeline.length > 0) timeline[timeline.length - 1].returnValue = parsed.value;
    return { id: input.testCase.id, value: parsed.value, timeline };
  } catch (error) {
    return {
      id: input.testCase.id,
      error: { kind: 'infrastructure', message: error instanceof Error ? error.message : 'Guest failed.' },
    };
  } finally {
    context.dispose();
    runtime.dispose();
  }
}
