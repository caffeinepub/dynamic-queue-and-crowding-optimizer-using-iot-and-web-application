import { useState, useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { updateSensor, incrementSensorCount, resetSensorCount } from '../services/simulatorApi';
import { toast } from 'sonner';

interface SensorConfig {
  sensorId: string;
  locationName: string;
}

function parseSensorConfig(text: string): SensorConfig[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      const [sensorId, locationName] = line.split(',').map((s) => s.trim());
      return { sensorId, locationName: locationName || sensorId };
    })
    .filter((config) => config.sensorId);
}

export function useSensorSimulation(interval: number, sensorsText: string) {
  const [isRunning, setIsRunning] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const sendUpdates = async () => {
    if (!actor) return;

    const sensors = parseSensorConfig(sensorsText);
    if (sensors.length === 0) {
      toast.error('No valid sensors configured');
      stop();
      return;
    }

    try {
      // Send updates for all sensors
      await Promise.all(
        sensors.map((sensor) => {
          const randomCount = Math.floor(Math.random() * 21); // 0-20
          return updateSensor(actor, sensor.sensorId, sensor.locationName, randomCount);
        })
      );

      // Invalidate queries to trigger refresh
      queryClient.invalidateQueries({ queryKey: ['sensors'] });
    } catch (error) {
      console.error('Error sending sensor updates:', error);
      toast.error('Failed to send sensor updates');
    }
  };

  const start = () => {
    if (!actor) {
      toast.error('Backend not ready');
      return;
    }

    const sensors = parseSensorConfig(sensorsText);
    if (sensors.length === 0) {
      toast.error('Please configure at least one sensor');
      return;
    }

    setIsRunning(true);
    toast.success(`Simulation started with ${sensors.length} sensor(s)`);

    // Send initial update
    sendUpdates();

    // Set up interval
    intervalRef.current = setInterval(sendUpdates, interval);
  };

  const stop = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    toast.info('Simulation stopped');
  };

  const handleIncrement = async (delta: number) => {
    if (!actor) {
      toast.error('Backend not ready');
      return;
    }

    const sensors = parseSensorConfig(sensorsText);
    if (sensors.length === 0) {
      toast.error('Please configure at least one sensor');
      return;
    }

    setIsProcessing(true);
    try {
      await Promise.all(
        sensors.map((sensor) =>
          incrementSensorCount(actor, sensor.sensorId, sensor.locationName, delta)
        )
      );

      // Invalidate queries to trigger refresh
      queryClient.invalidateQueries({ queryKey: ['sensors'] });
      
      toast.success(`Added ${delta} ${delta === 1 ? 'person' : 'people'} to ${sensors.length} sensor(s)`);
    } catch (error) {
      console.error('Error incrementing sensor count:', error);
      toast.error('Failed to update sensors');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = async () => {
    if (!actor) {
      toast.error('Backend not ready');
      return;
    }

    const sensors = parseSensorConfig(sensorsText);
    if (sensors.length === 0) {
      toast.error('Please configure at least one sensor');
      return;
    }

    setIsProcessing(true);
    try {
      await Promise.all(
        sensors.map((sensor) =>
          resetSensorCount(actor, sensor.sensorId, sensor.locationName)
        )
      );

      // Invalidate queries to trigger refresh
      queryClient.invalidateQueries({ queryKey: ['sensors'] });
      
      toast.success(`Reset ${sensors.length} sensor(s) to 0`);
    } catch (error) {
      console.error('Error resetting sensor count:', error);
      toast.error('Failed to reset sensors');
    } finally {
      setIsProcessing(false);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Update interval if changed while running
  useEffect(() => {
    if (isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(sendUpdates, interval);
    }
  }, [interval, isRunning]);

  return { isRunning, start, stop, handleIncrement, handleReset, isProcessing };
}
