"use client";

import React, { createContext, useContext, useState } from 'react';

export type TaskStatus = 'To Do' | 'In Progress' | 'Review' | 'Done';

export interface Task {
  id: number;
  text: string;
  status: TaskStatus | string;
  progress: number;
  startDate?: string;
  targetDate?: string;
  actualEndDate?: string;
}

export type Severity = 'Low' | 'Medium' | 'High';
export type SnagStatus = 'Open' | 'In Progress' | 'Resolved';

export type QCItemType = 'Defect' | 'Approval';

export interface QCItem {
  id: number;
  description: string;
  location: string;
  severity: Severity;
  status: SnagStatus;
  assignee: string;
  dateReported: string;
  type: QCItemType;
  photoUrl?: string;
  beforePhotoUrl?: string;
  afterPhotoUrl?: string;
}

export type LaborCategory = 'Skilled' | 'Unskilled' | 'Operator' | 'Supervisor';

export interface Labor {
  id: number;
  name: string;
  category: LaborCategory;
  trade: string;
  status: 'Active' | 'Absent';
  shift: 'Day' | 'Night';
  dailyWage: number;
  daysWorked: number;
  totalPaid: number;
}

export const initialQCItems: QCItem[] = [
  { id: 1, type: 'Defect', description: 'Honeycombing in Column C12', location: 'Level B1, Grid A-4', severity: 'High', status: 'Resolved', assignee: 'Arjun P.', dateReported: '2026-06-20', beforePhotoUrl: '/defect_before_1782379203837.png', afterPhotoUrl: '/defect_after_1782379235914.png' },
  { id: 2, type: 'Defect', description: 'Water seepage near lift pit', location: 'Level B1, Lift Core', severity: 'High', status: 'In Progress', assignee: 'Rahul K.', dateReported: '2026-06-22', beforePhotoUrl: '/defect_before_1782379203837.png' },
  { id: 3, type: 'Approval', description: 'Rebar Inspection for Raft', location: 'Level B1', severity: 'Low', status: 'Resolved', assignee: 'Vikram S.', dateReported: '2026-06-18', photoUrl: '/approval_rebar_1782379250588.png' },
];

export const initialLabors: Labor[] = [
  { id: 1, name: 'Ram Singh', category: 'Skilled', trade: 'Mason', status: 'Active', shift: 'Day', dailyWage: 800, daysWorked: 24, totalPaid: 15000 },
  { id: 2, name: 'Ali Khan', category: 'Operator', trade: 'Crane Operator', status: 'Active', shift: 'Day', dailyWage: 1200, daysWorked: 22, totalPaid: 20000 },
  { id: 3, name: 'Manoj Kumar', category: 'Unskilled', trade: 'Helper', status: 'Absent', shift: 'Day', dailyWage: 500, daysWorked: 18, totalPaid: 5000 },
  { id: 4, name: 'David Raj', category: 'Skilled', trade: 'Electrician', status: 'Active', shift: 'Day', dailyWage: 900, daysWorked: 25, totalPaid: 18000 },
  { id: 5, name: 'Sunil Sharma', category: 'Supervisor', trade: 'Site Supervisor', status: 'Active', shift: 'Day', dailyWage: 1500, daysWorked: 26, totalPaid: 30000 },
  { id: 6, name: 'Karthik', category: 'Skilled', trade: 'Carpenter', status: 'Active', shift: 'Day', dailyWage: 850, daysWorked: 20, totalPaid: 10000 },
  { id: 7, name: 'Muthu', category: 'Unskilled', trade: 'Helper', status: 'Active', shift: 'Night', dailyWage: 600, daysWorked: 25, totalPaid: 12000 },
];

export interface Equipment {
  id: number;
  name: string;
  type: string;
  status: 'Active' | 'Idle' | 'Maintenance';
  location: string;
  operator: string;
}

