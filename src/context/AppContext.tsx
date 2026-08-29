import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  SensorNode,
  WeatherData,
  AlertItem,
  GISZone,
  InspectionReport,
  SystemHealthStatus,
  ScenarioType,
  RiskLevel,
  NotificationToastItem,
} from '../types';
import {
  INITIAL_SENSORS,
  INITIAL_WEATHER,
  INITIAL_ALERTS,
  GIS_MINE_ZONES,
  INITIAL_REPORTS,
  INITIAL_SYSTEM_HEALTH,
} from '../data/mockData';
import { classifyRisk, calculateNodeRisk, DEFAULT_AI_WEIGHTS, AIWeights, generateSensorHistory } from '../utils/riskCalculation';

interface AppContextType {
  // Navigation & Auth
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAuthenticated: boolean;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
  user: { name: string; role: string; email: string };
  mineInfo: { name: string; panel: string; location: string };

  // Data States
  sensors: SensorNode[];
  weather: WeatherData;
  alerts: AlertItem[];
  zones: GISZone[];
  reports: InspectionReport[];
  systemHealth: SystemHealthStatus;
  overallRisk: number;
  overallRiskClass: RiskLevel;
  overallRiskTrend: 'Increasing' | 'Stable' | 'Decreasing';
  aiConfidence: number;

  // Selections
  selectedNode: SensorNode | null;
  setSelectedNode: (node: SensorNode | null) => void;
  selectedZone: GISZone | null;
  setSelectedZone: (zone: GISZone | null) => void;

  // Scenario & Simulation
  activeScenario: ScenarioType;
  triggerScenario: (scenario: ScenarioType) => void;
  isLiveTickerActive: boolean;
  setIsLiveTickerActive: (active: boolean) => void;

  // Offline Mode
  isOffline: boolean;
  pendingSyncCount: number;
  syncStatus: 'IDLE' | 'SYNCING' | 'SYNCED';
  restoreNetworkAndSync: () => void;
  toggleOfflineMode: () => void;

  // Alerts Management
  acknowledgeAlert: (id: string) => void;
  escalateAlert: (id: string) => void;
  resolveAlert: (id: string) => void;
  addAlert: (alert: Omit<AlertItem, 'id' | 'timestamp'>) => void;

  // Reports
  generateNewReport: (reportData: Partial<InspectionReport>) => InspectionReport;

  // Toast Notifications
  toasts: NotificationToastItem[];
  addToast: (title: string, message: string, type?: NotificationToastItem['type']) => void;
  removeToast: (id: string) => void;

  // Settings
  aiWeights: AIWeights;
  setAiWeights: React.Dispatch<React.SetStateAction<AIWeights>>;
  thresholds: { safe: number; monitor: number; warning: number; critical: number };
  setThresholds: React.Dispatch<React.SetStateAction<{ safe: number; monitor: number; warning: number; critical: number }>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation & Auth
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const user = { name: 'Safety Admin', role: 'Chief Strata Control Officer', email: 'admin@coalmine.gov.in' };
  const mineInfo = { name: 'Demo Coal Mine', panel: 'B-07', location: 'Jharia Coalfield, Seam IV' };

  // Core Data
  const [sensors, setSensors] = useState<SensorNode[]>(INITIAL_SENSORS);
  const [weather, setWeather] = useState<WeatherData>(INITIAL_WEATHER);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [zones, setZones] = useState<GISZone[]>(GIS_MINE_ZONES);
  const [reports, setReports] = useState<InspectionReport[]>(INITIAL_REPORTS);
  const [systemHealth, setSystemHealth] = useState<SystemHealthStatus>(INITIAL_SYSTEM_HEALTH);

  // Selections
  const [selectedNode, setSelectedNode] = useState<SensorNode | null>(null);
  const [selectedZone, setSelectedZone] = useState<GISZone | null>(null);

