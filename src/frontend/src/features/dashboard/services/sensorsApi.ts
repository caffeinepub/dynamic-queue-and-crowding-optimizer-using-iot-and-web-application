import { backendInterface, SensorRecord } from '@/backend';

export async function getAllSensors(actor: backendInterface): Promise<SensorRecord[]> {
  try {
    const sensors = await actor.getAllSensors();
    return sensors;
  } catch (error) {
    console.error('Error fetching sensors:', error);
    return [];
  }
}

export async function getSensor(actor: backendInterface, sensorId: string): Promise<SensorRecord | null> {
  try {
    const sensor = await actor.getSensor(sensorId);
    return sensor;
  } catch (error) {
    console.error('Error fetching sensor:', error);
    return null;
  }
}