export const initialEquipment: Equipment[] = [
  { id: 1, name: 'Tower Crane TC-1', type: 'Crane', status: 'Active', location: 'Core A', operator: 'Ali Khan' },
  { id: 2, name: 'Excavator EX-04', type: 'Earthmoving', status: 'Maintenance', location: 'Zone B', operator: 'Pending' },
  { id: 3, name: 'Concrete Pump CP-2', type: 'Pumping', status: 'Idle', location: 'Zone C', operator: 'Kumar' },
  { id: 4, name: 'Forklift FL-1', type: 'Material Handling', status: 'Active', location: 'Storage A', operator: 'Ramesh' },
];

export interface SafetyIncident {
  id: number;
  date: string;
  type: 'Near Miss' | 'Minor Injury' | 'Major Injury' | 'Hazard';
  severity: Severity;
  description: string;
  status: 'Open' | 'Investigating' | 'Closed';
}

export const initialSafetyIncidents: SafetyIncident[] = [
  { id: 1, date: '2026-06-24', type: 'Near Miss', severity: 'High', description: 'Dropped object from scaffolding on Level 2', status: 'Investigating' },
  { id: 2, date: '2026-06-20', type: 'Minor Injury', severity: 'Low', description: 'Worker tripped over loose cables in Zone B', status: 'Closed' },
  { id: 3, date: '2026-06-25', type: 'Hazard', severity: 'Medium', description: 'Missing edge protection near lift shaft Level 4', status: 'Open' },
];

export interface SafetyInspection {
  id: string;
  date: string;
  inspector: string;
  zone: string;
  status: 'Passed' | 'Failed';
  notes?: string;
}

export const initialSafetyInspections: SafetyInspection[] = [
  { id: 'insp-1', date: '2026-06-25', inspector: 'Arjun Prakash', zone: 'Zone A PPE Check', status: 'Passed' },
  { id: 'insp-2', date: '2026-06-25', inspector: 'Vikram Singh', zone: 'Scaffolding Level 4', status: 'Failed', notes: 'Missing toe boards on north side' },
];

export interface AppDocument {
  id: number;
  name: string;
  type: string; // pdf, dwg, docx
  category: string; // Blueprints, RFIs, Permits, Contracts
  size: string;
  uploadDate: string;
  uploadedBy: string;
}

export const initialDocuments: AppDocument[] = [
  { id: 1, name: 'Foundation_Plan_v2.dwg', type: 'dwg', category: 'Blueprints', size: '14.2 MB', uploadDate: '2026-06-10', uploadedBy: 'Arjun P.' },
  { id: 2, name: 'Structural_Approval.pdf', type: 'pdf', category: 'Permits', size: '2.4 MB', uploadDate: '2026-06-12', uploadedBy: 'Vikram S.' },
  { id: 3, name: 'RFI_042_Column_Specs.pdf', type: 'pdf', category: 'RFIs', size: '1.1 MB', uploadDate: '2026-06-22', uploadedBy: 'Rahul K.' },
  { id: 4, name: 'Subcontractor_Agreement.docx', type: 'docx', category: 'Contracts', size: '4.5 MB', uploadDate: '2026-05-15', uploadedBy: 'Finance Dept' },
  { id: 5, name: 'Electrical_Layout_L1.dwg', type: 'dwg', category: 'Blueprints', size: '8.7 MB', uploadDate: '2026-06-18', uploadedBy: 'David Raj' },
];

export interface Site {
  id: string;
  name: string;
  location: string;
}

export const initialSites: Site[] = [
  { id: 'site-1', name: 'Cyber City Block A', location: 'Bengaluru' },
  { id: 'site-2', name: 'Downtown Metro Station', location: 'Mumbai' },
  { id: 'site-3', name: 'Tech Park Phase 2', location: 'Hyderabad' },
];

export interface DailyReport {
  id: number;
  date: string;
  supervisor: string;
  activities: string;
  status: 'Pending Approval' | 'Approved' | 'Rejected';
  photoUrl?: string;
  taskId?: number;
  inventoryUsage?: { itemId: string, qty: number };
}

