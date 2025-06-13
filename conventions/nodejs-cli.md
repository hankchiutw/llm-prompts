# Node.js CLI Project: Production-Ready Conventions

## General conventions
- Use TypeScript for the CLI codebase.
- Use pnpm for package management.
- Use kebab-case naming conventions for files and folders.
- Recommended dependencies:
  - vite-node for running the CLI.
  - Commander.js for command-line argument parsing.
  - dotenv for environment variables.
  - consola for logging.

## Folder structure
This section outlines a recommended folder structure for a scalable, maintainable Node.js CLI project using TypeScript and Commander.js.

```
your-cli-project/
├── src/
│   ├── commands/         # CLI command modules (each subcommand as a file)
│   ├── config/           # Configuration files (constants, env, CLI metadata)
│   ├── services/         # Business logic and reusable services
│   ├── utils/            # Utility/helper functions
│   ├── types/            # TypeScript type definitions and interfaces
│   ├── index.ts          # Main CLI entry point (registers commands & options)
│   └── bin.ts            # Executable entry (shebang, invokes index)
├── test/                 # Unit and integration tests
├── .env                  # Environment variables (if needed)
├── .env.example          # Example env file for contributors
├── .gitignore
├── package.json
├── tsconfig.json         # TypeScript configuration
├── README.md
├── LICENSE
└── docker/               # (Optional) Docker-related files for containerization
```

### Folder and File Descriptions

- **src/commands/**: Each CLI command or subcommand is a separate module (e.g., `init.ts`, `build.ts`).
- **src/config/**: Centralizes configuration, constants, and environment variable logic.
- **src/services/**: Encapsulates business logic, making commands thin and testable.
- **src/utils/**: Helper functions used across commands and services.
- **src/types/**: Custom TypeScript types and interfaces for strong typing.
- **src/index.ts**: Main CLI logic—sets up Commander.js, registers commands, handles global options.
- **src/bin.ts**: Executable script with a shebang (`#!/usr/bin/env node`), imports and runs `index.ts`.
- **test/**: All test files, organized by feature or command.
- **.env, .env.example**: For environment-specific configuration.
- **docker/**: Containerization files (optional).

### TypeScript & Build Considerations

- **Entry Point**: The `bin` field in `package.json` should point to the compiled `dist/bin.js`.
- **Build Output**: Compile TypeScript files into a `dist/` directory.
- **Testing**: Place tests in the `test/` folder, mirroring the `src/` structure.

### Example CLI Command Module (`src/commands/init.ts`)

```typescript
import { Command } from 'commander';

export function registerInitCommand(program: Command) {
  program
    .command('init')
    .description('Initialize a new project')
    .option('-f, --force', 'Force initialization')
    .action((options) => {
      // Command logic here
    });
}
```

### Example CLI Entry Point (`src/index.ts`)

```typescript
import { Command } from 'commander';
import { registerInitCommand } from './commands/init';

const program = new Command();
program.version('1.0.0');

registerInitCommand(program);

program.parse(process.argv);
```

### Example Executable (`src/bin.ts`)

```typescript
#!/usr/bin/env node
import './index';
```

---

This structure ensures modularity, testability, and production readiness for Node.js CLI tools built with TypeScript and Commander.js.
