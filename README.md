# UiPath Process Manager

A professional enterprise application for viewing and managing UiPath Orchestrator processes in a clean, information-dense dashboard.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-process-manager)

## Overview

UiPath Process Manager is a meticulously designed, professional enterprise application that offers UiPath customers a streamlined, information-dense interface for viewing and monitoring their Orchestrator processes. The application prioritizes a clean, corporate aesthetic and functional design, presenting process information in an easily digestible, table-based format that aligns with enterprise-grade business intelligence and admin dashboards.

## Key Features

- **Real-time Process Monitoring**: View all UiPath Orchestrator processes with automatic data refresh
- **Information-Dense Dashboard**: Maximizes relevant data visibility without sacrificing readability
- **Professional UI**: Corporate aesthetic with neutral color palette and conservative typography
- **Responsive Design**: Optimized for desktop with graceful tablet adaptation
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Skeleton animations for improved perceived performance

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with shadcn/ui components
- **UiPath Integration**: Official UiPath TypeScript SDK
- **Data Fetching**: @tanstack/react-query for caching and state management
- **Icons**: Lucide React
- **Deployment**: Cloudflare Pages
- **Package Manager**: Bun

## Prerequisites

- [Bun](https://bun.sh/) installed on your system
- UiPath Orchestrator access with valid credentials
- Modern web browser

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uipath-process-manager
```

2. Install dependencies:
```bash
bun install
```

3. Configure UiPath credentials by creating a `.env` file in the project root:
```env
VITE_UIPATH_BASE_URL=https://your-uipath-instance.com
VITE_UIPATH_ORG_NAME=your-organization-name
VITE_UIPATH_TENANT_NAME=your-tenant-name
VITE_UIPATH_ACCESS_TOKEN=your-access-token
```

**Note**: These credentials are automatically populated when you create an app while logged in with UiPath SSO.

## Development

Start the development server:
```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

### Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build locally
- `bun run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── uipath/          # UiPath-specific components
│   └── layout/          # Layout components
├── hooks/               # React Query hooks for UiPath services
├── lib/                 # Utilities and UiPath SDK configuration
├── pages/               # Application pages
└── main.tsx            # Application entry point
```

## Usage

### Main Dashboard

The application displays a comprehensive table of all UiPath Orchestrator processes with the following information:

- **Process Name**: Display name of the process
- **Key**: Unique process identifier
- **Version**: Current process version
- **Description**: Process description

### Features

- **Automatic Refresh**: Process data refreshes every 30 seconds
- **Loading States**: Skeleton loaders during data fetching
- **Error Handling**: Clear error messages with retry options
- **Empty States**: Helpful guidance when no processes are found

### UiPath Integration

The application uses pre-configured React Query hooks for UiPath services:

```typescript
import { useUiPathProcesses } from '@/hooks/useUiPathProcesses';

function ProcessList() {
  const { data: processes, isLoading, error } = useUiPathProcesses();
  
  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorAlert error={error} />;
  
  return (
    <ProcessTable processes={processes} />
  );
}
```

## Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_UIPATH_BASE_URL` | UiPath instance URL | Yes |
| `VITE_UIPATH_ORG_NAME` | Organization name | Yes |
| `VITE_UIPATH_TENANT_NAME` | Tenant name | Yes |
| `VITE_UIPATH_ACCESS_TOKEN` | Access token or PAT | Yes |

### Folder Scoping

Most UiPath operations support optional folder filtering:

```typescript
const { data: processes } = useUiPathProcesses(folderId);
```

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/uipath-process-manager)

1. Build the application:
```bash
bun run build
```

2. Deploy to Cloudflare Pages:
```bash
npx wrangler pages deploy dist
```

### Manual Deployment

The build creates a static site in the `dist/` directory that can be deployed to any static hosting service:

- Cloudflare Pages
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## Development Guidelines

### UiPath SDK Usage

- **Always use React Query hooks** - Never call SDK directly
- **Handle pagination** - UiPath SDK returns paginated responses
- **Use exact UiPath terminology** - "Process" not "workflow", "Task" not "todo"
- **Never mock data** - Always use real UiPath SDK calls

### Code Standards

- Follow TypeScript best practices
- Use shadcn/ui components for consistency
- Implement proper error boundaries
- Handle loading and empty states
- Follow responsive design principles

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:

1. Check the [UiPath SDK documentation](https://docs.uipath.com/)
2. Review existing issues in the repository
3. Create a new issue with detailed information

## Acknowledgments

- Built with the official UiPath TypeScript SDK
- UI components powered by shadcn/ui
- Deployed on Cloudflare Pages