self.window = self;
self.LernProg = self.LernProg || {};
const workerContext = self.LernProg;

function safeImport(path) {
  try {
    importScripts(path);
  } catch (error) {
    console.error(`Worker could not load ${path}:`, error);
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
  const { ast, chunk, options } = event.data;
  
  try {
    if (!chunk || !chunk.xVar) {
      self.postMessage({ success: false, error: 'Invalid chunk definition' });
      return;
    }

    const runner = createRunner(ast, options || {});
    
    // Set chunk variables in global scope
    runner.context.scope.set(chunk.xVar, chunk.x);
    runner.context.scope.set(chunk.yVar, chunk.y);
    runner.context.scope.set("chunkWidth", chunk.chunkWidth);
    runner.context.scope.set("chunkHeight", chunk.chunkHeight);
    
    // Execute the entire chunk
    for (const step of runner) {
      // Just iterate through all steps
    }
    
    // Return results
    self.postMessage({
      success: true,
      result: {
        chunk,
        canvasOps: runner.context.canvasBuffer || [],
        output: runner.context.runtime.output || [],
        errors: runner.context.runtime.errors || [],
        steps: runner.context.counters.steps || 0
      }
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error?.message || String(error)
    });
  }
};
