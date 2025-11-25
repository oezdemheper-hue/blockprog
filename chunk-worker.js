self.window = self;
self.LernProg = self.LernProg || {};
const workerContext = self.LernProg;

function safeImport(path) {
  try {
    importScripts(path);
  } catch (error) {
    console.error(`Chunk worker konnte ${path} nicht laden`, error);
    throw error;
  }
}

safeImport("src/palette-data.js");
safeImport("src/runtime/block-registry.js");

function collectHandlerPaths() {
  const seen = new Set();
  const paths = [];
  (workerContext.paletteData || []).forEach((category) => {
    (category.blocks || []).forEach((block) => {
      const handlerPath = block.handler || `${block.type}.js`;
      if (seen.has(handlerPath)) return;
      seen.add(handlerPath);
      paths.push(handlerPath);
    });
  });
  return paths;
}

collectHandlerPaths().forEach((path) => safeImport(`src/runtime/blocks/${path}`));
safeImport("src/runtime.js");

const createRunner = workerContext.createRunner;

self.onmessage = (event) => {
  const { id, ast, chunkDef, options } = event.data || {};
  try {
    const runner = createRunner(ast, options);
    
    // Set chunk variables
    runner.context.scope.set(chunkDef.xVar, chunkDef.x);
    runner.context.scope.set(chunkDef.yVar, chunkDef.y);
    runner.context.scope.set("chunkWidth", chunkDef.chunkWidth);
    runner.context.scope.set("chunkHeight", chunkDef.chunkHeight);
    
    // Run chunk to completion
    let lastStep = null;
    for (const step of runner) {
      lastStep = step;
    }
    
    self.postMessage({
      id,
      success: true,
      result: {
        chunkDef,
        canvasOps: runner.context.canvasBuffer,
        output: runner.context.runtime.output,
        errors: runner.context.runtime.errors,
        steps: runner.context.counters.steps
      }
    });
  } catch (error) {
    self.postMessage({
      id,
      success: false,
      error: error?.message || String(error)
    });
  }
};
