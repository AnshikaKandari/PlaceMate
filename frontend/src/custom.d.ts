// Allow importing plain JavaScript/JSX files into TypeScript files without
// needing declaration files for each module. This keeps the mixed JS/TS
// workspace working while we migrate.
declare module "*.js";
declare module "*.jsx";

// You can add more specific declarations here if needed later.
