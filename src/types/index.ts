export type RiskLevel = 'SAFE' | 'MONITOR' | 'WARNING' | 'CRITICAL';

export type SensorStatus = 'ONLINE' | 'OFFLINE' | 'DEGRADED';

export type ScenarioType = 
  | 'NORMAL' 
  | 'HEAVY_RAIN' 
  | 'LOCALIZED_SUBSIDENCE' 
  | 'SENSOR_FAILURE' 
  | 'NETWORK_OUTAGE';

export interface SensorNode {
  id: string;             // e.g. SN-01
  name: string;           // e.g. Sensor Node 01
  panel: string;          // e.g. A1, B7, B7 East
  x: number;              // GIS relative coordinates 0-100
  y: number;
  latitude: number;
  longitude: number;
  tilt: number;           // in degrees (e.g. 0.5 - 4.2°)
  displacement: number;   // in mm (e.g. 1.2 - 18.5 mm)
  vibration: number;      // in g (0.10 - 1.20 g)
  crack: number;          // in mm/day (0.1 - 3.5 mm/day)
  temperature: number;    // °C
  humidity: number;       // %
  soilMoisture: number;   // %
  rainfall: number;       // mm/hr
  battery: number;        // %
  signal: number;         // dBm (e.g. -65 dBm)
  riskScore: number;      // 0 - 100
  risk: RiskLevel;
  status: SensorStatus;
  lastUpdate: string;     // e.g. "12 sec ago"
  neighbors: string[];    // Array of neighboring node IDs
  solarCharge: boolean;
  history?: SensorHistoryPoint[];
}

export interface SensorHistoryPoint {
  time: string;
  displacement: number;
  tilt: number;
  vibration: number;
  crack: number;
  riskScore: number;
}

export interface WeatherData {
  rainfall: number;           // mm/hr
  temperature: number;        // °C
  humidity: number;           // %
  soilMoisture: number;       // %
  windSpeed: number;          // km/h
  pressure: number;           // hPa
  weatherInfluence: 'LOW' | 'MEDIUM' | 'HIGH';
  rawDisplacement: number;    // mm
  expectedWeatherResponse: number; // mm
  adjustedMovement: number;   // mm
  compensationPercentage: number; // %
  lastUpdated: string;
}

export interface AlertItem {
  id: string;
  severity: RiskLevel;
  title: string;
  location: string;
  nodeId?: string;
  riskScore: number;
  confidence: number;
  detectedFactors: string[];
  timestamp: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'ESCALATED' | 'RESOLVED';
  resolvedAt?: string;
  actionRecommended: string;
}

export interface GISZone {
  id: string;
  name: string;
  code: string;
  riskLevel: RiskLevel;
  riskScore: number;
  confidence: number;
  affectedNodes: string[];
  primaryFactors: string[];
  recommendedAction: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface InspectionReport {
  id: string;
  title: string;
  mineName: string;
  panel: string;
  date: string;
  riskLevel: RiskLevel;
  riskScore: number;
  confidence: number;
  criticalNodesCount: number;
  weatherCondition: string;
  status: string;
  summary: string;
  findings: string[];
  recommendations: string[];
  author: string;
}

export interface SystemHealthStatus {
  frontend: 'Healthy' | 'Degraded' | 'Offline';
  backend: 'Demo Mode (FastAPI Ready)' | 'Connected' | 'Offline';
  aiEngine: 'Running' | 'Calibrating' | 'Offline';
  loraGateway: 'Connected' | 'Degraded' | 'Offline';
  sensorNetwork: 'Healthy (24/24)' | 'Partial' | 'Degraded';
  database: 'Demo Mock Data Cache' | 'Syncing' | 'Offline';
  internet: 'Online' | 'Offline';
  cloudSync: number; // %
  pendingRecords: number;
  gatewayCoverage: string;
  packetSuccess: number;
  latencyMs: number;
}

export interface NotificationToastItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
}
