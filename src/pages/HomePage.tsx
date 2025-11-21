import React from 'react';
import { useUiPathProcesses } from '@/hooks/useUiPathProcesses';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, Activity, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import type { ProcessGetResponse } from 'uipath-sdk';
export function HomePage() {
  const { data: processes, isLoading, error, refetch } = useUiPathProcesses();
  // Handle pagination from UiPath SDK - processes could be array or paginated response
  const processArray = Array.isArray(processes) ? processes : (processes as any)?.value || [];
  const handleRefresh = () => {
    refetch();
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12">
        {/* Header Section */}
        <header className="space-y-2 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#FA4616] to-[#E55A1B] flex items-center justify-center">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">UiPath Process Manager</h1>
                <p className="text-base text-muted-foreground">
                  Monitor and manage your UiPath Orchestrator processes
                </p>
              </div>
            </div>
            <Button
              onClick={handleRefresh}
              variant="outline"
              size="sm"
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </header>
        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Connection Error</AlertTitle>
            <AlertDescription>
              Failed to load processes from UiPath Orchestrator: {error.message}
              <br />
              <span className="text-sm mt-2 block">
                Please check your UiPath credentials and network connection.
              </span>
            </AlertDescription>
          </Alert>
        )}
        {/* Process Data Table */}
        <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <CardHeader className="border-b border-gray-200 bg-gray-50">
            <CardTitle className="text-xl font-semibold text-gray-900">
              Process Inventory
            </CardTitle>
            <CardDescription className="text-gray-600">
              {isLoading 
                ? 'Loading processes...' 
                : `${processArray.length} process${processArray.length !== 1 ? 'es' : ''} available`
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-gray-200 bg-gray-50">
                    <TableHead className="text-sm font-semibold text-gray-700 uppercase px-6 py-4 text-left">
                      Process Name
                    </TableHead>
                    <TableHead className="text-sm font-semibold text-gray-700 uppercase px-6 py-4 text-left">
                      Key
                    </TableHead>
                    <TableHead className="text-sm font-semibold text-gray-700 uppercase px-6 py-4 text-left">
                      Version
                    </TableHead>
                    <TableHead className="text-sm font-semibold text-gray-700 uppercase px-6 py-4 text-left">
                      Description
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    // Loading State Skeletons
                    <>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <TableRow key={i} className="border-b border-gray-200">
                          <TableCell className="px-6 py-4">
                            <Skeleton className="h-4 w-48 bg-gray-100" />
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <Skeleton className="h-4 w-32 bg-gray-100" />
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <Skeleton className="h-4 w-16 bg-gray-100" />
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <Skeleton className="h-4 w-64 bg-gray-100" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </>
                  ) : processArray.length > 0 ? (
                    // Process Data Rows
                    processArray.map((process: ProcessGetResponse) => (
                      <TableRow
                        key={process.id}
                        className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150"
                      >
                        <TableCell className="px-6 py-4">
                          <div className="font-medium text-gray-900">
                            {process.name || 'Unnamed Process'}
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <code className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded font-mono">
                            {process.key || 'N/A'}
                          </code>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <span className="text-sm text-gray-900 font-medium">
                            {process.packageVersion || 'N/A'}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <div className="text-sm text-gray-600 max-w-md">
                            {process.description || 'No description available'}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    // Empty State
                    <TableRow>
                      <TableCell colSpan={4} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center space-y-3">
                          <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                            <Activity className="h-6 w-6 text-gray-400" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-900">
                              No processes found
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Create processes in UiPath Orchestrator to see them here.
                            </p>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-muted-foreground">
            © Powered by UiPath
          </p>
        </footer>
        {/* Toast Notifications */}
        <Toaster richColors closeButton />
      </div>
    </div>
  );
}