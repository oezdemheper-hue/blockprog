self.window = self;
self.LernProg = self.LernProg || {};
const workerContext = self.LernProg;

function safeImport(path) {
  try {
    importScripts(path);
  } catch (error) {
    console.error(`Worker load error ${path}:`, error);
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
  const { id, ast, chunk } = event.data;
  
  if (!chunk || !chunk.xVar) {
    self.postMessage({ id, success: false, error: 'Invalid chunk' });
    return;
  }

  try {
    const runner = createRunner(ast, { maxSteps: Infinity, fastMode: true });
    
    // Set chunk variables
    runner.context.scope.set(chunk.xVar, chunk.x);
    runner.context.scope.set(chunk.yVar, chunk.y);
    runner.context.scope.set("chunkWidth", chunk.chunkWidth);
    runner.context.scope.set("chunkHeight", chunk.chunkHeight);
    
    // Execute chunk completely
    for (const step of runner) {
      // Just drain
    }
    
    // Send canvas ops back immediately for live drawing
    self.postMessage({
      id,
      success: true,
      chunk,
      canvasOps: runner.context.canvasBuffer || [],
      steps: runner.context.counters.steps || 0
    });
  } catch (error) {
    self.postMessage({
      id,
      success: false,
      error: error?.message || String(error)
    });
  }
};
