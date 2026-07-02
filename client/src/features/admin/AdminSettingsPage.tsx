// ============================================================
// PrintCraft Admin — Settings Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Globe, Mail, CreditCard, Box, Bell, Shield, PaintBucket, Save } from 'lucide-react';

export function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const TABS = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'branding', label: 'Branding', icon: PaintBucket },
    { id: 'payment', label: 'Payments', icon: CreditCard },
    { id: 'shipping', label: 'Shipping', icon: Box },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Settings</h1>
          <p className="text-sm text-surface-500">Manage your store configuration and preferences</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Save size={16} /> Save Changes
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-surface-200 p-2 space-y-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === tab.id ? 'bg-brand-50 text-brand-700' : 'text-surface-600 hover:bg-surface-50'
                }`}
              >
                <tab.icon size={16} className={activeTab === tab.id ? 'text-brand-500' : 'text-surface-400'} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content area */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-surface-200 p-6">
            <h3 className="text-lg font-bold text-surface-900 mb-6 flex items-center gap-2">
              {(() => {
                const ActiveIcon = TABS.find(t => t.id === activeTab)?.icon || Settings;
                return <><ActiveIcon size={20} className="text-brand-500" /> {TABS.find(t => t.id === activeTab)?.label} Settings</>;
              })()}
            </h3>

            {activeTab === 'general' && (
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Store Name</label><input type="text" defaultValue="PrintCraft Studio" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                  <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Contact Email</label><input type="email" defaultValue="hello@printcraft.com" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                  <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Phone Number</label><input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                  <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">Timezone</label><select className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none"><option>Pacific Time (PT)</option><option>Eastern Time (ET)</option></select></div>
                </div>
                <div className="pt-4 border-t border-surface-100">
                  <h4 className="text-sm font-semibold text-surface-800 mb-3">Store Address</h4>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2"><label className="text-xs font-semibold text-surface-500 block mb-1.5">Street Address</label><input type="text" defaultValue="123 Printing Lane" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                    <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">City</label><input type="text" defaultValue="San Francisco" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                    <div><label className="text-xs font-semibold text-surface-500 block mb-1.5">ZIP Code</label><input type="text" defaultValue="94107" className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20" /></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'general' && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-surface-50 rounded-full flex items-center justify-center mb-4">
                  <Settings size={24} className="text-surface-300 animate-spin-slow" />
                </div>
                <h4 className="text-sm font-bold text-surface-800">Coming Soon</h4>
                <p className="text-xs text-surface-500 max-w-[250px] mt-2">The {TABS.find(t => t.id === activeTab)?.label} settings panel is currently under development.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
