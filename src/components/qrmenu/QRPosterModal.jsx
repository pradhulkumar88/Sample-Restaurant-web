import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { QrCode, Download, Printer, X, Sparkles, Utensils } from 'lucide-react';
import { restaurantData } from '../../data/restaurantData';
import { useToast } from '../../context/ToastContext';

export const QRPosterModal = ({ isOpen, onClose }) => {
  const { showToast } = useToast();
  const [tableNo, setTableNo] = useState('05');

  if (!isOpen) return null;

  const targetUrl = `https://dparkzrestaurant.com/menu?table=${tableNo}`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(targetUrl);
    showToast('Menu URL copied to clipboard!', 'success');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-[#0e1814] border border-amber-500/30 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Poster Card Printable */}
        <div className="bg-gradient-to-b from-[#14261e] to-[#0a130f] border-2 border-amber-500/40 rounded-2xl p-6 text-center space-y-4 shadow-xl">
          {/* Header Branding */}
          <div className="flex items-center justify-center gap-2">
            <img
              src="/images/logo.jpg"
              alt="D'PARKZ Logo"
              className="w-8 h-8 rounded-full object-cover border border-amber-400/50 shadow-md"
            />
            <span className="font-luxury text-xl font-bold gold-gradient-text tracking-widest">
              D'PARKZ
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-emerald-400 font-bold">
            Scan for Table Side Digital Menu
          </p>

          {/* Table Selector */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-bold">
            <span>Table Number:</span>
            <input
              type="text"
              value={tableNo}
              onChange={(e) => setTableNo(e.target.value)}
              className="w-10 bg-black/40 text-center rounded border border-amber-400/40 text-amber-300 font-mono focus:outline-none"
            />
          </div>

          {/* Rendered SVG QR Code */}
          <div className="p-4 bg-white rounded-2xl inline-block shadow-2xl border-4 border-amber-400/60 my-2">
            <QRCodeSVG
              value={targetUrl}
              size={180}
              bgColor="#ffffff"
              fgColor="#080d0b"
              level="H"
              includeMargin={true}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-200">Point phone camera to scan</p>
            <p className="text-[10px] text-slate-400 font-mono truncate">{targetUrl}</p>
          </div>
        </div>

        {/* Modal Action Controls */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={handleCopyLink}
            className="py-3 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 border border-white/10 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            Copy Menu Link
          </button>

          <button
            onClick={handlePrint}
            className="py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print QR Standee
          </button>
        </div>
      </div>
    </div>
  );
};
