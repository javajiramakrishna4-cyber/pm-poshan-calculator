import React from 'react';
import { School, Users, ShoppingCart, ArrowRight } from 'lucide-react';
import { SchoolDetails, Attendance, Rates, Extras } from '../types';

interface InputFormProps {
  school: SchoolDetails;
  setSchool: (val: SchoolDetails) => void;
  attendance: Attendance;
  setAttendance: (val: Attendance) => void;
  rates: Rates;
  setRates: (val: Rates) => void;
  extras: Extras;
  setExtras: (val: Extras) => void;
  onNext: () => void;
}

const InputForm: React.FC<InputFormProps> = ({
  school, setSchool,
  attendance, setAttendance,
  rates, setRates,
  extras, setExtras,
  onNext
}) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* School Details */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
          <School className="w-5 h-5 text-emerald-600" /> 
          School Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">School Name</label>
            <input 
              type="text" 
              placeholder="e.g. Govt High School" 
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
              value={school.name} 
              onChange={e => setSchool({...school, name: e.target.value})} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">UDISE Code</label>
            <input 
              type="text" 
              placeholder="e.g. 2112..." 
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
              value={school.udise} 
              onChange={e => setSchool({...school, udise: e.target.value})} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Block / District</label>
            <input 
              type="text" 
              placeholder="Block, District" 
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
              value={school.block} 
              onChange={e => setSchool({...school, block: e.target.value})} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Report Date</label>
            <input 
              type="date" 
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
              value={school.date} 
              onChange={e => setSchool({...school, date: e.target.value})} 
            />
          </div>
           <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Headmaster Name</label>
            <input 
              type="text" 
              placeholder="For signature block" 
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
              value={school.hmName} 
              onChange={e => setSchool({...school, hmName: e.target.value})} 
            />
          </div>
        </div>
      </div>

      {/* Attendance */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
          <Users className="w-5 h-5 text-blue-500" /> 
          Attendance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Primary (I-V)</label>
            <input 
              type="number" 
              min="0"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono"
              value={attendance.primary} 
              onChange={e => setAttendance({...attendance, primary: parseInt(e.target.value) || 0})} 
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Upper Pri (VI-VIII)</label>
            <input 
              type="number" 
              min="0"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono"
              value={attendance.upperPrimary} 
              onChange={e => setAttendance({...attendance, upperPrimary: parseInt(e.target.value) || 0})} 
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center mb-1 h-5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Secondary (IX-X)</label>
              <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setAttendance({...attendance, hasSecondary: !attendance.hasSecondary})}>
                <div className={`w-3 h-3 rounded border ${attendance.hasSecondary ? 'bg-blue-500 border-blue-500' : 'border-slate-400'}`}></div>
                <span className="text-[10px] text-slate-500 font-medium uppercase">Enable</span>
              </div>
            </div>
            <input 
              type="number" 
              min="0"
              disabled={!attendance.hasSecondary} 
              className={`w-full p-2.5 border border-slate-200 rounded-lg outline-none transition-all font-mono ${
                !attendance.hasSecondary ? 'bg-slate-100 text-slate-400' : 'bg-slate-50 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
              }`}
              value={attendance.secondary} 
              onChange={e => setAttendance({...attendance, secondary: parseInt(e.target.value) || 0})} 
            />
          </div>
        </div>
      </div>

      {/* Menu & Rates */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800">
            <ShoppingCart className="w-5 h-5 text-orange-500" /> 
            Menu & Market Rates
          </h2>
          <div className="flex flex-wrap gap-4">
            <label className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${extras.isEggDay ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
              <input type="checkbox" checked={extras.isEggDay} onChange={e => setExtras({...extras, isEggDay: e.target.checked})} className="hidden" />
              <span>{extras.isEggDay ? '🥚 Eggs Included' : '🥚 No Eggs'}</span>
            </label>
            <label className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${extras.isLaddooDay ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
              <input type="checkbox" checked={extras.isLaddooDay} onChange={e => setExtras({...extras, isLaddooDay: e.target.checked})} className="hidden" />
              <span>{extras.isLaddooDay ? '🍘 Laddoo Included' : '🍘 No Laddoo'}</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { label: 'Dal (₹/kg)', key: 'dal' as keyof Rates },
            { label: 'Veg (₹/kg)', key: 'veg' as keyof Rates },
            { label: 'Oil (₹/L)', key: 'oil' as keyof Rates },
            { label: 'Egg (₹/pc)', key: 'egg' as keyof Rates },
            { label: 'Laddoo (₹/pc)', key: 'laddoo' as keyof Rates },
            { label: 'Rice (₹/kg)', key: 'rice' as keyof Rates, hint: '0 if Govt supply' },
          ].map((field) => (
            <div key={field.key} className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{field.label}</label>
              <input 
                type="number" 
                step="0.01"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-mono text-sm"
                value={rates[field.key]} 
                onChange={e => setRates({...rates, [field.key]: parseFloat(e.target.value) || 0})} 
              />
              {field.hint && <p className="text-[10px] text-slate-400">{field.hint}</p>}
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={onNext} 
        className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 active:scale-[0.99] flex justify-center items-center gap-2 text-lg"
      >
        Generate Report <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default InputForm;