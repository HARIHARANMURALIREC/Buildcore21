"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext, InventoryItem } from '@/context/AppContext';
import { Package, AlertTriangle, Plus, ArrowDownToLine, X } from 'lucide-react';

export default function InventoryModule() {
  const { inventoryItems, setInventoryItems, updateInventoryItem, addNotification } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Materials' | 'PPE' | 'Fuel'>('All');
  
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [receiveItemId, setReceiveItemId] = useState('');
  const [receiveQty, setReceiveQty] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<'Materials' | 'PPE' | 'Fuel'>('Materials');
  const [newItemUnit, setNewItemUnit] = useState('pcs');
  const [newItemQty, setNewItemQty] = useState('');

  const categories = ['All', 'Materials', 'PPE', 'Fuel'];
  const filteredItems = inventoryItems.filter(item => selectedCategory === 'All' || item.category === selectedCategory);

  const lowStockItems = inventoryItems.filter(i => i.quantity <= i.minThreshold);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full bg-[#0a0a0a] flex flex-col p-8 overflow-y-auto relative z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-[0.1em] uppercase">Store & Inventory</h1>
          <p className="text-gray-400 mt-2 text-sm">Manage construction materials, PPE, and fuel stocks.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowReceiveModal(true)}
            className="bg-surface border border-white/10 text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-white/5 transition-colors flex items-center gap-2"
          >
            <ArrowDownToLine size={16} /> Receive Stock
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-accent text-black px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-accent/90 transition-colors shadow-[0_0_15px_rgba(0,255,135,0.3)] flex items-center gap-2"
          >
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      <AnimatePresence>
        {/* Receive Stock Modal */}
        {showReceiveModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-surface border border-white/10 p-6 rounded-xl w-full max-w-md shadow-2xl relative"
            >
              <button onClick={() => setShowReceiveModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={20} /></button>
              <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Receive Stock</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (receiveItemId && receiveQty) {
                  updateInventoryItem(receiveItemId, parseFloat(receiveQty));
                  addNotification(`Stock received for ${receiveItemId}`, 'success');
                  setShowReceiveModal(false);
                  setReceiveQty('');
                }
              }} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Item</label>
                  <select 
                    value={receiveItemId}
                    onChange={e => setReceiveItemId(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent appearance-none"
                    required
                  >
                    <option value="" disabled>Select Item</option>
                    {inventoryItems.map(item => <option key={item.id} value={item.id} className="bg-surface">{item.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Quantity Received</label>
                  <input type="number" value={receiveQty} onChange={e => setReceiveQty(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent" />
                </div>
                <button type="submit" className="w-full bg-surface border border-white/10 hover:bg-white/5 text-white font-bold py-3 rounded mt-2 transition-colors">Confirm Receipt</button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* Add Item Modal */}
        {showAddModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-surface border border-white/10 p-6 rounded-xl w-full max-w-md shadow-2xl relative"
            >
              <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={20} /></button>
              <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Add New Item</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (newItemName && newItemQty) {
                  const newItem: InventoryItem = {
                    id: `item-${Date.now()}`,
                    name: newItemName,
                    category: newItemCategory,
                    quantity: parseFloat(newItemQty),
                    unit: newItemUnit,
                    minThreshold: 10,
                    lastRestocked: new Date().toISOString().split('T')[0]
                  };
                  setInventoryItems([newItem, ...inventoryItems]);
                  addNotification(`${newItemName} added to inventory`, 'success');
                  setShowAddModal(false);
                  setNewItemName('');
                  setNewItemQty('');
                }
              }} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Item Name</label>
                  <input type="text" value={newItemName} onChange={e => setNewItemName(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Category</label>
                    <select value={newItemCategory} onChange={e => setNewItemCategory(e.target.value as any)} className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent appearance-none">
                      <option className="bg-surface" value="Materials">Materials</option>
                      <option className="bg-surface" value="PPE">PPE</option>
                      <option className="bg-surface" value="Fuel">Fuel</option>
                    </select>
                  </div>
                  <div className="w-24">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Unit</label>
                    <input type="text" value={newItemUnit} onChange={e => setNewItemUnit(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Initial Qty</label>
                  <input type="number" value={newItemQty} onChange={e => setNewItemQty(e.target.value)} required className="w-full bg-black/30 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-accent" />
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-3 rounded mt-2 transition-colors">Add Item</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Total Items Tracked</div>
          <div className="text-3xl font-bold text-white">{inventoryItems.length}</div>
        </div>
        <div className="bg-surface/30 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Total Value (Est)</div>
          <div className="text-3xl font-bold text-white">₹ 14.5 L</div>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-xl backdrop-blur-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-red-400 uppercase tracking-widest font-semibold mb-2">Low Stock Alerts</div>
            <div className="text-3xl font-bold text-red-400">{lowStockItems.length}</div>
          </div>
          <AlertTriangle size={40} className="text-red-400 opacity-50" />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-surface/20 border border-white/5 rounded-xl overflow-hidden relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-surface/40">
          <div className="flex items-center gap-3">
            <Package size={20} className="text-gray-400" />
            <h2 className="text-lg font-semibold text-white tracking-wide">Stock Registry</h2>
          </div>
          <div className="flex items-center gap-2 bg-surface border border-white/10 rounded-md p-1">
            {categories.map(c => (
              <button 
                key={c}
                onClick={() => setSelectedCategory(c as any)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${selectedCategory === c ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5">
                <th className="pb-4 font-semibold pl-4">Item Name</th>
                <th className="pb-4 font-semibold">Category</th>
                <th className="pb-4 font-semibold">Current Stock</th>
                <th className="pb-4 font-semibold">Status</th>
                <th className="pb-4 font-semibold">Last Restocked</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const isLow = item.quantity <= item.minThreshold;
                const percentage = Math.min(100, Math.max(0, (item.quantity / (item.minThreshold * 3)) * 100));

                return (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 pl-4 text-sm font-medium text-gray-200">{item.name}</td>
                    <td className="py-4 text-sm text-gray-500">{item.category}</td>
                    <td className="py-4">
                      <div className="flex flex-col gap-2 w-32">
                        <span className="text-sm font-bold text-white">{item.quantity} <span className="text-xs text-gray-500 font-normal">{item.unit}</span></span>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className={`h-full ${isLow ? 'bg-red-500' : 'bg-accent'}`} style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      {isLow ? (
                        <span className="px-2 py-1 rounded text-[10px] font-bold border border-red-500/20 bg-red-500/10 text-red-400 uppercase tracking-wider flex w-fit items-center gap-1">
                          <AlertTriangle size={10} /> Reorder
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded text-[10px] font-bold border border-accent/20 bg-accent/10 text-accent uppercase tracking-wider">
                          Optimal
                        </span>
                      )}
                    </td>
                    <td className="py-4 text-sm text-gray-400">{item.lastRestocked}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </motion.div>
  );
}
