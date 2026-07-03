"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { Plus, Calculator, ChevronDown, FileText, CheckCircle2, Maximize2, Minimize2, Printer, FileDown, Receipt } from 'lucide-react';

export default function FinanceModule() {
  const { phases, addBoqItem, bills, generateBill } = useAppContext();
  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(3); // Default to Super-structure
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [itemName, setItemName] = useState('');
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('m³');
  const [rate, setRate] = useState('');

  const [viewMode, setViewMode] = useState<'list' | 'spreadsheet' | 'analysis' | 'billing'>('list');
  const [isFullScreen, setIsFullScreen] = useState(false);

  const activePhase = phases.find(p => p.id === selectedPhaseId) || phases[0];

  const handleAdd = () => {
    if (!itemName || !qty || !rate) return;
    
    const quantity = parseFloat(qty);
    const itemRate = parseFloat(rate);
    const amount = quantity * itemRate;
    
    const newItem = {
      name: itemName,
      qty: quantity.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      unit: unit,
      rate: itemRate.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      amount: amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
    };

    addBoqItem(selectedPhaseId, newItem);
    
    // Reset
    setIsAdding(false);
    setItemName('');
    setQty('');
    setRate('');
  };

  const totalAmount = activePhase.financials.boqItems.reduce((acc: number, item: any) => {
    return acc + parseFloat(item.amount.replace(/,/g, ''));
  }, 0);

  const totalProjectBudget = phases.reduce((acc, phase) => {
    return acc + phase.financials.boqItems.reduce((pAcc: number, item: any) => pAcc + parseFloat(item.amount.replace(/,/g, '')), 0);
  }, 0);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-y-auto relative z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Financials</h1>
          <p className="text-gray-400 mt-2 text-sm">Manage quantities, rates, and detailed financial analysis.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="flex items-center bg-surface border border-white/10 rounded-md p-1">
            <button 
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              BOQ List
            </button>
            <button 
              onClick={() => setViewMode('spreadsheet')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${viewMode === 'spreadsheet' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Spreadsheet
            </button>
            <button 
              onClick={() => setViewMode('analysis')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${viewMode === 'analysis' ? 'bg-accent/20 text-accent' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Analysis
            </button>
            <button 
              onClick={() => setViewMode('billing')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${viewMode === 'billing' ? 'bg-accent/20 text-accent' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <Receipt size={14} /> Billing
            </button>
          </div>

          <div className="flex items-center gap-3 bg-surface border border-white/10 rounded-md px-4 py-2">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Phase</span>
            <select 
              className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer"
              value={selectedPhaseId}
              onChange={(e) => setSelectedPhaseId(Number(e.target.value))}
            >
              {phases.map(p => (
                <option key={p.id} value={p.id} className="bg-surface text-white">{p.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8 relative z-10">
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Phase Total Cost</div>
          <div className="text-3xl font-bold text-white">₹ {totalAmount.toLocaleString('en-IN')}</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Total Project Est.</div>
          <div className="text-3xl font-bold text-white">₹ {totalProjectBudget.toLocaleString('en-IN')}</div>
        </div>
        <div className="bg-accent/10 border border-accent/20 p-6 rounded-xl backdrop-blur-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-accent uppercase tracking-widest font-semibold mb-2">Budget Status</div>
            <div className="text-3xl font-bold text-white">On Track</div>
          </div>
          <CheckCircle2 size={40} className="text-accent opacity-50" />
        </div>
      </div>

      {/* BOQ Table / Spreadsheet */}
      {viewMode === 'list' ? (
        <div className="bg-surface/20 border border-white/5 rounded-xl overflow-hidden relative z-10 flex-1 flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
            <div className="flex items-center gap-3">
              <FileText size={20} className="text-gray-400" />
              <h2 className="text-lg font-semibold text-white tracking-wide">Bill of Quantities</h2>
            </div>
            <button 
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
            >
              <Plus size={16} /> Add Item
            </button>
          </div>

          <div className="overflow-y-auto flex-1 p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                  <th className="pb-4 font-semibold w-1/3">Description</th>
                  <th className="pb-4 font-semibold text-right">Quantity</th>
                  <th className="pb-4 font-semibold text-right">Unit</th>
                  <th className="pb-4 font-semibold text-right">Rate (₹)</th>
                  <th className="pb-4 font-semibold text-right text-white">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {activePhase.financials.boqItems.map((item: any, idx: number) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 text-sm font-medium text-gray-200">{item.name}</td>
                    <td className="py-4 text-sm text-gray-400 text-right">{item.qty}</td>
                    <td className="py-4 text-sm text-gray-500 text-right">{item.unit}</td>
                    <td className="py-4 text-sm text-gray-400 text-right">{item.rate}</td>
                    <td className="py-4 text-sm font-semibold text-accent text-right">{item.amount}</td>
                  </tr>
                ))}

                <AnimatePresence>
                  {isAdding && (
                    <motion.tr 
                      initial={{ opacity: 0, backgroundColor: 'rgba(0,255,135,0.1)' }}
                      animate={{ opacity: 1, backgroundColor: 'rgba(0,255,135,0)' }}
                      exit={{ opacity: 0 }}
                    >
                      <td className="py-3">
                        <input 
                          type="text" 
                          placeholder="Item Description" 
                          className="w-full bg-surface border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-accent"
                          value={itemName}
                          onChange={e => setItemName(e.target.value)}
                          autoFocus
                        />
                      </td>
                      <td className="py-3 pl-3">
                        <input 
                          type="number" 
                          placeholder="0.00" 
                          className="w-full bg-surface border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-accent text-right"
                          value={qty}
                          onChange={e => setQty(e.target.value)}
                        />
                      </td>
                      <td className="py-3 pl-3">
                        <select 
                          className="w-full bg-surface border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-accent text-right appearance-none"
                          value={unit}
                          onChange={e => setUnit(e.target.value)}
                        >
                          <option>m³</option>
                          <option>m²</option>
                          <option>rm</option>
                          <option>ton</option>
                          <option>sqm</option>
                          <option>LS</option>
                        </select>
                      </td>
                      <td className="py-3 pl-3">
                        <input 
                          type="number" 
                          placeholder="0.00" 
                          className="w-full bg-surface border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-accent text-right"
                          value={rate}
                          onChange={e => setRate(e.target.value)}
                        />
                      </td>
                      <td className="py-3 pl-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => setIsAdding(false)} className="text-gray-500 hover:text-white px-2 py-1 text-xs">Cancel</button>
                          <button onClick={handleAdd} className="bg-accent text-black px-3 py-1.5 rounded font-semibold text-xs hover:bg-accent/80 transition-colors">Save</button>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      ) : viewMode === 'spreadsheet' ? (
        <div className={`flex flex-col bg-white border border-gray-300 rounded shadow-xl transition-all ${isFullScreen ? 'fixed inset-0 z-50' : 'flex-1 relative z-10 overflow-hidden'}`}>
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-300 bg-[#f8f9fa] text-black text-sm">
            <div className="flex items-center gap-2">
               <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/Google_Sheets_logo_%282014-2020%29.svg" alt="Google Sheets" className="w-4 h-4" />
               <span className="font-semibold text-gray-700">Google Sheets Integration</span>
            </div>
            <button 
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="text-gray-500 hover:text-black transition-colors"
            >
              {isFullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
          <div className="flex-1 w-full bg-white relative">
            <iframe 
              src="https://docs.google.com/spreadsheets/d/e/2PACX-1vQ5-Vn4X_b6A-n0x9xV-xV_b6A-n0x9xV-xV_b6/pubhtml?widget=true&headers=false"
              className="absolute inset-0 w-full h-full border-0"
              title="Google Sheets Embed"
            />
            {/* Overlay to simulate loading/readonly state if iframe fails to load the fake url */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]"></div>
          </div>
        </div>
      ) : viewMode === 'billing' ? (
        <div className="flex-1 flex flex-col gap-6 relative z-10 overflow-hidden">
          <div className="flex justify-between items-center bg-surface/20 border border-white/5 p-4 rounded-xl">
             <div>
               <h2 className="text-lg font-semibold text-white tracking-wide">RA Bills & Invoicing</h2>
               <p className="text-xs text-gray-500">Manage Running Account bills for Phase: {activePhase.label}</p>
             </div>
             <button 
                onClick={() => generateBill(activePhase.id, activePhase.financials.totalAmount)}
                className="bg-accent text-black px-4 py-2 rounded-md font-semibold text-sm hover:bg-accent/90 transition-colors"
             >
                Generate New RA Bill
             </button>
          </div>

          <div className="flex gap-6 flex-1 overflow-hidden">
            {/* Bills List */}
            <div className="w-1/3 bg-surface/20 border border-white/5 rounded-xl flex flex-col overflow-hidden">
               <div className="p-4 border-b border-white/5 bg-surface/40">
                 <h3 className="text-sm font-semibold text-white">Generated Bills</h3>
               </div>
               <div className="flex-1 overflow-y-auto p-2">
                 {bills.filter(b => b.phaseId === activePhase.id).map(bill => (
                   <div key={bill.id} className="p-4 border border-white/5 rounded-lg mb-2 bg-white/[0.02] hover:bg-white/[0.04] cursor-pointer transition-colors">
                     <div className="flex justify-between items-start mb-2">
                       <span className="text-sm font-bold text-accent">{bill.id}</span>
                       <span className={`text-[10px] px-2 py-0.5 rounded-full ${bill.status === 'Paid' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>{bill.status}</span>
                     </div>
                     <div className="text-xs text-gray-400 mb-1">Date: {bill.date}</div>
                     <div className="text-sm font-semibold text-white">{bill.totalAmount}</div>
                   </div>
                 ))}
                 {bills.filter(b => b.phaseId === activePhase.id).length === 0 && (
                   <div className="text-center p-8 text-gray-500 text-sm">No bills generated for this phase yet.</div>
                 )}
               </div>
            </div>

            {/* Invoice Preview */}
            <div className="flex-1 bg-white rounded-xl p-8 overflow-y-auto text-black relative shadow-2xl">
               <div className="absolute top-8 right-8 flex gap-2">
                 <button className="p-2 border border-gray-300 rounded hover:bg-gray-50"><Printer size={18} className="text-gray-600" /></button>
                 <button className="p-2 border border-gray-300 rounded hover:bg-gray-50"><FileDown size={18} className="text-gray-600" /></button>
               </div>
               
               <div className="flex justify-between items-end border-b-2 border-gray-800 pb-6 mb-8">
                 <div>
                   <h1 className="text-3xl font-black tracking-tighter text-gray-900">BuildCore</h1>
                   <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Construction ERP</p>
                 </div>
                 <div className="text-right">
                   <h2 className="text-2xl font-bold text-gray-800 uppercase">INVOICE / RA BILL</h2>
                   <p className="text-sm text-gray-600 mt-1">Draft Preview</p>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-8 mb-8">
                 <div>
                   <h3 className="text-xs uppercase font-bold text-gray-500 mb-2">Billed To:</h3>
                   <p className="text-sm font-semibold">Client Name</p>
                   <p className="text-sm text-gray-600">123 Business Rd.<br/>Tech City, 560001</p>
                 </div>
                 <div className="text-right">
                   <h3 className="text-xs uppercase font-bold text-gray-500 mb-2">Phase Details:</h3>
                   <p className="text-sm font-semibold">{activePhase.label}</p>
                   <p className="text-sm text-gray-600">Level: {activePhase.levelName}</p>
                 </div>
               </div>

               <table className="w-full text-left mb-8">
                 <thead>
                   <tr className="border-b-2 border-gray-300 text-xs uppercase text-gray-600">
                     <th className="py-2">Description</th>
                     <th className="py-2 text-right">Qty</th>
                     <th className="py-2 text-right">Unit</th>
                     <th className="py-2 text-right">Rate</th>
                     <th className="py-2 text-right">Amount</th>
                   </tr>
                 </thead>
                 <tbody>
                   {activePhase.financials.boqItems.map((item: any, idx: number) => (
                     <tr key={idx} className="border-b border-gray-200 text-sm">
                       <td className="py-3 font-medium text-gray-800">{item.name}</td>
                       <td className="py-3 text-right text-gray-600">{item.qty}</td>
                       <td className="py-3 text-right text-gray-500">{item.unit}</td>
                       <td className="py-3 text-right text-gray-600">{item.rate}</td>
                       <td className="py-3 text-right font-medium text-gray-900">{item.amount}</td>
                     </tr>
                   ))}
                 </tbody>
               </table>

               <div className="flex justify-end">
                 <div className="w-1/2">
                   <div className="flex justify-between py-2 border-b border-gray-200 text-sm">
                     <span className="text-gray-600">Subtotal</span>
                     <span className="font-medium">{activePhase.financials.totalAmount}</span>
                   </div>
                   <div className="flex justify-between py-2 border-b border-gray-200 text-sm">
                     <span className="text-gray-600">Tax (18%)</span>
                     <span className="font-medium">-</span>
                   </div>
                   <div className="flex justify-between py-3 text-lg font-bold">
                     <span>Total Due</span>
                     <span>{activePhase.financials.totalAmount}</span>
                   </div>
                 </div>
               </div>
               
               <div className="mt-16 text-xs text-gray-400 text-center border-t border-gray-200 pt-8">
                 This is a computer-generated document. No signature is required.
               </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-6 relative z-10 overflow-y-auto">
          <div className="grid grid-cols-2 gap-6 h-64">
            <div className="bg-surface/20 border border-white/5 rounded-xl p-6 flex flex-col">
              <h2 className="text-lg font-semibold text-white tracking-wide mb-6">Cash Flow Projection</h2>
              <div className="flex-1 flex items-end gap-2 border-b border-white/10 pb-4">
                {[40, 60, 45, 80, 50, 90].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end items-center h-full group relative">
                    <div className="w-full bg-accent/20 border border-accent/40 rounded-t-sm transition-all hover:bg-accent/40" style={{ height: `${val}%` }}></div>
                    <span className="text-[10px] text-gray-500 mt-2">M{i+1}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-surface/20 border border-white/5 rounded-xl p-6 flex flex-col">
              <h2 className="text-lg font-semibold text-white tracking-wide mb-6">Cost Breakdown</h2>
              <div className="flex-1 flex items-center justify-center gap-8">
                <div className="w-32 h-32 rounded-full border-[16px] border-surface relative">
                  <div className="absolute inset-[-16px] border-[16px] border-accent rounded-full border-r-transparent border-t-transparent rotate-45"></div>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-xs text-gray-500">Materials</span>
                    <span className="font-bold text-white text-sm">60%</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 bg-accent rounded-full"></span> <span className="text-gray-300">Materials (60%)</span></div>
                  <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 bg-blue-500 rounded-full"></span> <span className="text-gray-300">Labor (25%)</span></div>
                  <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 bg-yellow-500 rounded-full"></span> <span className="text-gray-300">Equipment (15%)</span></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface/20 border border-white/5 rounded-xl p-6 flex-1">
             <h2 className="text-lg font-semibold text-white tracking-wide mb-6">Top Cost Drivers (Overruns)</h2>
             <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                    <th className="pb-4 font-semibold">Item</th>
                    <th className="pb-4 font-semibold">Budgeted</th>
                    <th className="pb-4 font-semibold">Actual Spent</th>
                    <th className="pb-4 font-semibold text-right">Variance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5 text-sm">
                    <td className="py-4 text-gray-200">TMT Steel Rebars</td>
                    <td className="py-4 text-gray-400">₹ 4,50,000</td>
                    <td className="py-4 text-gray-400">₹ 5,10,000</td>
                    <td className="py-4 text-red-400 text-right">+13%</td>
                  </tr>
                  <tr className="text-sm">
                    <td className="py-4 text-gray-200">Excavation (Machinery)</td>
                    <td className="py-4 text-gray-400">₹ 2,00,000</td>
                    <td className="py-4 text-gray-400">₹ 2,15,000</td>
                    <td className="py-4 text-red-400 text-right">+7.5%</td>
                  </tr>
                </tbody>
             </table>
          </div>
        </div>
      )}
    </motion.div>
  );
}