export const initialDailyReports: DailyReport[] = [
  { id: 1, date: '2026-06-24', supervisor: 'Sunil Sharma', activities: 'Completed column casting for Level 1 grid A-C. Received 10 tons of TMT steel.', status: 'Approved', photoUrl: 'true' },
  { id: 2, date: '2026-06-25', supervisor: 'Sunil Sharma', activities: 'Started shuttering for Level 2 slab. Rain delayed work by 2 hours in the afternoon.', status: 'Pending Approval', photoUrl: 'true' },
];

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minThreshold: number;
  lastRestocked: string;
}

export const initialInventory: InventoryItem[] = [
  { id: 'inv-1', name: 'Portland Cement (OPC 53)', category: 'Materials', quantity: 450, unit: 'Bags', minThreshold: 500, lastRestocked: '2026-06-20' },
  { id: 'inv-2', name: 'TMT Steel Bars (12mm)', category: 'Materials', quantity: 12000, unit: 'kg', minThreshold: 5000, lastRestocked: '2026-06-22' },
  { id: 'inv-3', name: 'River Sand', category: 'Materials', quantity: 80, unit: 'Tons', minThreshold: 20, lastRestocked: '2026-06-18' },
  { id: 'inv-4', name: 'Safety Helmets', category: 'PPE', quantity: 45, unit: 'Units', minThreshold: 50, lastRestocked: '2026-05-10' },
  { id: 'inv-5', name: 'Diesel', category: 'Fuel', quantity: 200, unit: 'Liters', minThreshold: 500, lastRestocked: '2026-06-24' },
];

export interface Bill {
  id: string;
  date: string;
  phaseId: number;
  totalAmount: string;
  status: 'Draft' | 'Generated' | 'Paid';
}

export const initialBills: Bill[] = [
  { id: 'RA-001', date: '2026-05-15', phaseId: 1, totalAmount: '₹ 1,30,50,000', status: 'Paid' },
  { id: 'RA-002', date: '2026-06-10', phaseId: 2, totalAmount: '₹ 1,95,20,500', status: 'Generated' },
];

export interface AppNotification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'alert';
  timestamp: string;
  isRead: boolean;
}

export const initialNotifications: AppNotification[] = [
  { id: 'notif-1', message: 'Project timeline updated by Admin', type: 'info', timestamp: new Date().toISOString(), isRead: false },
];

export interface PhaseData {
  id: number;
  label: string;
  levelName: string;
  elevation: string;
  slabThickness: string;
  concrete: string;
  area: string;
  tasks: Task[];
  financials: any;
}

