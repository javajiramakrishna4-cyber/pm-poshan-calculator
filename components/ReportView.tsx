import React, { useState } from 'react';
import { ArrowLeft, Printer, FileDown, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { SchoolDetails, Attendance, Rates, Extras, CalculatedData } from '../types';
import SignaturePad from './SignaturePad';

// Add type augmentation for jspdf-autotable since we're using ESM imports and it extends jsPDF prototype
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
    lastAutoTable: { finalY: number };
  }
}

interface ReportViewProps {
  school: SchoolDetails;
  attendance: Attendance;
  rates: Rates;
  extras: Extras;
  data: CalculatedData;
  onEdit: () => void;
}

const ReportView: React.FC<ReportViewProps> = ({ school, attendance, rates, extras, data, onEdit }) => {
  const [signatureData, setSignatureData] = useState<string | null>(null);

  const chartData = [
    { name: 'Govt Allocation', value: data.totals.allocation },
    { name: 'Market Cost', value: data.totals.marketCost }
  ];

  const handlePrint = () => window.print();

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(22, 163, 74); // Emerald 600
    doc.rect(0, 0, 210, 20, 'F');
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.text("PM POSHAN (MDM) DAILY REPORT", 105, 13, { align: "center" });
    
    // Info
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`School: ${school.name}`, 14, 30);
    doc.text(`UDISE: ${school.udise}`, 14, 35);
    doc.text(`Date: ${school.date}`, 150, 30);
    doc.text(`District: ${school.district}`, 150, 35);

    // Table Data
    const tableBody = [
        ['Primary (I-V)', attendance.primary, data.primary.rice.toFixed(2), data.primary.dal.toFixed(2), data.primary.veg.toFixed(2), data.primary.oil.toFixed(3), data.primary.eggs, `Rs. ${data.primary.allocation.toFixed(2)}`],
        ['Up. Pri (VI-VIII)', attendance.upperPrimary, data.upperPrimary.rice.toFixed(2), data.upperPrimary.dal.toFixed(2), data.upperPrimary.veg.toFixed(2), data.upperPrimary.oil.toFixed(3), data.upperPrimary.eggs, `Rs. ${data.upperPrimary.allocation.toFixed(2)}`],
    ];

    if (attendance.hasSecondary) {
            tableBody.push(['Secondary (IX-X)', attendance.secondary, data.secondary.rice.toFixed(2), data.secondary.dal.toFixed(2), data.secondary.veg.toFixed(2), data.secondary.oil.toFixed(3), data.secondary.eggs, `Rs. ${data.secondary.allocation.toFixed(2)}`]);
    }

    // Summary Row
    tableBody.push([
        'TOTAL',
        (parseInt(attendance.primary.toString()) + parseInt(attendance.upperPrimary.toString()) + (attendance.hasSecondary ? parseInt(attendance.secondary.toString()) : 0)).toString(),
        data.totals.rice.toFixed(2),
        data.totals.dal.toFixed(2),
        data.totals.veg.toFixed(2),
        data.totals.oil.toFixed(3),
        data.totals.eggs.toString(),
        `Rs. ${data.totals.allocation.toFixed(2)}`
    ]);

    doc.autoTable({
        startY: 45,
        head: [['Category', 'Attd.', 'Rice(kg)', 'Dal(kg)', 'Veg(kg)', 'Oil(L)', 'Eggs', 'Alloc. Cost']],
        body: tableBody,
        theme: 'grid',
        headStyles: { fillColor: [22, 163, 74] },
        footStyles: { fillColor: [220, 220, 220], textColor: [0, 0, 0], fontStyle: 'bold' },
        didParseCell: (data: any) => {
            if (data.row.index === tableBody.length - 1) {
                data.cell.styles.fontStyle = 'bold';
                data.cell.styles.fillColor = [240, 253, 244];
            }
        }
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    
    // Financials
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Cost Analysis:", 14, finalY);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Total Govt Allocation: Rs. ${data.totals.allocation.toFixed(2)}`, 14, finalY + 7);
    doc.text(`Est. Market Expenditure: Rs. ${data.totals.marketCost.toFixed(2)}`, 14, finalY + 14);

    if (data.totals.marketCost > data.totals.allocation) {
        doc.setTextColor(220, 38, 38);
        doc.text(`Deficit: Rs. ${(data.totals.marketCost - data.totals.allocation).toFixed(2)}`, 14, finalY + 21);
    } else {
        doc.setTextColor(22, 163, 74);
        doc.text(`Surplus: Rs. ${(data.totals.allocation - data.totals.marketCost).toFixed(2)}`, 14, finalY + 21);
    }
    doc.setTextColor(0, 0, 0);

    // Signature
    if (signatureData) {
        doc.addImage(signatureData, 'PNG', 150, finalY + 5, 40, 20);
    }
    doc.text("Headmaster Signature", 150, finalY + 30);
    doc.text(`(${school.hmName || 'N/A'})`, 150, finalY + 35);

    doc.save(`MDM_Report_${school.date}.pdf`);
  };

  const isDeficit = data.totals.marketCost > data.totals.allocation;

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300">
      <button onClick={onEdit} className="text-emerald-600 font-medium flex items-center gap-1 mb-6 hover:text-emerald-700 transition-colors no-print">
        <ArrowLeft className="w-4 h-4" /> Edit Inputs
      </button>

      {/* Main Report Card */}
      <div id="report-content" className="bg-white p-8 rounded-xl shadow-xl print:shadow-none print:p-0 print:border-none border border-slate-200">
        
        {/* Header Section */}
        <div className="flex justify-between items-start border-b border-slate-100 pb-6 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">PM POSHAN Report</h1>
            <div className="flex gap-4 mt-2 text-sm text-slate-500">
               <span><strong className="text-slate-700">UDISE:</strong> {school.udise || 'N/A'}</span>
               <span><strong className="text-slate-700">Block:</strong> {school.block || 'N/A'}</span>
            </div>
            <div className="mt-1 text-sm text-slate-500">
                <strong className="text-slate-700">School:</strong> {school.name || 'N/A'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-slate-500">{new Date(school.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            <div className="flex gap-2 justify-end mt-2">
                {extras.isEggDay && <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-semibold">Egg Day</span>}
                {extras.isLaddooDay && <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs font-semibold">Laddoo Day</span>}
            </div>
          </div>
        </div>

        {/* Requirements Table */}
        <div className="overflow-x-auto mb-8">
            <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                Material Requirements
            </h3>
            <table className="w-full text-sm text-left border-collapse rounded-lg overflow-hidden">
                <thead className="bg-emerald-50 text-emerald-800">
                    <tr>
                        <th className="p-3 font-semibold border-b border-emerald-100">Category</th>
                        <th className="p-3 font-semibold border-b border-emerald-100 text-center">Attd.</th>
                        <th className="p-3 font-semibold border-b border-emerald-100 text-center">Rice (Kg)</th>
                        <th className="p-3 font-semibold border-b border-emerald-100 text-center">Dal (Kg)</th>
                        <th className="p-3 font-semibold border-b border-emerald-100 text-center">Veg (Kg)</th>
                        <th className="p-3 font-semibold border-b border-emerald-100 text-center">Oil (L)</th>
                        <th className="p-3 font-semibold border-b border-emerald-100 text-center">Eggs</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    <tr>
                        <td className="p-3 font-medium text-slate-700">Primary (I-V)</td>
                        <td className="p-3 text-center text-slate-600">{attendance.primary}</td>
                        <td className="p-3 text-center text-slate-600">{data.primary.rice.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.primary.dal.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.primary.veg.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.primary.oil.toFixed(3)}</td>
                        <td className="p-3 text-center text-slate-600">{data.primary.eggs}</td>
                    </tr>
                    <tr>
                        <td className="p-3 font-medium text-slate-700">Up. Primary (VI-VIII)</td>
                        <td className="p-3 text-center text-slate-600">{attendance.upperPrimary}</td>
                        <td className="p-3 text-center text-slate-600">{data.upperPrimary.rice.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.upperPrimary.dal.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.upperPrimary.veg.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.upperPrimary.oil.toFixed(3)}</td>
                        <td className="p-3 text-center text-slate-600">{data.upperPrimary.eggs}</td>
                    </tr>
                    {attendance.hasSecondary && (
                    <tr>
                        <td className="p-3 font-medium text-slate-700">Secondary (IX-X)</td>
                        <td className="p-3 text-center text-slate-600">{attendance.secondary}</td>
                        <td className="p-3 text-center text-slate-600">{data.secondary.rice.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.secondary.dal.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.secondary.veg.toFixed(2)}</td>
                        <td className="p-3 text-center text-slate-600">{data.secondary.oil.toFixed(3)}</td>
                        <td className="p-3 text-center text-slate-600">{data.secondary.eggs}</td>
                    </tr>
                    )}
                    <tr className="bg-slate-50 font-bold text-slate-800">
                        <td className="p-3">TOTAL</td>
                        <td className="p-3 text-center">
                            {(attendance.primary + attendance.upperPrimary + (attendance.hasSecondary ? attendance.secondary : 0))}
                        </td>
                        <td className="p-3 text-center">{data.totals.rice.toFixed(2)}</td>
                        <td className="p-3 text-center">{data.totals.dal.toFixed(2)}</td>
                        <td className="p-3 text-center">{data.totals.veg.toFixed(2)}</td>
                        <td className="p-3 text-center">{data.totals.oil.toFixed(3)}</td>
                        <td className="p-3 text-center">{data.totals.eggs}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        {/* Financial Section with Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 print:block">
             <div className="space-y-4 print:mb-6">
                <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide border-b pb-2">Financial Summary</h3>
                
                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100 flex justify-between items-center">
                    <div>
                        <p className="text-xs text-emerald-600 font-semibold uppercase">Total Govt Allocation</p>
                        <p className="text-xl font-bold text-emerald-800">₹ {data.totals.allocation.toFixed(2)}</p>
                    </div>
                    <CheckCircle2 className="w-8 h-8 text-emerald-200" />
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold uppercase mb-2">Estimated Market Cost Breakdown</p>
                    <div className="space-y-1 text-sm">
                        <div className="flex justify-between"><span>Rice</span> <span className="font-medium">₹ {(data.totals.rice * rates.rice).toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Ingredients (Dal/Veg/Oil)</span> <span className="font-medium">₹ {(data.totals.dal * rates.dal + data.totals.veg * rates.veg + data.totals.oil * rates.oil).toFixed(2)}</span></div>
                        {extras.isEggDay && <div className="flex justify-between text-orange-600"><span>Eggs</span> <span className="font-medium">₹ {(data.totals.eggs * rates.egg).toFixed(2)}</span></div>}
                        <div className="flex justify-between text-slate-400 text-xs mt-1 pt-1 border-t border-slate-200"><span>Condiments/Fuel</span> <span>₹ {(data.primary.condimentCost + data.upperPrimary.condimentCost + data.secondary.condimentCost).toFixed(2)}</span></div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-200 flex justify-between items-center">
                        <span className="font-bold text-slate-700">Total Market Cost</span>
                        <span className={`font-bold ${isDeficit ? 'text-red-600' : 'text-slate-700'}`}>₹ {data.totals.marketCost.toFixed(2)}</span>
                    </div>
                </div>

                <div className={`text-center p-2 rounded text-sm font-bold ${isDeficit ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    {isDeficit ? `Deficit of ₹ ${(data.totals.marketCost - data.totals.allocation).toFixed(2)}` : `Surplus of ₹ ${(data.totals.allocation - data.totals.marketCost).toFixed(2)}`}
                </div>
             </div>

             <div className="h-64 print:hidden">
                <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide mb-4">Cost vs Allocation</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                        <YAxis hide />
                        <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : (isDeficit ? '#ef4444' : '#64748b')} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
             </div>
        </div>

        {/* Footer / Signature */}
        <div className="mt-12 flex flex-col items-end print-break-inside-avoid">
            <div className="mb-2">
                <SignaturePad onEnd={setSignatureData} />
            </div>
            <div className="text-center w-64">
                <div className="font-bold text-slate-800">{school.hmName || 'Headmaster'}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Signature & Seal</div>
            </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-50 no-print shadow-xl bg-white p-2 rounded-full border border-slate-100">
        <button onClick={handlePrint} className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-full font-medium hover:bg-slate-900 transition-colors">
            <Printer className="w-4 h-4" /> <span className="hidden sm:inline">Print</span>
        </button>
        <button onClick={handleDownloadPDF} className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition-colors">
            <FileDown className="w-4 h-4" /> <span className="hidden sm:inline">Download PDF</span>
        </button>
      </div>
      <div className="h-24"></div>
    </div>
  );
};

export default ReportView;