/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  PieChart, 
  MoreVertical, 
  TrendingUp, 
  ArrowLeft, 
  Search, 
  Plus, 
  Edit, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle, 
  Diamond, 
  Zap, 
  Bell, 
  CreditCard,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  RefreshCw,
  LogOut,
  User as UserIcon,
  ArrowUpDown,
  Download,
  Check
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type View = 'dashboard' | 'members' | 'profile' | 'settings';

interface Member {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  joinDate: string;
  plan: 'Premium' | 'Starter';
  role: 'User' | 'Admin';
}

const INITIAL_MEMBERS: Member[] = [
  { id: '1', name: 'อานนท์ ใจดี', email: 'anon.j@example.com', status: 'active', joinDate: '12 ต.ค. 2023', plan: 'Premium', role: 'Admin' },
  { id: '2', name: 'ศิริพร พันธุ์ดี', email: 'siriporn.p@example.com', status: 'inactive', joinDate: '05 ส.ค. 2023', plan: 'Starter', role: 'User' },
  { id: '3', name: 'Alice Liang', email: 'aliang@tech.org', status: 'active', joinDate: '20 ม.ค. 2024', plan: 'Premium', role: 'User' },
  { id: '4', name: 'Robert Harris', email: 'rharris@domain.com', status: 'active', joinDate: '30 พ.ย. 2023', plan: 'Starter', role: 'User' },
  { id: '5', name: 'John Doe', email: 'john@example.com', status: 'active', joinDate: '01 ก.พ. 2024', plan: 'Premium', role: 'User' },
  { id: '6', name: 'Jane Smith', email: 'jane@example.com', status: 'inactive', joinDate: '15 ก.พ. 2024', plan: 'Starter', role: 'User' },
  { id: '7', name: 'สมชาย รักดี', email: 'somchai@thai.com', status: 'active', joinDate: '10 มี.ค. 2024', plan: 'Premium', role: 'User' },
  { id: '8', name: 'วิภา มั่นคง', email: 'vipa@corp.com', status: 'active', joinDate: '22 มี.ค. 2024', plan: 'Starter', role: 'User' },
  { id: '9', name: 'Michael Brown', email: 'michael@db.com', status: 'inactive', joinDate: '05 เม.ย. 2024', plan: 'Premium', role: 'User' },
  { id: '10', name: 'Sarah Wilson', email: 'sarah@web.com', status: 'active', joinDate: '12 เม.ย. 2024', plan: 'Starter', role: 'User' },
  { id: '11', name: 'ธนา คมกริช', email: 'thana@bank.com', status: 'active', joinDate: '18 เม.ย. 2024', plan: 'Premium', role: 'User' },
];

const GROWTH_DATA = [
  { month: 'ม.ค.', value: 45 },
  { month: 'ก.พ.', value: 52 },
  { month: 'มี.ค.', value: 68 },
  { month: 'เม.ย.', value: 58 },
  { month: 'พ.ค.', value: 85 },
  { month: 'มิ.ย.', value: 78 },
  { month: 'ก.ค.', value: 92 },
];

// --- Sub-components ---

