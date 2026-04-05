# FlowDesk Frontend Architecture

## Layers

- `src/app` - app entry and global composition.
- `src/features/crm` - page-level UI, feature logic, and state orchestration.
- `src/entities` - repository contracts and domain-facing interfaces.
- `src/shared` - shared config and api clients.
- `src/components/ui` - shadcn-compatible design system.

## Data Source Switching

- `VITE_SD_DATA_SOURCE=mock` - runs with in-memory repository.
- `VITE_SD_DATA_SOURCE=pocketbase` - runs with PocketBase repository.
- `VITE_SD_POCKETBASE_URL` - PocketBase URL.

## PocketBase Collections (planned)

- `sd_clients`
- `sd_projects`
- `sd_tasks`
- `sd_reminders`

