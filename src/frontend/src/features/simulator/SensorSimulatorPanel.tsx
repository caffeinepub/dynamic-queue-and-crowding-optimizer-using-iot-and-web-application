import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Play, Square, Settings, Plus, RotateCcw } from 'lucide-react';
import { useSensorSimulation } from './hooks/useSensorSimulation';

const DEFAULT_SENSORS = `BANK001,SBI Bank
BANK002,Indian Bank
HOTEL001,A2B Hotel
HOSP001,Government Hospital
SHOP001,Supermarket`;

export function SensorSimulatorPanel() {
  const [interval, setInterval] = useState(3000);
  const [sensorsText, setSensorsText] = useState(DEFAULT_SENSORS);
  const { isRunning, start, stop, handleIncrement, handleReset, isProcessing } = useSensorSimulation(interval, sensorsText);

  return (
    <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-600" />
              Sensor Simulator
            </CardTitle>
            <CardDescription>
              Simulate ESP32 IoT sensors sending queue updates
            </CardDescription>
          </div>
          <Badge variant={isRunning ? 'default' : 'secondary'} className={isRunning ? 'bg-green-500' : ''}>
            {isRunning ? 'Running' : 'Stopped'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Quick Actions Section - Mobile Optimized */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Quick Actions</Label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Button
              onClick={() => handleIncrement(1)}
              disabled={isProcessing}
              size="lg"
              className="h-14 text-base bg-green-600 hover:bg-green-700 touch-manipulation"
            >
              <Plus className="h-5 w-5 mr-2" />
              +1 Person
            </Button>
            <Button
              onClick={() => handleIncrement(5)}
              disabled={isProcessing}
              size="lg"
              className="h-14 text-base bg-blue-600 hover:bg-blue-700 touch-manipulation"
            >
              <Plus className="h-5 w-5 mr-2" />
              +5 People
            </Button>
            <Button
              onClick={handleReset}
              disabled={isProcessing}
              size="lg"
              variant="outline"
              className="h-14 text-base border-2 touch-manipulation"
            >
              <RotateCcw className="h-5 w-5 mr-2" />
              Reset
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Tap buttons to instantly update all configured sensors
          </p>
        </div>

        <Separator />

        {/* Auto Simulation Section */}
        <div className="space-y-4">
          <Label className="text-base font-semibold">Auto Simulation</Label>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="interval" className="text-sm">Update Interval (ms)</Label>
              <Input
                id="interval"
                type="number"
                value={interval}
                onChange={(e) => setInterval(Number(e.target.value))}
                min={1000}
                step={1000}
                disabled={isRunning}
                className="bg-white h-12 text-base touch-manipulation"
              />
              <p className="text-xs text-muted-foreground">
                How often to send updates (minimum 1000ms)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sensors" className="text-sm">Sensor Configuration</Label>
              <Textarea
                id="sensors"
                value={sensorsText}
                onChange={(e) => setSensorsText(e.target.value)}
                disabled={isRunning}
                rows={5}
                className="font-mono text-sm bg-white touch-manipulation resize-none"
                placeholder="SENSOR_ID,Location Name"
              />
              <p className="text-xs text-muted-foreground">
                Format: SENSOR_ID,Location Name (one per line)
              </p>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            {!isRunning ? (
              <Button 
                onClick={start} 
                size="lg"
                className="h-12 flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 touch-manipulation"
              >
                <Play className="h-5 w-5 mr-2" />
                Start Simulation
              </Button>
            ) : (
              <Button 
                onClick={stop} 
                size="lg"
                variant="destructive"
                className="h-12 flex-1 sm:flex-none touch-manipulation"
              >
                <Square className="h-5 w-5 mr-2" />
                Stop Simulation
              </Button>
            )}
          </div>
        </div>

        <div className="bg-white/50 rounded-lg p-4 border border-blue-200">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong>How it works:</strong> Use Quick Actions for instant manual updates, or start Auto Simulation 
            to send random queue counts (0-20) automatically at your chosen interval, mimicking real ESP32 devices.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