export const initialPhasesData: PhaseData[] = [
  { 
    id: 1, 
    label: 'Foundation', 
    levelName: 'LEVEL B1',
    elevation: '-3.50 m',
    slabThickness: '300 mm',
    concrete: 'M40',
    area: '2,800 m²',
    tasks: [
      { id: 11, text: 'Excavation & Backfilling', status: 'Done', progress: 100, startDate: '2026-05-01', targetDate: '2026-05-15', actualEndDate: '2026-05-18' },
      { id: 12, text: 'Raft Foundation Pouring', status: 'Done', progress: 100, startDate: '2026-05-16', targetDate: '2026-05-25', actualEndDate: '2026-05-24' }
    ],
    financials: {
      estimatedCost: '₹ 1,25,00,000',
      committedCost: '₹ 1,30,50,000',
      budgetUsage: 104.4,
      totalAmount: '₹ 1,30,50,000',
      boqItems: [
        { name: 'Earthwork Excavation', qty: '4,245.00', unit: 'm³', rate: '350.00', amount: '14,85,750' },
        { name: 'PCC (M10)', qty: '445.00', unit: 'm³', rate: '6,250.00', amount: '27,81,250' },
        { name: 'RCC (M40) Raft', qty: '812.40', unit: 'm³', rate: '9,750.00', amount: '79,20,900' },
        { name: 'Reinforcement Steel', qty: '135.60', unit: 'ton', rate: '63,500.00', amount: '86,10,600' }
      ]
    }
  },
  { 
    id: 2, 
    label: 'Sub-structure', 
    levelName: 'LEVEL G',
    elevation: '0.00 m',
    slabThickness: '200 mm',
    concrete: 'M30',
    area: '2,600 m²',
    tasks: [
      { id: 21, text: 'Retaining Walls', status: 'Review', progress: 90, startDate: '2026-06-01', targetDate: '2026-06-15' },
      { id: 22, text: 'Ground Floor Slab', status: 'Done', progress: 100, startDate: '2026-06-16', targetDate: '2026-06-20', actualEndDate: '2026-06-20' }
    ],
    financials: {
      estimatedCost: '₹ 2,10,45,000',
      committedCost: '₹ 1,95,20,500',
      budgetUsage: 92.7,
      totalAmount: '₹ 1,95,20,500',
      boqItems: [
        { name: 'RCC (M30) Walls', qty: '612.40', unit: 'm³', rate: '9,050.00', amount: '55,42,220' },
        { name: 'Reinforcement Steel', qty: '110.60', unit: 'ton', rate: '63,500.00', amount: '70,23,100' },
        { name: 'Formwork', qty: '3,980.00', unit: 'm²', rate: '650.00', amount: '25,87,000' },
        { name: 'Waterproofing', qty: '2,600.00', unit: 'm²', rate: '450.00', amount: '11,70,000' }
      ]
    }
  },
  { 
    id: 3, 
    label: 'Super-structure', 
    levelName: 'LEVEL 03',
    elevation: '+10.20 m',
    slabThickness: '150 mm',
    concrete: 'M25',
    area: '2,450 m²',
    tasks: [
      { id: 31, text: 'Column Casting – Level 3', status: 'In Progress', progress: 70, startDate: '2026-06-21', targetDate: '2026-06-28' },
      { id: 32, text: 'Slab Shuttering – Level 3', status: 'In Progress', progress: 45, startDate: '2026-06-23', targetDate: '2026-06-30' },
      { id: 33, text: 'Beam Reinforcement', status: 'To Do', progress: 0, startDate: '2026-06-26', targetDate: '2026-07-02' }
    ],
    financials: {
      estimatedCost: '₹ 8,76,45,320',
      committedCost: '₹ 6,34,21,500',
      budgetUsage: 72.3,
      totalAmount: '₹ 1,08,30,100',
      boqItems: [
        { name: 'PCC (M10)', qty: '245.00', unit: 'm³', rate: '6,250.00', amount: '15,31,250' },
        { name: 'RCC (M25)', qty: '512.40', unit: 'm³', rate: '8,750.00', amount: '44,89,000' },
        { name: 'Reinforcement Steel', qty: '48.60', unit: 'ton', rate: '63,500.00', amount: '30,87,100' },
        { name: 'Formwork', qty: '1,980.00', unit: 'm²', rate: '650.00', amount: '12,87,000' }
      ]
    }
  },
  { 
    id: 4, 
    label: 'MEP Rough-in', 
    levelName: 'LEVEL 04',
    elevation: '+13.60 m',
    slabThickness: '150 mm',
    concrete: 'M25',
    area: '2,450 m²',
    tasks: [
      { id: 41, text: 'HVAC Ducting', status: 'To Do', progress: 0, startDate: '2026-07-05', targetDate: '2026-07-20' },
      { id: 42, text: 'Electrical Conduits', status: 'To Do', progress: 0, startDate: '2026-07-10', targetDate: '2026-07-25' }
    ],
    financials: {
      estimatedCost: '₹ 4,50,00,000',
      committedCost: '₹ 1,12,50,000',
      budgetUsage: 25.0,
      totalAmount: '₹ 1,12,50,000',
      boqItems: [
        { name: 'HVAC Ducts (GI)', qty: '1,200.00', unit: 'sqm', rate: '1,150.00', amount: '13,80,000' },
        { name: 'PVC Conduits 25mm', qty: '5,000.00', unit: 'rm', rate: '45.00', amount: '2,25,000' },
        { name: 'Copper Cables 4sqmm', qty: '3,000.00', unit: 'rm', rate: '120.00', amount: '3,60,000' },
        { name: 'Fire Sprinkler Pipes', qty: '800.00', unit: 'rm', rate: '850.00', amount: '6,80,000' }
      ]
    }
  },
  { 
    id: 5, 
    label: 'Finishes', 
    levelName: 'LEVEL 05',
    elevation: '+17.00 m',
    slabThickness: '150 mm',
    concrete: 'M25',
    area: '2,450 m²',
    tasks: [
      { id: 51, text: 'Plastering', status: 'To Do', progress: 0, startDate: '2026-08-01', targetDate: '2026-08-15' },
      { id: 52, text: 'Flooring', status: 'To Do', progress: 0, startDate: '2026-08-10', targetDate: '2026-08-25' }
    ],
    financials: {
      estimatedCost: '₹ 3,20,00,000',
      committedCost: '₹ 45,00,000',
      budgetUsage: 14.0,
      totalAmount: '₹ 45,00,000',
      boqItems: [
        { name: 'Internal Plaster', qty: '8,500.00', unit: 'sqm', rate: '250.00', amount: '21,25,000' },
        { name: 'Vitrified Tiles', qty: '2,400.00', unit: 'sqm', rate: '1,200.00', amount: '28,80,000' },
        { name: 'Gypsum False Ceiling', qty: '2,200.00', unit: 'sqm', rate: '850.00', amount: '18,70,000' },
        { name: 'Primer & Paint', qty: '8,500.00', unit: 'sqm', rate: '180.00', amount: '15,30,000' }
      ]
    }
  },
  { 
    id: 6, 
    label: 'Handover', 
    levelName: 'ROOF',
    elevation: '+20.40 m',
    slabThickness: '120 mm',
    concrete: 'M20',
    area: '2,450 m²',
    tasks: [
      { id: 61, text: 'Final Inspection', status: 'To Do', progress: 0, startDate: '2026-09-01', targetDate: '2026-09-05' },
      { id: 62, text: 'Client Walkthrough', status: 'To Do', progress: 0, startDate: '2026-09-06', targetDate: '2026-09-10' }
    ],
    financials: {
      estimatedCost: '₹ 50,00,000',
      committedCost: '₹ 0',
      budgetUsage: 0.0,
      totalAmount: '₹ 0',
      boqItems: [
        { name: 'Roof Waterproofing', qty: '2,450.00', unit: 'sqm', rate: '650.00', amount: '15,92,500' },
        { name: 'Solar Panel Mounts', qty: '1.00', unit: 'LS', rate: '5,00,000.00', amount: '5,00,000' },
        { name: 'Site Cleanup', qty: '1.00', unit: 'LS', rate: '2,50,000.00', amount: '2,50,000' }
      ]
    }
  },
];

