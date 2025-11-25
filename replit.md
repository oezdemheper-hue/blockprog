# LernProg – Block-Based Visual Programming Editor

## Project Overview

LernProg is a German-language visual programming environment that teaches programming concepts through a block-based interface, similar to Scratch. Users can build programs by dragging and dropping colorful code blocks, making it ideal for educational purposes.

**Current State**: Successfully imported and configured to run on Replit.

## Project Architecture

### Technology Stack
- **Frontend**: Pure vanilla JavaScript (ES6+), HTML5, CSS3
- **No Build Tools**: Direct browser execution, no compilation needed
- **Web Worker**: Used for fast execution mode (`worker.js`)
- **Server**: Simple HTTP server using `serve` package

### Project Structure

```
/
├── index.html              # Main HTML page
├── app.js                  # Main application controller
├── worker.js               # Web Worker for fast program execution
├── styles.css              # Global styles
├── package.json            # Node.js dependencies
├── src/
│   ├── palette-data.js     # Block palette definitions
│   ├── palette-ui.js       # Palette rendering
│   ├── workspace.js        # Drag-and-drop workspace
│   ├── preview.js          # Code preview generator
│   ├── runtime.js          # Program execution engine
│   ├── canvas.js           # Visual canvas controller
│   ├── register.js         # Variable register display
│   └── runtime/
│       ├── block-registry.js   # Block type registry
│       ├── block-loader.js     # Dynamic block loading
│       └── blocks/             # Individual block implementations
│           ├── actions/        # Print, variables, comments
│           ├── data/           # Arrays, dictionaries
│           ├── functions/      # Function definitions, calls, returns
│           ├── logic/          # Conditionals, comparisons
│           ├── loops/          # For, while, repeat, parallel
│           └── visual/         # Canvas drawing operations
└── examples/               # Example programs in JSON format
```

## Key Features

1. **Visual Block Programming**: Drag-and-drop interface with color-coded blocks
2. **Program Execution**: Step-by-step debugging and automatic execution modes
3. **Variable Register**: Live visualization of variables and function call stack
4. **Canvas Visualization**: Draw graphics using block commands (Mandelbrot sets, etc.)
5. **Functions & Recursion**: Define and call custom functions with full recursion support
6. **Data Structures**: Arrays, dictionaries/objects with visual manipulation
7. **Import/Export**: Save and load programs as JSON
8. **Fast Mode**: Web Worker-based parallel execution for complex programs

## Running on Replit

### Development Server
The application runs on port 5000 using the `serve` package:
- Workflow: "Start application" (`npm start`)
- URL: Automatically available in Replit webview

### No Configuration Needed
This is a pure frontend application with no backend, database, or API requirements. All code runs in the browser.

## Recent Changes (November 25, 2025)

### Replit Environment Setup
1. Created `package.json` with `serve` dependency for HTTP server
2. Configured workflow to run on port 5000 (required for Replit webview)
3. Added `.gitignore` for Node.js files
4. Server runs with: `npx serve . -l 5000 --no-clipboard --no-port-switching`

## Deployment Notes

This project is ready for deployment as a static site:
- No backend or database required
- All files can be served directly via HTTP server
- No environment variables or secrets needed
- No build process required

## Example Programs

The `examples/` directory contains several demo programs:
- `mandelbrot.json` - Mandelbrot set visualization
- `mandelbrot_parallel.json` - Parallel Mandelbrot computation
- `turmite.json` - Turmite agent simulation
- `swarm.json` - Swarm behavior
- `plasma.json` - Plasma effect
- And more...

Load these via the "Import JSON" button in the application.

## User Preferences

None specified yet.

## Known Limitations

- Language: Interface is in German
- No authentication or user accounts
- Programs stored only in browser or as exported JSON files
- Maximum step limit for program execution (configurable in code)

## Future Enhancement Ideas (from original README)

1. Else/Else-If and additional block types
2. Task/Level system with automatic tests
3. Enhanced save & share functionality
4. Accessibility improvements and mobile optimization
5. Multi-language syntax highlighting and code generation
