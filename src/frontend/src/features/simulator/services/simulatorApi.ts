import { backendInterface } from '@/backend';

export async function updateSensor(
  actor: backendInterface,
  sensorId: string,
  locationName: string,
  queueCount: number
): Promise<void> {
  try {
    await actor.updateSensor(sensorId, locationName, BigInt(queueCount));
  } catch (error) {
    console.error('Error updating sensor:', error);
    throw error;
  }
}

export async function incrementSensorCount(
  actor: backendInterface,
  sensorId: string,
  locationName: string,
  delta: number
): Promise<void> {
  try {
    // Fetch current sensor state
    let currentCount = 0;
    try {
      const sensor = await actor.getSensor(sensorId);
      currentCount = Number(sensor.queueCount);
    } catch (error) {
      // Sensor doesn't exist yet, start from 0
      currentCount = 0;
    }

    // Calculate new count (ensure non-negative)
    const newCount = Math.max(0, currentCount + delta);

    // Update sensor with new count
    await actor.updateSensor(sensorId, locationName, BigInt(newCount));
  } catch (error) {
    console.error('Error incrementing sensor count:', error);
    throw error;
  }
}

export async function resetSensorCount(
  actor: backendInterface,
  sensorId: string,
  locationName: string
): Promise<void> {
  try {
    await actor.updateSensor(sensorId, locationName, BigInt(0));
  } catch (error) {
    console.error('Error resetting sensor count:', error);
    throw error;
  }
}
