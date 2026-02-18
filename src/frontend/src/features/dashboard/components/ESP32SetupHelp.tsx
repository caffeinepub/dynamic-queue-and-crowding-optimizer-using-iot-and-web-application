import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ChevronDown, ChevronUp, Copy, Check, Cpu, Wifi, Code } from 'lucide-react';
import { toast } from 'sonner';

export function ESP32SetupHelp() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  const exampleUpdateRequest = `POST /update
Content-Type: application/json

{
  "sensorId": "BANK001",
  "locationName": "Main Branch Bank",
  "queueCount": 5
}`;

  const exampleArduinoCode = `HTTPClient http;
http.begin(canisterURL + "/update");
http.addHeader("Content-Type", "application/json");

String payload = "{\\"sensorId\\":\\"BANK001\\",";
payload += "\\"locationName\\":\\"Main Branch\\",";
payload += "\\"queueCount\\":" + String(count) + "}";

int httpCode = http.POST(payload);`;

  const exampleGetAllRequest = `GET /sensors

Returns: Array of all sensor records`;

  return (
    <Card className="bg-white/90 backdrop-blur-sm shadow-md border-blue-200">
      <CardHeader className="cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
              <Cpu className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">ESP32 Setup Guide</CardTitle>
              <CardDescription>
                Hardware integration and API reference
              </CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            {isExpanded ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </Button>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-6">
          {/* Hardware Requirements */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="h-4 w-4 text-blue-600" />
              <h3 className="font-semibold text-sm">Hardware Requirements</h3>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1 ml-6 list-disc">
              <li>ESP32 Development Board (ESP32-WROOM-32 or similar)</li>
              <li>2x IR Obstacle Avoidance Sensors (for entry/exit detection)</li>
              <li>Jumper wires and breadboard</li>
              <li>Micro-USB cable for programming</li>
            </ul>
          </div>

          <Separator />

          {/* Wiring */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wifi className="h-4 w-4 text-cyan-600" />
              <h3 className="font-semibold text-sm">Wiring Connections</h3>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 text-sm font-mono space-y-2">
              <div>
                <div className="font-semibold text-blue-600 mb-1">Entry Sensor:</div>
                <div className="text-muted-foreground ml-4">
                  VCC → 3.3V (ESP32)<br />
                  GND → GND (ESP32)<br />
                  OUT → GPIO 4 (ESP32)
                </div>
              </div>
              <div className="mt-3">
                <div className="font-semibold text-cyan-600 mb-1">Exit Sensor:</div>
                <div className="text-muted-foreground ml-4">
                  VCC → 3.3V (ESP32)<br />
                  GND → GND (ESP32)<br />
                  OUT → GPIO 5 (ESP32)
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* API Examples */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code className="h-4 w-4 text-purple-600" />
              <h3 className="font-semibold text-sm">HTTP API Reference</h3>
            </div>

            {/* Update Sensor */}
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Update Sensor Data</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(exampleUpdateRequest, 0)}
                    className="h-7 text-xs"
                  >
                    {copiedIndex === 0 ? (
                      <>
                        <Check className="h-3 w-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs overflow-x-auto">
                  {exampleUpdateRequest}
                </pre>
              </div>

              {/* Arduino Example */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Arduino ESP32 Example</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(exampleArduinoCode, 1)}
                    className="h-7 text-xs"
                  >
                    {copiedIndex === 1 ? (
                      <>
                        <Check className="h-3 w-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs overflow-x-auto">
                  {exampleArduinoCode}
                </pre>
              </div>

              {/* Get All Sensors */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Fetch All Sensors</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(exampleGetAllRequest, 2)}
                    className="h-7 text-xs"
                  >
                    {copiedIndex === 2 ? (
                      <>
                        <Check className="h-3 w-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 text-xs overflow-x-auto">
                  {exampleGetAllRequest}
                </pre>
              </div>
            </div>
          </div>

          <Separator />

          {/* Configuration Tips */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Configuration Checklist</h3>
            <ul className="text-sm text-muted-foreground space-y-2 ml-6 list-disc">
              <li>
                <strong>WiFi:</strong> Update SSID and password in the Arduino sketch
              </li>
              <li>
                <strong>Canister URL:</strong> Get your canister ID with{' '}
                <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">
                  dfx canister id backend --network ic
                </code>
              </li>
              <li>
                <strong>Sensor ID:</strong> Use unique identifiers (e.g., BANK001, SHOP010)
              </li>
              <li>
                <strong>Debounce:</strong> Adjust delay if sensors trigger too frequently
              </li>
            </ul>
          </div>

          <Separator />

          {/* Documentation Link */}
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              📖 <strong>Complete Documentation:</strong> For detailed setup instructions,
              wiring diagrams, and the full Arduino sketch, see{' '}
              <code className="bg-blue-100 px-1 py-0.5 rounded text-xs">
                frontend/README.md
              </code>{' '}
              and{' '}
              <code className="bg-blue-100 px-1 py-0.5 rounded text-xs">
                frontend/docs/esp32/dual_ir_entry_exit_counter.ino
              </code>
            </p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