  // Scenarios
  const [activeScenario, setActiveScenario] = useState<ScenarioType>('LOCALIZED_SUBSIDENCE');
  const [isLiveTickerActive, setIsLiveTickerActive] = useState<boolean>(true);

  // Offline state
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(12);
  const [syncStatus, setSyncStatus] = useState<'IDLE' | 'SYNCING' | 'SYNCED'>('IDLE');

  // Toasts
  const [toasts, setToasts] = useState<NotificationToastItem[]>([
    {
      id: 't-init',
      title: 'MineGuard AI Active',
      message: 'LoRa gateway connected. 24 sensor nodes online.',
      type: 'info',
      timestamp: 'Just now',
    }
  ]);

  // AI Settings
  const [aiWeights, setAiWeights] = useState<AIWeights>(DEFAULT_AI_WEIGHTS);
  const [thresholds, setThresholds] = useState({
    safe: 30,
    monitor: 50,
    warning: 70,
    critical: 100,
  });

  const addToast = (title: string, message: string, type: NotificationToastItem['type'] = 'info') => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev.slice(-4), { id, title, message, type, timestamp: 'Just now' }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Calculate Overall Risk from Nodes
  const calculateOverallStats = () => {
    const criticalNodes = sensors.filter(s => s.risk === 'CRITICAL');
    const warningNodes = sensors.filter(s => s.risk === 'WARNING');
    
    let baseScore = 24;
    if (activeScenario === 'NORMAL') baseScore = 24;
    else if (activeScenario === 'HEAVY_RAIN') baseScore = 42;
    else if (activeScenario === 'LOCALIZED_SUBSIDENCE') baseScore = 84;
    else if (activeScenario === 'SENSOR_FAILURE') baseScore = 38;
    else if (activeScenario === 'NETWORK_OUTAGE') baseScore = 74;
    else {
      if (criticalNodes.length > 0) baseScore = Math.max(...sensors.map(s => s.riskScore));
      else if (warningNodes.length > 0) baseScore = 58;
      else baseScore = Math.round(sensors.reduce((acc, curr) => acc + curr.riskScore, 0) / sensors.length);
    }

    const riskClass = classifyRisk(baseScore);
    const trend = baseScore > 50 ? 'Increasing' : 'Stable';
    const confidence = baseScore > 70 ? 91 : 94;

    return { overallRisk: baseScore, overallRiskClass: riskClass, overallRiskTrend: trend as 'Increasing' | 'Stable' | 'Decreasing', aiConfidence: confidence };
  };

  const { overallRisk, overallRiskClass, overallRiskTrend, aiConfidence } = calculateOverallStats();

