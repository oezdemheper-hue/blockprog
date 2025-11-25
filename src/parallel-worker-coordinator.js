var LernProg = window.LernProg || (window.LernProg = {});

LernProg.createParallelChunkExecutor = function() {
  let chunkWorkers = [];
  let workerPool = [];
  
  const NUM_WORKERS = Math.min(4, navigator.hardwareConcurrency || 2);
  
  function createWorkerPool(count) {
    const pool = [];
    try {
      for (let i = 0; i < count; i++) {
        const worker = new Worker('chunk-worker.js');
        pool.push(worker);
      }
    } catch (e) {
      console.warn('Could not create chunk workers:', e);
    }
    return pool;
  }
  
  function executeChunksParallel(ast, chunks, options) {
    return new Promise((resolve, reject) => {
      if (!workerPool.length) {
        // Fallback: sequential execution
        resolve(null);
        return;
      }
      
      const results = [];
      let completed = 0;
      const pending = new Map();
      let nextId = 0;
      let currentChunkIndex = 0;
      
      function assignChunk(workerId) {
        if (currentChunkIndex >= chunks.length) return;
        
        const chunkDef = chunks[currentChunkIndex];
        currentChunkIndex++;
        const id = nextId++;
        
        const worker = workerPool[workerId % workerPool.length];
        pending.set(id, { workerId, chunkDef });
        
        worker.onmessage = (event) => {
          const { id: responseId, success, result, error } = event.data;
          if (!pending.has(responseId)) return;
          
          if (success) {
            results.push(result);
          } else if (error) {
            console.warn('Chunk execution error:', error);
          }
          
          pending.delete(responseId);
          completed++;
          
          if (currentChunkIndex < chunks.length) {
            assignChunk(workerId);
          }
          
          if (completed === chunks.length) {
            resolve(results);
          }
        };
        
        worker.onerror = (error) => {
          pending.delete(id);
          completed++;
          console.warn('Worker error:', error);
          
          if (completed === chunks.length) {
            resolve(results);
          }
        };
        
        worker.postMessage({
          id,
          ast,
          chunkDef,
          options
        });
      }
      
      // Start parallel chunk processing
      for (let i = 0; i < Math.min(NUM_WORKERS, chunks.length); i++) {
        assignChunk(i);
      }
    });
  }
  
  function cleanup() {
    workerPool.forEach(w => w.terminate());
    workerPool = [];
  }
  
  // Initialize worker pool on first use
  if (!workerPool.length) {
    workerPool = createWorkerPool(NUM_WORKERS);
  }
  
  return {
    executeChunksParallel,
    cleanup,
    getWorkerCount: () => workerPool.length
  };
};

LernProg.parallelExecutor = LernProg.createParallelChunkExecutor();