interface AppContextType {
  phases: PhaseData[];
  setPhases: React.Dispatch<React.SetStateAction<PhaseData[]>>;
  activePhaseIndex: number;
  setActivePhaseIndex: (index: number) => void;
  activePhaseData: PhaseData;
  activeModule: string;
  setActiveModule: (module: string) => void;
  updateTaskStatus: (taskId: number, newStatus: TaskStatus) => void;
  completeTaskFromReport: (taskId: number) => void;
  isModelGenerated: boolean;
  setIsModelGenerated: (val: boolean) => void;
  addBoqItem: (phaseId: number, item: any) => void;
  qcItems: QCItem[];
  setQcItems: React.Dispatch<React.SetStateAction<QCItem[]>>;
  labors: Labor[];
  setLabors: React.Dispatch<React.SetStateAction<Labor[]>>;
  processLaborPayment: (laborId: number, amount: number) => void;
  equipment: Equipment[];
  setEquipment: React.Dispatch<React.SetStateAction<Equipment[]>>;
  safetyIncidents: SafetyIncident[];
  setSafetyIncidents: React.Dispatch<React.SetStateAction<SafetyIncident[]>>;
  safetyInspections: SafetyInspection[];
  setSafetyInspections: React.Dispatch<React.SetStateAction<SafetyInspection[]>>;
  addSafetyInspection: (inspection: Omit<SafetyInspection, 'id'>) => void;
  documents: AppDocument[];
  setDocuments: React.Dispatch<React.SetStateAction<AppDocument[]>>;
  sites: Site[];
  activeSiteId: string;
  setActiveSiteId: React.Dispatch<React.SetStateAction<string>>;
  dailyReports: DailyReport[];
  setDailyReports: React.Dispatch<React.SetStateAction<DailyReport[]>>;
  inventoryItems: InventoryItem[];
  setInventoryItems: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  updateInventoryItem: (itemId: string, changeAmount: number) => void;
  bills: Bill[];
  setBills: React.Dispatch<React.SetStateAction<Bill[]>>;
  generateBill: (phaseId: number, amount: string) => void;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  addNotification: (message: string, type: 'info' | 'success' | 'alert') => void;
  markNotificationsAsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isDbLoaded, setIsDbLoaded] = useState(false);
  const [phases, setPhases] = useState<PhaseData[]>(initialPhasesData);
  const [activePhaseIndex, setActivePhaseIndex] = useState(2); // Default to index 2 (Super-structure)
  const [activeModule, setActiveModule] = useState('BIM');
  const [isModelGenerated, setIsModelGenerated] = useState(false);
  const [qcItems, setQcItems] = useState<QCItem[]>(initialQCItems);
  const [labors, setLabors] = useState<Labor[]>(initialLabors);
  const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);
  const [safetyIncidents, setSafetyIncidents] = useState<SafetyIncident[]>(initialSafetyIncidents);
  const [safetyInspections, setSafetyInspections] = useState<SafetyInspection[]>(initialSafetyInspections);
  const [documents, setDocuments] = useState<AppDocument[]>(initialDocuments);
  const [sites] = useState<Site[]>(initialSites);
  const [activeSiteId, setActiveSiteId] = useState<string>('site-1');
  const [dailyReports, setDailyReports] = useState<DailyReport[]>(initialDailyReports);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventory);
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications);

  // Load from DB
  React.useEffect(() => {
    fetch('/api/db').then(res => res.json()).then(data => {
      if (data) {
        if (data.phases) setPhases(data.phases);
        if (data.qcItems) setQcItems(data.qcItems);
        if (data.labors) setLabors(data.labors);
        if (data.equipment) setEquipment(data.equipment);
        if (data.safetyIncidents) setSafetyIncidents(data.safetyIncidents);
        if (data.safetyInspections) setSafetyInspections(data.safetyInspections);
        if (data.documents) setDocuments(data.documents);
        if (data.dailyReports) setDailyReports(data.dailyReports);
        if (data.inventoryItems) setInventoryItems(data.inventoryItems);
        if (data.bills) setBills(data.bills);
        if (data.notifications) setNotifications(data.notifications);
      }
      setIsDbLoaded(true);
    }).catch(err => {
      console.error("Failed to load DB", err);
      setIsDbLoaded(true);
    });
  }, []);

  // Save to DB
  React.useEffect(() => {
    if (!isDbLoaded) return;
    const dbData = {
      phases, qcItems, labors, equipment, safetyIncidents, safetyInspections, documents, sites, dailyReports, inventoryItems, bills, notifications
    };
    fetch('/api/db', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dbData)
    });
  }, [phases, qcItems, labors, equipment, safetyIncidents, safetyInspections, documents, sites, dailyReports, inventoryItems, bills, notifications, isDbLoaded]);

  const generateBill = (phaseId: number, amount: string) => {
    const newBill: Bill = {
      id: `RA-00${bills.length + 1}`,
      date: new Date().toISOString().split('T')[0],
      phaseId,
      totalAmount: amount,
      status: 'Generated'
    };
    setBills([newBill, ...bills]);
  };

  const addNotification = (message: string, type: 'info' | 'success' | 'alert') => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      message,
      type,
      timestamp: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const addSafetyInspection = (inspection: Omit<SafetyInspection, 'id'>) => {
    const newInsp: SafetyInspection = {
      ...inspection,
      id: `insp-${Date.now()}`
    };
    setSafetyInspections([newInsp, ...safetyInspections]);
  };

  const addBoqItem = (phaseId: number, item: any) => {
    setPhases(prevPhases => prevPhases.map(phase => {
      if (phase.id === phaseId) {
        // Parse rate and qty to calculate new total
        const newTotal = parseFloat(item.amount.replace(/,/g, ''));
        const currentEstimated = parseFloat(phase.financials.estimatedCost.replace(/[₹\s,]/g, ''));
        const updatedEstimated = currentEstimated + newTotal;
        
        return {
          ...phase,
          financials: {
            ...phase.financials,
            estimatedCost: `₹ ${updatedEstimated.toLocaleString('en-IN')}`,
            boqItems: [...phase.financials.boqItems, item]
          }
        };
      }
      return phase;
    }));
  };

  const updateTaskStatus = (taskId: number, newStatus: TaskStatus) => {
    setPhases(prevPhases => {
      return prevPhases.map(phase => {
        const taskExists = phase.tasks.find(t => t.id === taskId);
        if (taskExists) {
          return {
            ...phase,
            tasks: phase.tasks.map(t => {
              if (t.id === taskId) {
                // Auto-update progress based on status
                let newProgress = t.progress;
                if (newStatus === 'Done') newProgress = 100;
                else if (newStatus === 'To Do') newProgress = 0;
                else if (newStatus === 'Review') newProgress = 90;
                else if (newStatus === 'In Progress' && t.progress === 0) newProgress = 10;
                
                const updateObj: any = { ...t, status: newStatus, progress: newProgress };
                if (newStatus === 'Done' && !t.actualEndDate) {
                  updateObj.actualEndDate = new Date().toISOString().split('T')[0];
                }
                return updateObj;
              }
              return t;
            })
          };
        }
        return phase;
      });
    });
  };

  const completeTaskFromReport = (taskId: number) => {
    setPhases(prevPhases => {
      return prevPhases.map(phase => {
        const taskExists = phase.tasks.find(t => t.id === taskId);
        if (taskExists) {
          return {
            ...phase,
            tasks: phase.tasks.map(t => {
              if (t.id === taskId) {
                return { 
                  ...t, 
                  status: 'Done', 
                  progress: 100,
                  actualEndDate: new Date().toISOString().split('T')[0]
                };
              }
              return t;
            })
          };
        }
        return phase;
      });
    });
  };

  const processLaborPayment = (laborId: number, amount: number) => {
    setLabors(prev => prev.map(l => 
      l.id === laborId ? { ...l, totalPaid: l.totalPaid + amount } : l
    ));
  };

  const updateInventoryItem = (itemId: string, changeAmount: number) => {
    setInventoryItems(prev => prev.map(i => 
      i.id === itemId ? { ...i, quantity: Math.max(0, i.quantity + changeAmount) } : i
    ));
  };

  return (
    <AppContext.Provider 
      value={{ 
        phases,
        setPhases,
        activePhaseIndex, 
        setActivePhaseIndex,
        activePhaseData: phases[activePhaseIndex],
        activeModule,
        setActiveModule,
        updateTaskStatus,
        completeTaskFromReport,
        isModelGenerated,
        setIsModelGenerated,
        addBoqItem,
        qcItems,
        setQcItems,
        labors,
        setLabors,
        processLaborPayment,
        equipment,
        setEquipment,
        safetyIncidents,
        setSafetyIncidents,
        safetyInspections,
        setSafetyInspections,
        addSafetyInspection,
        documents,
        setDocuments,
        sites,
        activeSiteId,
        setActiveSiteId,
        dailyReports,
        setDailyReports,
        inventoryItems,
        setInventoryItems,
        updateInventoryItem,
        bills,
        setBills,
        generateBill,
        notifications,
        setNotifications,
        addNotification,
        markNotificationsAsRead
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
