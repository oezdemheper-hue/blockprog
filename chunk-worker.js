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
    
    // Execute chunk with progress feedback every 500 steps
    let steps = 0;
    const canvasOps = [];
    let nextProgressUpdate = 500;
    
    for (const step of runner) {
      steps += 1;
      if (step?.canvasOps?.length) {
        canvasOps.push(...step.canvasOps);
      }
      
      // Send intermediate progress every 500 steps
      if (steps >= nextProgressUpdate) {
        self.postMessage({
          id,
          success: true,
          progress: true,
          steps,
          chunk,
          canvasOps: [...canvasOps],
          intermediate: true
        });
        nextProgressUpdate += 500;
      }
    }
    
    // Send final message when chunk is complete
    self.postMessage({
      id,
      success: true,
      progress: false,
      chunk,
      canvasOps: [...canvasOps],
      steps,
      intermediate: false
    });
  } catch (error) {
    self.postMessage({
      id,
      success: false,
      error: error?.message || String(error)
    });
  }
};
