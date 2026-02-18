import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Activity, Users, TrendingUp, RefreshCw, Waves } from 'lucide-react';
import { useSensors } from './hooks/useSensors';
import { CrowdStatusBadge } from './components/CrowdStatusBadge';
import { ESP32SetupHelp } from './components/ESP32SetupHelp';
import { SensorSimulatorPanel } from '../simulator/SensorSimulatorPanel';
import { calculateMetrics } from './utils/metrics';
import { formatTimestamp } from './utils/formatters';

export function DashboardPage() {
  const { data: sensors = [], isLoading, isFetching, dataUpdatedAt } = useSensors();
  const metrics = calculateMetrics(sensors);
  const [showSimulator, setShowSimulator] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg shadow-lg">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Dynamic Queue and Crowding Optimizer
                </h1>
                <p className="text-sm text-muted-foreground">Real-time IoT monitoring system</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isFetching && (
                <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />
              )}
              <span className="text-xs text-muted-foreground">
                Last updated: {formatTimestamp(dataUpdatedAt)}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-blue-200 bg-white/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Locations
              </CardTitle>
              <Activity className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{metrics.totalLocations}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Active monitoring points
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-200 bg-white/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total People Waiting
              </CardTitle>
              <Users className="h-4 w-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-600">{metrics.totalPeopleWaiting}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across all locations
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-white/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Most Crowded Location
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-purple-600 truncate">
                {metrics.mostCrowdedLocation}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {metrics.mostCrowdedCount > 0 ? `${metrics.mostCrowdedCount} people waiting` : 'No data available'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* ESP32 Setup Help */}
        <div className="mb-6">
          <ESP32SetupHelp />
        </div>

        {/* Simulator Toggle */}
        <div className="mb-6">
          <button
            onClick={() => setShowSimulator(!showSimulator)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
          >
            <Activity className="h-4 w-4" />
            {showSimulator ? 'Hide' : 'Show'} Sensor Simulator
          </button>
        </div>

        {/* Simulator Panel */}
        {showSimulator && (
          <div className="mb-8">
            <SensorSimulatorPanel />
          </div>
        )}

        {/* Sensors Table */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Live Sensor Data</CardTitle>
            <CardDescription>
              Real-time queue monitoring from all locations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="h-8 w-8 text-blue-500 animate-spin" />
              </div>
            ) : sensors.length === 0 ? (
              <div className="text-center py-12">
                <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No sensor data available</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Use the simulator above to generate test data
                </p>
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead className="font-semibold">Sensor ID</TableHead>
                      <TableHead className="font-semibold">Location Name</TableHead>
                      <TableHead className="font-semibold text-center">Queue Count</TableHead>
                      <TableHead className="font-semibold text-center">Crowd Status</TableHead>
                      <TableHead className="font-semibold">Last Updated</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sensors.map((sensor) => (
                      <TableRow key={sensor.sensorId} className="hover:bg-slate-50/50">
                        <TableCell className="font-mono text-sm">{sensor.sensorId}</TableCell>
                        <TableCell className="font-medium">{sensor.locationName}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline" className="font-semibold">
                            {sensor.queueCount.toString()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <CrowdStatusBadge status={sensor.crowdStatus} count={Number(sensor.queueCount)} />
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatTimestamp(Number(sensor.lastUpdatedTime) / 1_000_000)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Dynamic Queue and Crowding Optimizer
            </p>
            <p>
              Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
