export HUSKY=0 ASTRO_TELEMETRY_DISABLED=1
npm ci --include=dev
npm run lint
npm run typecheck
npm run build
