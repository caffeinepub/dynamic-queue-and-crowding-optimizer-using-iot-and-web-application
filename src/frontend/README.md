# Dynamic Queue and Crowding Optimizer

A real-time IoT monitoring system for tracking queue counts and crowd levels across multiple locations using ESP32 sensors and the Internet Computer blockchain.

## 🎯 Project Overview

This system monitors and displays real-time queue counts in banks, hospitals, hotels, shops, and public offices, allowing users to check crowd levels remotely and avoid waiting time.

### Key Features

- **Multi-location Support**: Monitor unlimited locations simultaneously
- **Real-time Updates**: Auto-refresh every 5 seconds
- **Crowd Status Indicators**: Visual color-coded status (Low/Medium/High)
- **Dashboard Metrics**: Total locations, total people waiting, most crowded location
- **Built-in Simulator**: Test the system without physical sensors
- **IoT Ready**: Designed for ESP32 + dual IR sensor integration

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- DFX (Internet Computer SDK)
- pnpm (or npm)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd queue-optimizer
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   pnpm install
   ```

3. **Start the local Internet Computer replica**
   ```bash
   dfx start --clean --background
   ```

4. **Deploy the backend canister**
   ```bash
   dfx deploy backend
   ```

5. **Start the frontend development server**
   ```bash
   cd frontend
   pnpm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📊 Using the Dashboard

### Dashboard Features

1. **Metrics Cards**: View total locations, total people waiting, and most crowded location
2. **Live Sensor Table**: See all sensor data with real-time updates
3. **Crowd Status**: Color-coded badges (Green = Low, Yellow = Medium, Red = High)
4. **Auto-refresh**: Data updates automatically every 5 seconds

### Using the Simulator

1. Click "Show Sensor Simulator" on the dashboard
2. Configure your sensors (format: `SENSOR_ID,Location Name`)
3. Set the update interval (milliseconds)
4. Click "Start Simulation"
5. Watch the dashboard update in real-time!

**Default Sensors:**
- BANK001, Main Branch Bank
- BANK002, Downtown Branch
- HOSPITAL001, City Hospital ER
- SHOP001, Electronics Store

## 🔌 ESP32 Integration

### Hardware Requirements

To build a physical sensor node, you'll need:

- **ESP32 Development Board** (ESP32-WROOM-32 or similar)
- **2x IR Obstacle Avoidance Sensors** (for entry/exit detection)
- **Jumper Wires** (male-to-female)
- **Breadboard** (optional, for prototyping)
- **Micro-USB Cable** (for programming and power)
- **5V Power Supply** (optional, for standalone operation)

### Wiring Diagram

Connect the IR sensors to your ESP32:

**Entry Sensor:**
- VCC → 3.3V (ESP32)
- GND → GND (ESP32)
- OUT → GPIO 4 (ESP32)

**Exit Sensor:**
- VCC → 3.3V (ESP32)
- GND → GND (ESP32)
- OUT → GPIO 5 (ESP32)

**Note:** IR sensors typically output HIGH when no obstacle is detected and LOW when an object (person) is detected. Adjust the detection logic in the code if your sensors behave differently.

### Configuration

Before uploading the Arduino sketch to your ESP32, configure these parameters:

1. **WiFi Credentials**
   ```cpp
   const char* ssid = "YOUR_WIFI_SSID";
   const char* password = "YOUR_WIFI_PASSWORD";
   ```

2. **Backend Canister URL**
   ```cpp
   String canisterURL = "https://YOUR_CANISTER_ID.ic0.app";
   ```
   
   To find your canister URL after deployment:
   ```bash
   dfx canister id backend --network ic
   ```
   Then use: `https://[CANISTER_ID].ic0.app`

3. **Sensor Configuration**
   ```cpp
   String sensorID = "BANK001";        // Unique sensor identifier
   String locationName = "Main Branch"; // Human-readable location name
   ```

### Arduino Sketch

The complete ESP32 Arduino sketch is available at:
**[frontend/docs/esp32/dual_ir_entry_exit_counter.ino](frontend/docs/esp32/dual_ir_entry_exit_counter.ino)**

This sketch includes:
- Dual IR sensor entry/exit detection with debounce
- WiFi connectivity with auto-reconnect
- HTTP updates to the backend canister
- Serial debugging output

### Debounce and False Trigger Prevention

The provided Arduino sketch includes several mechanisms to prevent false triggers:

1. **Debounce Delay**: 200ms minimum between sensor readings
2. **State Change Detection**: Only triggers on LOW→HIGH or HIGH→LOW transitions
3. **Dual Sensor Logic**: Requires both sensors to confirm direction
4. **Minimum Count**: Prevents negative counts (count cannot go below 0)

**Tips for Better Accuracy:**
- Mount sensors 30-50cm apart for reliable direction detection
- Adjust sensor sensitivity using the onboard potentiometer
- Position sensors at waist height (80-100cm from ground)
- Avoid direct sunlight or reflective surfaces near sensors
- Test thoroughly before deployment

### HTTP API Reference

The backend exposes the following endpoints for ESP32 integration:

#### Update Sensor Data
