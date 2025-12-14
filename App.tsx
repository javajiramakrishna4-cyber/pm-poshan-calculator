import React, { useState, useMemo } from 'react';
import { ChefHat } from 'lucide-react';
import { SchoolDetails, Attendance, Rates, Extras, CalculatedData, Norms } from './types';
import { DEFAULT_NORMS } from './constants';
import InputForm from './components/InputForm';
import ReportView from './components/ReportView';

const App: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  
  // State
  const [school, setSchool] = useState<SchoolDetails>({
    name: '',
    udise: '',
    block: '',
    district: '',
    hmName: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [attendance, setAttendance] = useState<Attendance>({
    primary: 0,
    upperPrimary: 0,
    secondary: 0,
    hasSecondary: false
  });

  const [rates, setRates] = useState<Rates>({
    rice: 0,
    dal: 110,
    veg: 40,
    oil: 130,
    egg: 5.50,
    laddoo: 3.50,
    condimentsPri: 1.50,
    condimentsUp: 2.00
  });

  const [extras, setExtras] = useState<Extras>({
    isEggDay: true,
    isLaddooDay: false
  });

  // Calculation Logic
  const data: CalculatedData = useMemo(() => {
    const calcLevel = (type: 'primary' | 'upperPrimary' | 'secondary', countStr: number | string, norm: Norms) => {
      const count = typeof countStr === 'string' ? parseInt(countStr) || 0 : countStr;
      
      const rice = (count * norm.grain) / 1000;
      const dal = (count * norm.pulses) / 1000;
      const veg = (count * norm.veg) / 1000;
      const oil = (count * norm.oil) / 1000;
      const eggs = extras.isEggDay ? count : 0;
      const laddoos = extras.isLaddooDay ? count : 0;

      const riceCost = rice * rates.rice;
      const dalCost = dal * rates.dal;
      const vegCost = veg * rates.veg;
      const oilCost = oil * rates.oil;
      const eggCost = eggs * rates.egg;
      const laddooCost = laddoos * rates.laddoo;
      
      const condimentRate = type === 'primary' ? rates.condimentsPri : rates.condimentsUp;
      const condimentCost = count * condimentRate;

      const totalMarketCost = riceCost + dalCost + vegCost + oilCost + eggCost + laddooCost + condimentCost;
      const allocation = count * norm.cost;

      return {
        rice, dal, veg, oil, eggs, laddoos,
        riceCost, dalCost, vegCost, oilCost, eggCost, laddooCost, condimentCost,
        totalMarketCost, allocation
      };
    };

    const primary = calcLevel('primary', attendance.primary, DEFAULT_NORMS.primary);
    const upperPrimary = calcLevel('upperPrimary', attendance.upperPrimary, DEFAULT_NORMS.upperPrimary);
    const secondary = attendance.hasSecondary 
      ? calcLevel('secondary', attendance.secondary, DEFAULT_NORMS.secondary) 
      : { rice: 0, dal: 0, veg: 0, oil: 0, eggs: 0, laddoos: 0, riceCost: 0, dalCost: 0, vegCost: 0, oilCost: 0, eggCost: 0, laddooCost: 0, condimentCost: 0, totalMarketCost: 0, allocation: 0 };

    const totals = {
      rice: primary.rice + upperPrimary.rice + secondary.rice,
      dal: primary.dal + upperPrimary.dal + secondary.dal,
      veg: primary.veg + upperPrimary.veg + secondary.veg,
      oil: primary.oil + upperPrimary.oil + secondary.oil,
      eggs: primary.eggs + upperPrimary.eggs + secondary.eggs,
      laddoos: primary.laddoos + upperPrimary.laddoos + secondary.laddoos,
      marketCost: primary.totalMarketCost + upperPrimary.totalMarketCost + secondary.totalMarketCost,
      allocation: primary.allocation + upperPrimary.allocation + secondary.allocation
    };

    return { primary, upperPrimary, secondary, totals };
  }, [attendance, rates, extras]);

  return (
    <div className="min-h-screen pb-12 bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-emerald-700 text-white p-4 shadow-lg sticky top-0 z-30 no-print">
        <div className="container mx-auto flex items-center justify-between max-w-5xl">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">PM POSHAN Odisha</h1>
              <p className="text-xs text-emerald-100 font-medium opacity-90">Mid-Day Meal Calculator (2025 Norms)</p>
            </div>
          </div>
          <div className="text-right text-xs hidden md:block opacity-90">
            <p className="font-semibold">Allocation Rates (May 2025)</p>
            <p>Pri: ₹{DEFAULT_NORMS.primary.cost} | Up.Pri: ₹{DEFAULT_NORMS.upperPrimary.cost}</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 max-w-5xl">
        {step === 1 ? (
          <InputForm 
            school={school} setSchool={setSchool}
            attendance={attendance} setAttendance={setAttendance}
            rates={rates} setRates={setRates}
            extras={extras} setExtras={setExtras}
            onNext={() => setStep(2)}
          />
        ) : (
          <ReportView 
            school={school}
            attendance={attendance}
            rates={rates}
            extras={extras}
            data={data}
            onEdit={() => setStep(1)}
          />
        )}
      </main>
    </div>
  );
};

export default App;