// ============================================================
// PrintCraft Admin — Users & Roles Management Page
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit2, Trash2, Shield, User, Key, Lock, Mail } from 'lucide-react';
import { getInitials } from '@/lib/utils';

const ADMIN_USERS = [
  { id: 'u1', name: 'Admin User', email: 'admin@printcraft.com', role: 'Super Admin', status: 'active', lastLogin: '10 mins ago', avatar: '' },
  { id: 'u2', name: 'Jane Doe', email: 'jane@printcraft.com', role: 'Store Manager', status: 'active', lastLogin: '2 hours ago', avatar: '' },
  { id: 'u3', name: 'Mike Smith', email: 'mike@printcraft.com', role: 'Support Agent', status: 'active', lastLogin: '1 day ago', avatar: '' },
  { id: 'u4', name: 'Sarah Connor', email: 'sarah@printcraft.com', role: 'Designer', status: 'inactive', lastLogin: '2 weeks ago', avatar: '' },
];

const ROLES = [
  { name: 'Super Admin', count: 1, desc: 'Full access to all platform features and settings.' },
  { name: 'Store Manager', count: 1, desc: 'Can manage products, orders, pricing, and content.' },
  { name: 'Support Agent', count: 1, desc: 'Can view and manage orders, and support customers.' },
  { name: 'Designer', count: 1, desc: 'Can manage design templates and uploaded artwork.' },
];

export function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const users = ADMIN_USERS.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">User Roles</h1>
          <p className="text-sm text-surface-500">Manage internal team members and their permissions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          <Plus size={16} /> Invite User
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Users List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search team members..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead><tr className="bg-surface-50/50 text-surface-500 font-semibold text-xs uppercase tracking-wider border-b border-surface-100"><th className="px-5 py-3">User</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead>
              <tbody className="divide-y divide-surface-100">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-surface-50/50 group">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {getInitials(user.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-surface-900">{user.name}</p>
                          <p className="text-[10px] text-surface-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3"><span className="flex items-center gap-1.5 font-medium text-surface-700"><Shield size={14} className="text-brand-500" /> {user.role}</span></td>
                    <td className="px-5 py-3"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${user.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-surface-100 text-surface-400'}`}>{user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 hover:bg-surface-100 rounded-lg"><Edit2 size={13} className="text-surface-400" /></button>
                        <button className="p-1.5 hover:bg-red-50 rounded-lg"><Trash2 size={13} className="text-red-400" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Roles overview */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-surface-900">Available Roles</h3>
          {ROLES.map(role => (
            <div key={role.name} className="bg-white rounded-2xl border border-surface-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold text-surface-800 flex items-center gap-2">
                  <Key size={14} className="text-brand-500" /> {role.name}
                </h4>
                <span className="px-2 py-0.5 bg-brand-50 text-brand-700 text-[10px] font-bold rounded-full">{role.count}</span>
              </div>
              <p className="text-xs text-surface-500">{role.desc}</p>
            </div>
          ))}
          <button className="w-full py-3 border-2 border-dashed border-surface-200 text-surface-500 font-semibold rounded-xl text-sm hover:bg-surface-50 hover:border-surface-300 transition-colors">
            + Create Custom Role
          </button>
        </div>
      </div>
    </div>
  );
}
