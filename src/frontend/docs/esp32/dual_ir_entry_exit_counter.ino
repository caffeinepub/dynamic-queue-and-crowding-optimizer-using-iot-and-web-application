/*
 * ESP32 Dual IR Entry/Exit Counter for Queue Optimizer
 * 
 * This sketch uses two IR obstacle avoidance sensors to detect
 * people entering and exiting a location, maintaining an accurate
 * queue count and sending updates to the Internet Computer backend.
 * 
 * Hardware:
 * - ESP32 Development Board
 * - 2x IR Obstacle Avoidance Sensors
 * 
 * Wiring:
 * Entry Sensor: VCC->3.3V, GND->GND, OUT->GPIO4
 * Exit Sensor:  VCC->3.3V, GND->GND, OUT->GPIO5
 * 
 * Author: Queue Optimizer Team
 * License: MIT
 */

#include <WiFi.h>
#include <HTTPClient.h>

// ============================================
// CONFIGURATION - EDIT THESE VALUES
// ============================================

// WiFi credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Backend canister URL (get this from: dfx canister id backend --network ic)
// Format: https://[CANISTER_ID].ic0.app
String canisterURL = "https://YOUR_CANISTER_ID.ic0.app";

// Sensor configuration
String sensorID = "BANK001";              // Unique sensor identifier
String locationName = "Main Branch Bank"; // Human-readable location name

// Sensor pins
const int PIN_ENTRY_SENSOR = 4;  // GPIO4 for entry detection
const int PIN_EXIT_SENSOR = 5;   // GPIO5 for exit detection

// Timing configuration
const unsigned long DEBOUNCE_DELAY = 200;      // Milliseconds between sensor reads
const unsigned long UPDATE_INTERVAL = 3000;    // Send update every 3 seconds
const unsigned long WIFI_RETRY_INTERVAL = 5000; // WiFi reconnect interval

// ============================================
// GLOBAL VARIABLES
// ============================================

int countPeople = 0;                    // Current queue count
bool entryState = HIGH;                 // Previous entry sensor state
bool exitState = HIGH;                  // Previous exit sensor state
unsigned long lastDebounceTime = 0;     // Last sensor read time
unsigned long lastUpdateTime = 0;       // Last HTTP update time
bool countChanged = false;              // Flag to track if count needs updating

// ============================================
// SETUP
// ============================================

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  delay(1000);
  
  Serial.println("\n\n=================================");
  Serial.println("ESP32 Queue Counter Starting...");
  Serial.println("=================================\n");
  
  // Configure sensor pins
  pinMode(PIN_ENTRY_SENSOR, INPUT);
  pinMode(PIN_EXIT_SENSOR, INPUT);
  
  Serial.println("Sensor pins configured:");
  Serial.printf("  Entry: GPIO%d\n", PIN_ENTRY_SENSOR);
  Serial.printf("  Exit:  GPIO%d\n", PIN_EXIT_SENSOR);
  
  // Connect to WiFi
  connectWiFi();
  
  Serial.println("\nSystem ready!");
  Serial.println("Monitoring for entry/exit events...\n");
}

// ============================================
// MAIN LOOP
// ============================================

void loop() {
  // Check WiFi connection
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("WiFi disconnected! Attempting to reconnect...");
    connectWiFi();
  }
  
  // Read sensors with debounce
  unsigned long currentTime = millis();
  if (currentTime - lastDebounceTime >= DEBOUNCE_DELAY) {
    readSensors();
    lastDebounceTime = currentTime;
  }
  
  // Send periodic updates or when count changes
  if (countChanged || (currentTime - lastUpdateTime >= UPDATE_INTERVAL)) {
    if (WiFi.status() == WL_CONNECTED) {
      sendUpdate();
      lastUpdateTime = currentTime;
      countChanged = false;
    }
  }
  
  delay(50); // Small delay to prevent CPU overload
}

// ============================================
// WIFI CONNECTION
// ============================================

void connectWiFi() {
  Serial.printf("Connecting to WiFi: %s\n", ssid);
  
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✓ WiFi connected!");
    Serial.printf("  IP Address: %s\n", WiFi.localIP().toString().c_str());
    Serial.printf("  Signal: %d dBm\n", WiFi.RSSI());
  } else {
    Serial.println("\n✗ WiFi connection failed!");
    Serial.println("  Check SSID and password");
    Serial.println("  Retrying in 5 seconds...");
    delay(WIFI_RETRY_INTERVAL);
  }
}

// ============================================
// SENSOR READING
// ============================================

void readSensors() {
  bool entryRead = digitalRead(PIN_ENTRY_SENSOR);
  bool exitRead = digitalRead(PIN_EXIT_SENSOR);
  
  // Detect ENTRY (sensor goes from HIGH to LOW)
  if (entryRead == LOW && entryState == HIGH) {
    countPeople++;
    countChanged = true;
    
    Serial.println("┌─────────────────────────┐");
    Serial.println("│   ENTRY DETECTED        │");
    Serial.printf("│   Count: %d → %d         │\n", countPeople - 1, countPeople);
    Serial.println("└─────────────────────────┘");
  }
  
  // Detect EXIT (sensor goes from HIGH to LOW)
  if (exitRead == LOW && exitState == HIGH) {
    if (countPeople > 0) {
      countPeople--;
      countChanged = true;
      
      Serial.println("┌─────────────────────────┐");
      Serial.println("│   EXIT DETECTED         │");
      Serial.printf("│   Count: %d → %d         │\n", countPeople + 1, countPeople);
      Serial.println("└─────────────────────────┘");
    } else {
      Serial.println("⚠ Exit detected but count already at 0");
    }
  }
  
  // Update previous states
  entryState = entryRead;
  exitState = exitRead;
}

// ============================================
// HTTP UPDATE
// ============================================

void sendUpdate() {
  HTTPClient http;
  
  // Construct JSON payload
  String payload = "{";
  payload += "\"sensorId\":\"" + sensorID + "\",";
  payload += "\"locationName\":\"" + locationName + "\",";
  payload += "\"queueCount\":" + String(countPeople);
  payload += "}";
  
  // Send POST request
  http.begin(canisterURL + "/update");
  http.addHeader("Content-Type", "application/json");
  
  Serial.println("\n→ Sending update to backend...");
  Serial.printf("  Sensor: %s\n", sensorID.c_str());
  Serial.printf("  Count: %d\n", countPeople);
  
  int httpCode = http.POST(payload);
  
  if (httpCode > 0) {
    Serial.printf("✓ HTTP Response: %d\n", httpCode);
    
    if (httpCode == 200) {
      String response = http.getString();
      Serial.println("✓ Update successful!");
    } else {
      Serial.printf("⚠ Unexpected response code: %d\n", httpCode);
    }
  } else {
    Serial.printf("✗ HTTP Error: %s\n", http.errorToString(httpCode).c_str());
    Serial.println("  Check canister URL and network connection");
  }
  
  http.end();
  Serial.println();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Optional: Reset count (can be triggered via serial command)
void resetCount() {
  countPeople = 0;
  countChanged = true;
  Serial.println("\n⟳ Count reset to 0\n");
}

// Optional: Manual count adjustment (for testing)
void adjustCount(int delta) {
  countPeople += delta;
  if (countPeople < 0) countPeople = 0;
  countChanged = true;
  Serial.printf("\n⟳ Count adjusted to %d\n\n", countPeople);
}