  // Authentication
  const login = (u: string, p: string) => {
    if (u === 'admin' && p === 'admin123') {
      setIsAuthenticated(true);
      setActiveTab('dashboard');
      addToast('Authentication Successful', 'Logged in as Safety Admin.', 'success');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    addToast('Logged Out', 'Session terminated successfully.', 'info');
  };

  // Scenario Trigger Function (Very Important for SIH Demo Presentation)
  const triggerScenario = (scenario: ScenarioType) => {
    setActiveScenario(scenario);

    if (scenario === 'NORMAL') {
      setIsOffline(false);
      setWeather({
        rainfall: 2.4,
        temperature: 28,
        humidity: 62,
        soilMoisture: 44,
        windSpeed: 8.5,
        pressure: 1012.0,
        weatherInfluence: 'LOW',
        rawDisplacement: 1.8,
        expectedWeatherResponse: 0.4,
        adjustedMovement: 1.4,
        compensationPercentage: 22.2,
        lastUpdated: 'Just now',
      });

      setSensors(prev => prev.map(s => {
        const disp = +(1.2 + (Math.random() * 0.8)).toFixed(2);
        const tilt = +(0.3 + (Math.random() * 0.4)).toFixed(2);
        const crack = +(0.1 + (Math.random() * 0.2)).toFixed(2);
        const vib = +(0.15 + (Math.random() * 0.08)).toFixed(2);
        const score = Math.round(18 + Math.random() * 10);
        return {
          ...s,
          displacement: disp,
          tilt: tilt,
          crack: crack,
          vibration: vib,
          riskScore: score,
          risk: 'SAFE',
          status: 'ONLINE',
          battery: s.battery === 0 ? 90 : s.battery,
          history: generateSensorHistory(disp, tilt, crack, score),
        };
      }));

      setZones(prev => prev.map(z => ({
        ...z,
        riskLevel: 'SAFE',
        riskScore: Math.round(20 + Math.random() * 10),
        recommendedAction: 'Standard routine automated monitoring cycle.',
      })));

      setSystemHealth(prev => ({
        ...prev,
        internet: 'Online',
        cloudSync: 98,
        pendingRecords: 0,
        sensorNetwork: 'Healthy (24/24)',
      }));

      addToast('Scenario: NORMAL', 'All 24 sensor nodes reporting nominal strata readings (Risk 24%).', 'success');
    }

    else if (scenario === 'HEAVY_RAIN') {
      setIsOffline(false);
      setWeather({
        rainfall: 35.0,
        temperature: 26,
        humidity: 88,
        soilMoisture: 78,
        windSpeed: 24.0,
        pressure: 998.2,
        weatherInfluence: 'HIGH',
        rawDisplacement: 4.8,
        expectedWeatherResponse: 3.6,
        adjustedMovement: 1.2,
        compensationPercentage: 75.0,
        lastUpdated: 'Just now',
      });

      setSensors(prev => prev.map(s => {
        const isB7 = s.panel.includes('B7');
        const disp = +(2.8 + (isB7 ? 1.8 : 0.8)).toFixed(2);
        const tilt = +(0.8 + (Math.random() * 0.3)).toFixed(2);
        const crack = +(0.4 + (Math.random() * 0.3)).toFixed(2);
        const score = isB7 ? 42 : Math.round(30 + Math.random() * 10);
        return {
          ...s,
          rainfall: 35.0,
          soilMoisture: 78,
          humidity: 88,
          displacement: disp,
          tilt: tilt,
          crack: crack,
          riskScore: score,
          risk: classifyRisk(score),
          status: 'ONLINE',
          history: generateSensorHistory(disp, tilt, crack, score),
        };
      }));

      setZones(prev => prev.map(z => ({
        ...z,
        riskLevel: z.code.includes('B7') ? 'MONITOR' : 'SAFE',
        riskScore: z.code.includes('B7') ? 42 : 28,
        recommendedAction: 'Monitor rain runoff and surface drainage. Hydro-elastic compensation active.',
      })));

      addToast('Scenario: HEAVY RAIN (35 mm/hr)', 'Weather compensation active: Hydro-elastic expansion filtered by AI model.', 'warning');
    }

    else if (scenario === 'LOCALIZED_SUBSIDENCE') {
      setIsOffline(false);
      setWeather({
        rainfall: 18.4,
        temperature: 31,
        humidity: 78,
        soilMoisture: 62,
        windSpeed: 14.2,
        pressure: 1008.5,
        weatherInfluence: 'MEDIUM',
        rawDisplacement: 12.4,
        expectedWeatherResponse: 2.4,
        adjustedMovement: 10.0,
        compensationPercentage: 19.4,
        lastUpdated: 'Just now',
      });

      setSensors(prev => prev.map(s => {
        if (s.id === 'SN-03') {
          return {
            ...s,
            displacement: 12.4,
            tilt: 3.1,
            vibration: 0.82,
            crack: 2.8,
            riskScore: 84,
            risk: 'CRITICAL',
            status: 'ONLINE',
            history: generateSensorHistory(12.4, 3.1, 2.8, 84),
          };
        }
        if (s.id === 'SN-04') {
          return {
            ...s,
            displacement: 11.2,
            tilt: 2.8,
            vibration: 0.76,
            crack: 2.5,
            riskScore: 78,
            risk: 'CRITICAL',
            status: 'ONLINE',
            history: generateSensorHistory(11.2, 2.8, 2.5, 78),
          };
        }
        if (s.id === 'SN-05') {
          return {
            ...s,
            displacement: 8.6,
            tilt: 2.2,
            vibration: 0.61,
            crack: 1.9,
            riskScore: 68,
            risk: 'WARNING',
            status: 'ONLINE',
            history: generateSensorHistory(8.6, 2.2, 1.9, 68),
          };
        }
        if (s.id === 'SN-10' || s.id === 'SN-11') {
          return {
            ...s,
            displacement: 6.8,
            tilt: 1.8,
            vibration: 0.50,
            crack: 1.4,
            riskScore: 58,
            risk: 'WARNING',
            status: 'ONLINE',
            history: generateSensorHistory(6.8, 1.8, 1.4, 58),
          };
        }
        return s;
      }));

      setZones(prev => prev.map(z => {
        if (z.code === 'B7-E') {
          return {
            ...z,
            riskLevel: 'CRITICAL',
            riskScore: 84,
            recommendedAction: 'Immediate field inspection and geotechnical strata survey recommended.',
          };
        }
        if (z.code === 'B7-C') {
          return {
            ...z,
            riskLevel: 'WARNING',
            riskScore: 58,
            recommendedAction: 'Increase telemetry sampling rate to 10s and monitor tell-tales.',
          };
        }
        return z;
      }));

      // Add a fresh critical alert
      const newAlert: AlertItem = {
        id: 'ALT-' + Math.floor(1050 + Math.random() * 50),
        severity: 'CRITICAL',
        title: 'Potential subsidence pattern detected in Panel B7 East',
        location: 'Panel B7 East (Seam IV)',
        nodeId: 'SN-03',
        riskScore: 84,
        confidence: 92,
        detectedFactors: [
          'Displacement increase (12.4mm / +43% in 30m)',
          'Tilt anomaly detected (3.1°)',
          'Crack growth rate (2.8 mm/day)',
          'Multi-node correlation between SN-03, SN-04, SN-05 (92%)'
        ],
        timestamp: 'Just now',
        status: 'ACTIVE',
        actionRecommended: 'Immediate physical inspection of underground support pillars and surface crack profiling.',
      };

      setAlerts(prev => [newAlert, ...prev.filter(a => a.id !== newAlert.id)]);
      addToast('CRITICAL SUBSIDENCE ALERT', 'Potential subsidence pattern detected in Panel B7 East (Risk: 84%).', 'error');
    }

    else if (scenario === 'SENSOR_FAILURE') {
      setSensors(prev => prev.map(s => {
        if (s.id === 'SN-08') {
          return {
            ...s,
            status: 'OFFLINE',
            battery: 0,
            signal: -120,
            lastUpdate: '4 min ago',
            risk: 'MONITOR',
          };
        }
        return s;
      }));

      setSystemHealth(prev => ({
        ...prev,
        sensorNetwork: 'Partial (23/24)',
      }));

      const failureAlert: AlertItem = {
        id: 'ALT-' + Math.floor(1050 + Math.random() * 50),
        severity: 'WARNING',
        title: 'Sensor node SN-08 telemetry lost (Battery 0%)',
        location: 'Panel B5 (Node SN-08)',
        nodeId: 'SN-08',
        riskScore: 48,
        confidence: 99,
        detectedFactors: ['Zero voltage telemetry', 'Missed 8 consecutive LoRa ping frames', 'Last packet 4 minutes ago'],
        timestamp: 'Just now',
        status: 'ACTIVE',
        actionRecommended: 'Dispatch technician to inspect solar charging circuit and replace 18650 LiFePO4 cell.',
      };

      setAlerts(prev => [failureAlert, ...prev]);
      addToast('Sensor Node Failure', 'SN-08 reported 0% battery and went offline in Panel B5.', 'warning');
    }

    else if (scenario === 'NETWORK_OUTAGE') {
      setIsOffline(true);
      setPendingSyncCount(18);
      setSystemHealth(prev => ({
        ...prev,
        internet: 'Offline',
        cloudSync: 0,
        pendingRecords: 18,
      }));
      addToast('Network Outage Simulated', 'Cloud sync paused. Edge LoRa monitoring continues uninterrupted locally.', 'error');
    }
  };

  // Toggle offline manually
  const toggleOfflineMode = () => {
    if (isOffline) {
      restoreNetworkAndSync();
    } else {
      setIsOffline(true);
      setPendingSyncCount(18);
      setSystemHealth(prev => ({
        ...prev,
        internet: 'Offline',
        cloudSync: 0,
        pendingRecords: 18,
      }));
      addToast('Offline Mode Activated', 'System operating in autonomous local edge mode.', 'warning');
    }
  };

  // Restore Network & Sync records
  const restoreNetworkAndSync = () => {
    setSyncStatus('SYNCING');
    addToast('Network Restored', 'Syncing 18 queued edge packets to central repository...', 'info');

    setTimeout(() => {
      setIsOffline(false);
      setPendingSyncCount(0);
      setSyncStatus('SYNCED');
      setSystemHealth(prev => ({
        ...prev,
        internet: 'Online',
        cloudSync: 100,
        pendingRecords: 0,
      }));
      addToast('Synchronization Complete', 'All 18 cached sensor frames successfully synced.', 'success');

      setTimeout(() => {
        setSyncStatus('IDLE');
      }, 3000);
    }, 2000);
  };

  // Alert Actions
  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'ACKNOWLEDGED' } : a));
    addToast('Alert Acknowledged', `Alert ${id} acknowledged by ${user.name}.`, 'info');
  };

  const escalateAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'ESCALATED' } : a));
    addToast('Alert Escalated', `Alert ${id} escalated to Chief Strata Safety Directorate.`, 'warning');
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'RESOLVED', resolvedAt: 'Just now' } : a));
    addToast('Alert Resolved', `Alert ${id} marked as resolved following geotechnical verification.`, 'success');
  };

  const addAlert = (alertData: Omit<AlertItem, 'id' | 'timestamp'>) => {
    const newAlert: AlertItem = {
      ...alertData,
      id: 'ALT-' + Math.floor(1050 + Math.random() * 100),
      timestamp: 'Just now',
    };
    setAlerts(prev => [newAlert, ...prev]);
    addToast('New Alert Logged', newAlert.title, newAlert.severity === 'CRITICAL' ? 'error' : 'warning');
  };

  // Generate Report
  const generateNewReport = (customData: Partial<InspectionReport>): InspectionReport => {
    const report: InspectionReport = {
      id: `RPT-2026-${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${String(reports.length + 1).padStart(2, '0')}`,
      title: customData.title || `Mine Subsidence & Strata Risk Assessment - ${customData.panel || 'Panel B-07'}`,
      mineName: mineInfo.name,
      panel: customData.panel || 'Panel B7 East (Seam IV)',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      riskLevel: customData.riskLevel || overallRiskClass,
      riskScore: customData.riskScore || overallRisk,
      confidence: customData.confidence || aiConfidence,
      criticalNodesCount: customData.criticalNodesCount || sensors.filter(s => s.risk === 'CRITICAL').length,
      weatherCondition: customData.weatherCondition || `Rainfall ${weather.rainfall} mm/hr, Moisture ${weather.soilMoisture}%`,
      status: 'Generated & Pending Signature',
      summary: customData.summary || `Automated spatio-temporal AI inspection report generated for ${customData.panel || 'Panel B-07'}. Risk evaluated at ${overallRisk}% with ${aiConfidence}% confidence based on 24-node solar LoRa array telemetry.`,
      findings: customData.findings || [
        `Displacement peak measured on affected nodes with ${weather.weatherInfluence} weather influence.`,
        `Net weather-compensated movement equals ${weather.adjustedMovement} mm.`,
        `Spatial correlation between adjacent LoRa sensor clusters is ${(aiConfidence * 0.98).toFixed(1)}%.`
      ],
      recommendations: customData.recommendations || [
        'Deploy designated strata inspection crew to inspect roof bolts and standing props.',
        'Calibrate crack displacement tell-tales along seam boundary.',
        'Maintain continuous automated LoRa edge telemetry.'
      ],
      author: `${user.name} (${user.role})`,
    };

    setReports(prev => [report, ...prev]);
    addToast('Report Generated', `Inspection document ${report.id} generated ready for download.`, 'success');
    return report;
  };

  // Live 3-second Ticker (Simulates live industrial sensor updates without turning everything critical)
  useEffect(() => {
    if (!isLiveTickerActive) return;

    const interval = setInterval(() => {
      setSensors(prev => prev.map(s => {
        if (s.status === 'OFFLINE') return s;

        // Subtle realistic telemetry noise (+-0.02mm, +-0.01°)
        const noiseDisp = (Math.random() - 0.48) * 0.04;
        const noiseTilt = (Math.random() - 0.48) * 0.02;
        const newDisp = Math.max(0.2, +(s.displacement + (s.risk === 'CRITICAL' ? 0.02 : noiseDisp)).toFixed(2));
        const newTilt = Math.max(0.1, +(s.tilt + (s.risk === 'CRITICAL' ? 0.01 : noiseTilt)).toFixed(2));
        const newCrack = Math.max(0.1, +(s.crack + (s.risk === 'CRITICAL' ? 0.01 : 0)).toFixed(2));

        // Re-evaluate risk with current weather & AI weights
        const correlatedNeighbors = s.neighbors.filter(nId => {
          const n = prev.find(p => p.id === nId);
          return n && (n.risk === 'CRITICAL' || n.risk === 'WARNING');
        }).length;

        const newScore = s.risk === 'CRITICAL' 
          ? Math.min(96, Math.max(75, calculateNodeRisk({ displacement: newDisp, tilt: newTilt, crack: newCrack, vibration: s.vibration }, weather, aiWeights, correlatedNeighbors)))
          : s.risk === 'WARNING'
          ? Math.min(70, Math.max(52, calculateNodeRisk({ displacement: newDisp, tilt: newTilt, crack: newCrack, vibration: s.vibration }, weather, aiWeights, correlatedNeighbors)))
          : Math.min(48, Math.max(16, s.riskScore + Math.round((Math.random() - 0.5) * 2)));

        return {
          ...s,
          displacement: newDisp,
          tilt: newTilt,
          crack: newCrack,
          riskScore: newScore,
          risk: classifyRisk(newScore),
          lastUpdate: `${Math.floor(2 + Math.random() * 15)} sec ago`,
        };
      }));
    }, 3500);

    return () => clearInterval(interval);
  }, [isLiveTickerActive, weather, aiWeights]);

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        isAuthenticated,
        login,
        logout,
        user,
        mineInfo,
        sensors,
        weather,
        alerts,
        zones,
        reports,
        systemHealth,
        overallRisk,
        overallRiskClass,
        overallRiskTrend,
        aiConfidence,
        selectedNode,
        setSelectedNode,
        selectedZone,
        setSelectedZone,
        activeScenario,
        triggerScenario,
        isLiveTickerActive,
        setIsLiveTickerActive,
        isOffline,
        pendingSyncCount,
        syncStatus,
        restoreNetworkAndSync,
        toggleOfflineMode,
        acknowledgeAlert,
        escalateAlert,
        resolveAlert,
        addAlert,
        generateNewReport,
        toasts,
        addToast,
        removeToast,
        aiWeights,
        setAiWeights,
        thresholds,
        setThresholds,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
