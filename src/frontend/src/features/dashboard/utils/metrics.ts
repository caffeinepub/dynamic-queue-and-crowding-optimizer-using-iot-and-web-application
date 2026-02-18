import { SensorRecord } from '@/backend';

export interface DashboardMetrics {
  totalLocations: number;
  totalPeopleWaiting: number;
  mostCrowdedLocation: string;
  mostCrowdedCount: number;
}

export function calculateMetrics(sensors: SensorRecord[]): DashboardMetrics {
  if (sensors.length === 0) {
    return {
      totalLocations: 0,
      totalPeopleWaiting: 0,
      mostCrowdedLocation: '—',
      mostCrowdedCount: 0,
    };
  }

  const totalLocations = sensors.length;
  const totalPeopleWaiting = sensors.reduce((sum, sensor) => sum + Number(sensor.queueCount), 0);

  // Find most crowded location (first one in case of tie)
  let mostCrowded = sensors[0];
  for (const sensor of sensors) {
    if (Number(sensor.queueCount) > Number(mostCrowded.queueCount)) {
      mostCrowded = sensor;
    }
  }

  return {
    totalLocations,
    totalPeopleWaiting,
    mostCrowdedLocation: mostCrowded.locationName,
    mostCrowdedCount: Number(mostCrowded.queueCount),
  };
}