const DashboardView = ({ onSelectMember, members }: { onSelectMember: (m: Member) => void; members: Member[] }) => {
  const activeMembersCount = members.filter(m => m.status === 'active').length;
  const [isLoadingActivities, setIsLoadingActivities] = useState(false);

  const handleLoadActivities = () => {
    setIsLoadingActivities(true);
    // Simulate loading
    setTimeout(() => {
      setIsLoadingActivities(false);
    }, 1500);
  };
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold text-on-surface tracking-tight">ภาพรวม</h1>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'สมาชิกทั้งหมด', value: members.length.toLocaleString(), trend: '+12%', icon: Users, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'การสมัครสมาชิกที่ใช้งานอยู่', value: activeMembersCount.toLocaleString(), trend: '+5%', icon: CheckCircle, color: 'bg-pink-50 text-pink-600' },
          { label: 'รายได้รายเดือน', value: '฿542,000', trend: '+8%', icon: CreditCard, color: 'bg-violet-50 text-violet-600' },
        ].map((stat, i) => (
          <div key={i} className="card p-8 flex flex-col gap-2 relative group overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-linear-to-br from-indigo-500/10 to-pink-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="flex justify-between items-start relative z-10">
              <p className="text-on-surface-variant text-xs font-extrabold uppercase tracking-widest">{stat.label}</p>
              <div className={`p-2 rounded-xl ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-4xl font-extrabold mt-4 tracking-tight relative z-10">{stat.value}</p>
            <div className="flex items-center gap-1 text-green-600 font-bold text-xs mt-2 relative z-10">
              <TrendingUp size={14} />
              <span>{stat.trend} เพิ่มขึ้น</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Growth Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center">
              <h2 className="text-lg font-bold">การเติบโตของสมาชิก</h2>
              <button className="text-primary text-xs font-bold hover:underline">ดูรายงานฉบับเต็ม</button>
            </div>
            <div className="p-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GROWTH_DATA}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#727687' }} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }} 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {GROWTH_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === GROWTH_DATA.length - 1 ? '#6366F1' : '#FBCFE8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-outline-variant">
              <h2 className="text-lg font-bold">แผนการใช้งานที่ใช้งานอยู่</h2>
            </div>
            <div className="divide-y divide-outline-variant">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <Diamond size={20} />
                  </div>
                  <div>
                    <p className="font-bold">แผนพรีเมียม (Premium)</p>
                    <p className="text-on-surface-variant text-sm">542 สมาชิก</p>
                  </div>
                </div>
                <p className="font-bold">฿1,490/ด.</p>
              </div>
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="font-bold">แผนเริ่มต้น (Starter)</p>
                    <p className="text-on-surface-variant text-sm">328 สมาชิก</p>
                  </div>
                </div>
                <p className="font-bold">฿590/ด.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Sidebar */}
        <div className="lg:col-span-1">
          <div className="card sticky top-8">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center">
              <h2 className="text-lg font-bold">กิจกรรมล่าสุด</h2>
              <button className="text-on-surface-variant hover:text-on-surface"><MoreVertical size={20} /></button>
            </div>
            <div className="p-2 space-y-1">
              {[
                { name: 'อานนท์ ใจดี', action: 'สมัครใช้งาน', target: 'แผนพรีเมียม', time: '2 นาทีที่แล้ว', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
                { name: 'ศิริพร พันธุ์ดี', action: 'อัปเดตวิธีการชำระเงิน', target: '', time: '15 นาทีที่แล้ว', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
              ].map((act, i) => (
                <div key={i} className="flex items-start gap-4 p-4 hover:bg-surface-container-low rounded-md transition-colors cursor-pointer">
                  <img src={act.img} className="w-10 h-10 rounded-full object-cover shrink-0" alt="" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug">
                      <span className="font-bold">{act.name}</span> {act.action} <span className="text-primary font-medium">{act.target}</span>
                    </p>
                    <p className="text-on-surface-variant text-xs mt-1">{act.time}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-4 p-4 hover:bg-surface-container-low rounded-md transition-colors">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
                  <Bell size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug">การต่ออายุสมาชิกไม่สำเร็จสำหรับ <span className="font-bold">มานะ ขยัน</span></p>
                  <p className="text-on-surface-variant text-xs mt-1">1 ชั่วโมงที่แล้ว</p>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-outline-variant">
              <button 
                onClick={handleLoadActivities}
                disabled={isLoadingActivities}
                className="w-full py-2 text-primary font-bold text-sm rounded-md hover:bg-surface-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoadingActivities ? (
                  <>
                    <RefreshCw className="animate-spin" size={16} />
                    <span>กำลังโหลด...</span>
                  </>
                ) : (
                  <span>ดูกิจกรรมทั้งหมด</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MembersView = ({ onSelectMember, members, onAdd }: { onSelectMember: (m: Member) => void; members: Member[]; onAdd: (m: Omit<Member, 'id' | 'joinDate'>) => void }) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [planFilter, setPlanFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof Member; direction: 'asc' | 'desc' } | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  const filteredMembers = useMemo(() => {
    let result = members.filter(member => {
      const matchStatus = statusFilter === 'All' || 
        (statusFilter === 'active' && member.status === 'active') || 
        (statusFilter === 'inactive' && member.status === 'inactive');
      
      const matchPlan = planFilter === 'All' || member.plan === planFilter;
      
      const matchSearch = member.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) || 
                          member.email.toLowerCase().includes(debouncedSearchQuery.toLowerCase());

      return matchStatus && matchPlan && matchSearch;
    });

    if (sortConfig !== null) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [statusFilter, planFilter, searchQuery, sortConfig, members]);

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const displayedMembers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredMembers.slice(start, start + itemsPerPage);
  }, [filteredMembers, currentPage]);

  const requestSort = (key: keyof Member) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: keyof Member) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown size={14} className="ml-1 opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp size={14} className="ml-1 text-primary" /> 
      : <ChevronDown size={14} className="ml-1 text-primary" />;
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Status', 'Plan', 'Role', 'Join Date'];
    const csvRows = [
      headers.join(','),
      ...filteredMembers.map(m => [
        m.id,
        `"${m.name}"`,
        m.email,
        m.status,
        m.plan,
        m.role,
        m.joinDate
      ].join(','))
    ];
    
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `members_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">สมาชิก</h1>
        <div className="flex gap-2">
          <button 
            className="flex items-center justify-center gap-2 px-4 py-2 bg-surface-container border border-outline-variant rounded-md text-sm font-bold hover:bg-surface-container-high transition-colors"
            onClick={handleExportCSV}
          >
            <Download size={18} />
            <span>ส่งออก CSV</span>
          </button>
          <button className="btn-primary" onClick={() => setIsAdding(true)}>
            <Plus size={18} />
            <span>เพิ่มสมาชิก</span>
          </button>
        </div>
      </header>

      {/* Add Member Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="card w-full max-w-md p-8 relative z-10"
            >
              <h2 className="text-2xl font-bold mb-6">เพิ่มสมาชิกใหม่</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                onAdd({
                  name: formData.get('name') as string,
                  email: formData.get('email') as string,
                  status: formData.get('status') as 'active' | 'inactive',
                  plan: formData.get('plan') as 'Premium' | 'Starter',
                  role: formData.get('role') as 'User' | 'Admin',
                });
                setIsAdding(false);
              }} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold">ชื่อ-นามสกุล</label>
                  <input name="name" required type="text" className="w-full px-4 py-3 border border-outline-variant rounded-md outline-none focus:ring-2 focus:ring-primary h-12" placeholder="ระบุชื่อภาษาไทยหรืออังกฤษ" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">อีเมล</label>
                  <input name="email" required type="email" className="w-full px-4 py-3 border border-outline-variant rounded-md outline-none focus:ring-2 focus:ring-primary h-12" placeholder="example@email.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">สถานะ</label>
                    <select name="status" className="w-full px-4 py-3 border border-outline-variant rounded-md outline-none focus:ring-2 focus:ring-primary h-12">
                      <option value="active">ใช้งานอยู่</option>
                      <option value="inactive">ไม่ได้ใช้งาน</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">แผนการใช้งาน</label>
                    <select name="plan" className="w-full px-4 py-3 border border-outline-variant rounded-md outline-none focus:ring-2 focus:ring-primary h-12">
                      <option value="Premium">Premium</option>
                      <option value="Starter">Starter</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">บทบาท (Role)</label>
                    <select name="role" className="w-full px-4 py-3 border border-outline-variant rounded-md outline-none focus:ring-2 focus:ring-primary h-12">
                      <option value="User">ผู้ใช้งานทั่วไป (User)</option>
                      <option value="Admin">ผู้ดูแลระบบ (Admin)</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button type="button" onClick={() => setIsAdding(false)} className="btn-secondary flex-1">ยกเลิก</button>
                  <button type="submit" className="btn-primary flex-1">ยืนยัน</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            type="text" 
            placeholder="ค้นหาสมาชิก..." 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-md focus:outline-none focus:ring-2 focus:ring-primary-container"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-md text-sm font-medium focus:ring-2 focus:ring-primary-container outline-none"
          >
            <option value="All">สถานะ: ทั้งหมด</option>
            <option value="active">ใช้งานอยู่</option>
            <option value="inactive">ไม่ได้ใช้งาน</option>
          </select>
          <select 
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-surface-container-lowest border border-outline-variant px-4 py-2 rounded-md text-sm font-medium focus:ring-2 focus:ring-primary-container outline-none"
          >
            <option value="All">แผนการใช้งาน: ทั้งหมด</option>
            <option value="Premium">Premium</option>
            <option value="Starter">Starter</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Table */}
        <div className="lg:col-span-3 card overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container text-on-surface-variant text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 cursor-pointer hover:text-on-surface transition-colors" onClick={() => requestSort('name')}>
                    <div className="flex items-center">
                      สมาชิก {getSortIcon('name')}
                    </div>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-on-surface transition-colors" onClick={() => requestSort('email')}>
                    <div className="flex items-center">
                      อีเมล {getSortIcon('email')}
                    </div>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-on-surface transition-colors" onClick={() => requestSort('status')}>
                    <div className="flex items-center">
                      สถานะ {getSortIcon('status')}
                    </div>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-on-surface transition-colors" onClick={() => requestSort('joinDate')}>
                    <div className="flex items-center">
                      วันที่เข้าร่วม {getSortIcon('joinDate')}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-right">การจัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {displayedMembers.length > 0 ? (
                  displayedMembers.map((member) => (
                    <tr 
                      key={member.id} 
                      className="hover:bg-surface-container-low transition-colors cursor-pointer group"
                      onClick={() => onSelectMember(member)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary font-bold">
                            {member.name.charAt(0)}
                          </div>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-on-surface">{member.name}</span>
                              {member.role === 'Admin' && <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-sm font-bold uppercase">Admin</span>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant text-sm">{member.email}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          member.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {member.status === 'active' ? 'ใช้งานอยู่' : 'ไม่ได้ใช้งาน'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant text-sm">{member.joinDate}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-on-surface-variant hover:text-primary p-2 rounded-full hover:bg-surface-container transition-colors">
                          <Edit size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant font-medium">
                      ไม่พบข้อมูลสมาชิกที่ตรงกับเงื่อนไข
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-auto flex items-center justify-between px-6 py-4 border-t border-outline-variant bg-surface-container-low">
            <p className="text-xs text-on-surface-variant font-medium">
              รายการที่ {filteredMembers.length > 0 ? ((currentPage - 1) * itemsPerPage + 1) : 0} - {Math.min(currentPage * itemsPerPage, filteredMembers.length)} จาก {filteredMembers.length}
            </p>
            <div className="flex gap-1 items-center">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-md border border-outline-variant hover:bg-surface-container disabled:opacity-30 transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-md text-xs font-bold transition-all ${
                    currentPage === i + 1 
                      ? 'bg-primary text-white shadow-md' 
                      : 'hover:bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="p-2 rounded-md border border-outline-variant hover:bg-surface-container shadow-sm disabled:opacity-30 transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Activity Feed Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-bold tracking-tight px-1">กิจกรรมล่าสุด</h2>
          <div className="card p-4 space-y-4">
            {[
              { id: 1, name: 'อานนท์ ใจดี', action: 'เปลี่ยนแผน', detail: 'อัปเกรดเป็น Premium', time: '10 นาทีที่แล้ว', type: 'plan' },
              { id: 2, name: 'Alice Liang', action: 'เข้าสู่ระบบ', detail: 'ผ่านเบราว์เซอร์ Chrome', time: '1 ชั่วโมงที่แล้ว', type: 'login' },
              { id: 3, name: 'Robert Harris', action: 'อัปเดตข้อมูล', detail: 'แก้ไขข้อมูลการติดต่อ', time: '2 ชั่วโมงที่แล้ว', type: 'update' },
              { id: 4, name: 'Jane Smith', action: 'ยกเลิกแผน', detail: 'เปลี่ยนเป็นแผน Starter', time: 'เมื่อวานนี้', type: 'cancel' },
            ].map(activity => (
              <div key={activity.id} className="relative pl-4 pb-4 border-l-2 border-surface-container-high last:border-transparent last:pb-0">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary ring-4 ring-white"></div>
                <p className="text-sm font-bold leading-none">{activity.name}</p>
                <p className="text-xs mt-1 text-on-surface-variant">
                  <span className="font-semibold text-on-surface">{activity.action}</span> - {activity.detail}
                </p>
                <span className="text-[10px] uppercase font-bold text-outline mt-2 block">{activity.time}</span>
              </div>
            ))}
            <button className="w-full text-center text-xs font-bold text-primary pt-2 hover:underline">
              ดูกิจกรรมทั้งหมด &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileView = ({ member, onBack, onUpdate }: { member: Member | null; onBack: () => void; onUpdate: (m: Member) => void }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'activity'>('info');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Member | null>(member);
  
  if (!member) return null;

  const handleSave = () => {
    if (editData) {
      onUpdate(editData);
      setIsEditing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onBack}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-lg h-full bg-surface shadow-2xl flex flex-col z-10 overflow-y-auto"
      >
        <div className="p-6 md:p-8 space-y-8">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-2xl font-extrabold tracking-tight">โปรไฟล์สมาชิก</h1>
            </div>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className={`btn-primary !px-5 !py-2.5 ${isEditing ? 'bg-green-600' : ''}`}
            >
              {isEditing ? <Check size={18} /> : <Edit size={18} />}
              <span>{isEditing ? 'บันทึก' : 'แก้ไขโปรไฟล์'}</span>
            </button>
          </header>

          {/* Profile Header */}
          <div className="card p-8 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-linear-to-br from-indigo-100 to-pink-100 flex items-center justify-center border-4 border-white shadow-xl mb-4 overflow-hidden">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.id}`} alt="" className="object-cover w-full h-full" referrerPolicy="no-referrer" />
            </div>
        {isEditing ? (
          <div className="w-full max-w-xs space-y-2">
            <input 
              className="w-full text-center text-3xl font-extrabold tracking-tight border-b-2 border-primary outline-none bg-transparent"
              value={editData?.name}
              onChange={(e) => setEditData(prev => prev ? { ...prev, name: e.target.value } : null)}
            />
          </div>
        ) : (
          <h2 className="text-3xl font-extrabold tracking-tight underline decoration-pink-500 decoration-4 underline-offset-4">{member.name}</h2>
        )}
        <div className="flex items-center gap-2 mt-4">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <select
                className="bg-pink-100 text-pink-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest outline-none cursor-pointer"
                value={editData?.plan}
                onChange={(e) => setEditData(prev => prev ? { ...prev, plan: e.target.value as 'Premium' | 'Starter' } : null)}
              >
                <option value="Premium">Premium</option>
                <option value="Starter">Starter</option>
              </select>
              <select
                className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest outline-none cursor-pointer"
                value={editData?.role}
                onChange={(e) => setEditData(prev => prev ? { ...prev, role: e.target.value as 'Admin' | 'User' } : null)}
              >
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>
            </div>
          ) : (
            <>
              <span className="bg-pink-100 text-pink-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                {member.plan}
              </span>
              {member.role === 'Admin' && (
                <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Admin
                </span>
              )}
            </>
          )}
        </div>
        <div className="mt-2 text-slate-500 text-sm font-semibold">
           เข้าร่วมเมื่อ {member.joinDate}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-outline-variant">
        <div className="flex gap-8">
          <button 
            onClick={() => setActiveTab('info')}
            className={`pb-4 text-sm font-bold transition-all border-b-2 ${
              activeTab === 'info' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'
            }`}
          >
            ข้อมูลพื้นฐาน
          </button>
          <button 
            onClick={() => setActiveTab('activity')}
            className={`pb-4 text-sm font-bold transition-all border-b-2 ${
              activeTab === 'activity' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'
            }`}
          >
            กิจกรรม
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'info' ? (
          <motion.div 
            key="info"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              <h3 className="text-lg font-bold">รายละเอียดการติดต่อ</h3>
              <div className="card p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-surface-container-high flex items-center justify-center text-primary">
                    <Mail size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">อีเมล</p>
                    {isEditing ? (
                      <input 
                        className="w-full font-medium border-b border-primary outline-none"
                        value={editData?.email}
                        onChange={(e) => setEditData(prev => prev ? { ...prev, email: e.target.value } : null)}
                      />
                    ) : (
                      <p className="font-medium">{member.email}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-surface-container-high flex items-center justify-center text-primary">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">เบอร์โทรศัพท์</p>
                    <p className="font-medium">+66 81 234 5678</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-bold">ระดับการสมัครสมาชิก</h3>
              <div className="card border-none bg-linear-to-br from-indigo-600 to-indigo-800 text-white p-8 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-white/70 text-xs font-bold uppercase tracking-widest">แผนปัจจุบัน</p>
                  <p className="text-3xl font-extrabold mt-1">{member.plan === 'Premium' ? 'เอ็นเตอร์ไพรส์ พลัส' : 'เริ่มต้น พลัส'}</p>
                  <div className="flex items-center gap-2 mt-4 text-sm text-white/80">
                    <CheckCircle size={16} />
                    <span>วันที่ต่ออายุ: 12 ต.ค. 2024</span>
                  </div>
                </div>
                <button className="mt-8 w-full py-4 bg-white text-indigo-700 font-extrabold rounded-md shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">
                  อัปเกรดแผนการใช้งาน
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="activity"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="card p-6"
          >
            <p className="text-on-surface-variant text-center py-12">ไม่พบกิจกรรมที่ผิดปกติในช่วงนี้</p>
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

const SettingsView = ({ logoUrl, onLogoChange }: { logoUrl: string | null; onLogoChange: (url: string | null) => void }) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncComplete, setSyncComplete] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setSyncComplete(false);
    
    // Simulate sync
    setTimeout(() => {
      setIsSyncing(false);
      setSyncComplete(true);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSyncComplete(false), 3000);
    }, 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onLogoChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      <header>
        <h1 className="text-3xl font-bold">การตั้งค่าองค์กร</h1>
      </header>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold">แบรนด์องค์กร</h2>
          <div className="card p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-surface-container rounded-md flex items-center justify-center border-2 border-dashed border-outline-variant relative overflow-hidden">
                {logoUrl ? (
                  <img src={logoUrl} className="w-full h-full object-contain" alt="Logo" />
                ) : (
                  <Diamond size={32} className="text-outline" />
                )}
              </div>
              <div className="flex-1 space-y-3">
                <p className="font-bold">โลโก้องค์กร</p>
                <p className="text-sm text-on-surface-variant italic">อัปโหลดไฟล์ PNG หรือ SVG เพื่อแสดงบนแถบเมนูด้านซ้ายและในรายงาน (แนะนำขนาด 1:1)</p>
                <div className="flex gap-2">
                  <label className="btn-secondary text-sm cursor-pointer border border-outline-variant">
                    อัปโหลดรูป
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                  {logoUrl && (
                    <button onClick={() => onLogoChange(null)} className="text-sm text-red-600 font-bold px-4 py-2 hover:bg-red-50 rounded-md transition-colors">
                      ลบออก
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">Quick Actions</h2>
          <div className="card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">Re-sync all member data</p>
                <p className="text-sm text-on-surface-variant">Update and synchronize all member profiles and subscription data with the central database.</p>
              </div>
              <button 
                onClick={handleSync}
                disabled={isSyncing}
                className={`flex items-center gap-2 px-6 py-3 rounded-md font-bold transition-all min-w-[160px] justify-center ${
                  syncComplete 
                    ? 'bg-green-100 text-green-700' 
                    : isSyncing 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'btn-primary'
                }`}
              >
                {isSyncing ? (
                  <RefreshCw className="animate-spin" size={18} />
                ) : syncComplete ? (
                  <Check size={18} />
                ) : (
                  <RefreshCw size={18} />
                )}
                <span>{isSyncing ? 'กำลังซิงค์...' : syncComplete ? 'ซิงค์สำเร็จ' : 'เริ่มการซิงค์'}</span>
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">ข้อมูลทั่วไป</h2>
          <div className="card p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">ชื่อองค์กร</label>
                <input type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-primary-container outline-none" defaultValue="Acme Corp" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">เว็บไซต์</label>
                <input type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-primary-container outline-none" defaultValue="https://acme.co" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">การแจ้งเตือน</h2>
          <div className="card divide-y divide-outline-variant">
            {[
              { label: 'แจ้งเตือนเมื่อต่ออายุสมาชิก', desc: 'ส่งอีเมลเมื่อมีการชำระเงินสำเร็จ' },
              { label: 'สรุปการลงทะเบียนใหม่รายวัน', desc: 'รายงานจำนวนสมาชิกใหม่ที่สมัครต่อวัน' },
            ].map((pref, i) => (
              <div key={i} className="p-6 flex items-center justify-between">
                <div>
                  <p className="font-bold">{pref.label}</p>
                  <p className="text-sm text-on-surface-variant">{pref.desc}</p>
                </div>
                <div className="w-11 h-6 bg-primary-container rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 pb-12 text-on-primary-container">
          <div className="flex gap-4">
            <button className="btn-primary flex-1">บันทึกการเปลี่ยนแปลง</button>
            <button className="btn-secondary flex-1 border border-outline-variant">ยกเลิก</button>
          </div>
        </section>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  const handleAddMember = (newMember: Omit<Member, 'id' | 'joinDate'>) => {
    const member: Member = {
      ...newMember,
      id: Math.random().toString(36).substr(2, 9),
      joinDate: new Date().toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
    setMembers([member, ...members]);
  };

  const handleUpdateMember = (updatedMember: Member) => {
    setMembers(members.map(m => m.id === updatedMember.id ? updatedMember : m));
    if (selectedMember?.id === updatedMember.id) {
      setSelectedMember(updatedMember);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView onSelectMember={setSelectedMember} members={members} />;
      case 'members': return <MembersView onSelectMember={setSelectedMember} members={members} onAdd={handleAddMember} />;
      case 'settings': return <SettingsView logoUrl={logoUrl} onLogoChange={setLogoUrl} />;
      default: return <DashboardView onSelectMember={setSelectedMember} members={members} />;
    }
  };

  const navItems = [
    { id: 'dashboard' as View, label: 'หน้าแรก', icon: LayoutDashboard },
    { id: 'members' as View, label: 'สมาชิก', icon: Users },
    { id: 'reports' as any, label: 'รายงาน', icon: PieChart },
    { id: 'settings' as View, label: 'ตั้งค่า', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-surface">
      {/* Sidebar - Large Screens */}
      <aside className="hidden md:flex w-64 bg-surface-container-lowest border-r border-outline-variant flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10 px-2">
          {logoUrl ? (
             <img src={logoUrl} className="w-10 h-10 object-contain rounded-md" alt="Logo" />
          ) : (
            <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-pink-500 rounded-md flex items-center justify-center shadow-lg">
              <Diamond className="text-white" size={24} />
            </div>
          )}
          <span className="font-extrabold text-xl tracking-tighter gradient-text">
            {logoUrl ? 'TEAMSPACE' : 'VIBEBASE'}
          </span>
        </div>
        
        <nav className="flex-1 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setSelectedMember(null);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-bold transition-all ${
                currentView === item.id && !selectedMember
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-outline-variant">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-bold text-red-600 hover:bg-red-50 transition-all">
            <LogOut size={20} />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Header - Mobile & Shared */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-outline-variant md:bg-transparent md:border-none">
          <div className="flex items-center justify-between p-4 md:px-8 md:py-6">
            <div className="md:hidden flex items-center gap-2">
               <Diamond className="text-primary" size={24} />
               <h2 className="font-bold text-lg">MS Dashboard</h2>
            </div>
            <div className="hidden md:flex flex-1" />
            <div className="flex items-center gap-4">
              <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="h-8 w-[1px] bg-outline-variant hidden md:block"></div>
              <div className="flex items-center gap-3 cursor-pointer p-1 rounded-full hover:bg-surface-container-low transition-colors">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <UserIcon size={18} className="text-on-surface-variant" />
                </div>
                <span className="hidden lg:inline text-sm font-bold">Admin User</span>
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 px-4 py-6 md:px-8 md:py-8 lg:max-w-7xl lg:mx-auto w-full pb-24 md:pb-8">
          {renderContent()}
        </div>

        <AnimatePresence>
          {selectedMember && (
            <ProfileView 
              member={selectedMember} 
              onBack={() => setSelectedMember(null)} 
              onUpdate={handleUpdateMember} 
            />
          )}
        </AnimatePresence>

        {/* Mobile Navbar */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-outline-variant flex justify-around p-3 pb-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setSelectedMember(null);
              }}
              className={`flex flex-col items-center gap-1 flex-1 transition-all ${
                currentView === item.id && !selectedMember
                  ? 'text-primary' 
                  : 'text-on-surface-variant'
              }`}
            >
              <item.icon size={24} strokeWidth={2} />
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}
