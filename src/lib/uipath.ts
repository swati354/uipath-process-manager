/**
 * UiPath SDK Client Configuration
 *
 * This file configures the UiPath TypeScript SDK client with authentication.
 * The SDK provides access to UiPath Orchestrator services including:
 * - Processes, Queues, Tasks, Robots, Assets, Entities, and Maestro
 *
 * Credentials are loaded from environment variables set in .env file.
 * These are automatically populated when you create an app while logged in with UiPath SSO.
 */

import { UiPath } from 'uipath-sdk';

/**
 * Initialized UiPath SDK client
 *
 * Authentication credentials are loaded from environment variables:
 * - VITE_UIPATH_BASE_URL: Your UiPath instance URL
 * - VITE_UIPATH_ORG_NAME: Organization name
 * - VITE_UIPATH_TENANT_NAME: Tenant name
 * - VITE_UIPATH_ACCESS_TOKEN: Your access token or PAT
 */
export const uipath = new UiPath({
    baseUrl: import.meta.env.VITE_UIPATH_BASE_URL,
    orgName: import.meta.env.VITE_UIPATH_ORG_NAME,
    tenantName: import.meta.env.VITE_UIPATH_TENANT_NAME,
    secret: import.meta.env.VITE_UIPATH_ACCESS_TOKEN
});

/**
 * Type exports for UiPath SDK types
 *
 * These can be imported in your components for type safety
 */
export type { UiPath } from 'uipath-sdk';
