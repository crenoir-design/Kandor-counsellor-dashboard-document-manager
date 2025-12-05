/**
 * Component Library
 * 
 * A comprehensive showcase of all reusable components with the finalized design system.
 * This page demonstrates the design patterns, components, and interactions for developers.
 */

import { useState } from 'react';
import { Search, FileText, AlertCircle, CheckCircle, Clock, Download, Eye, Trash2, Upload, Star, Filter, Users, Calendar, LayoutGrid, Table2, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { useStyle } from './StyleProvider';
import { motion } from 'motion/react';
import { CursorEffects } from './CursorEffects';
import { cn } from './ui/utils';

export default function ComponentLibrary() {
  const style = useStyle();
  const [activeTab, setActiveTab] = useState('buttons');

  const tabs = [
    { id: 'buttons', label: 'Buttons & CTAs', icon: <Eye className="w-4 h-4" /> },
    { id: 'cards', label: 'Cards', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'search', label: 'Search Bars', icon: <Search className="w-4 h-4" /> },
    { id: 'badges', label: 'Badges & Tags', icon: <Star className="w-4 h-4" /> },
    { id: 'animations', label: 'Animations', icon: <Upload className="w-4 h-4" /> },
  ];

  return (
    <div className={`min-h-screen ${style.bgPrimary} p-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-4xl ${style.textPrimary} mb-2`}>Component Library</h1>
          <p className={`text-lg ${style.textSecondary}`}>
            Finalized Design System: Light Mode + Glass Effect + Animations
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge className="bg-[#573B76] text-white">Light Mode</Badge>
            <Badge className="bg-[#FF8C42] text-white">Glass Effect</Badge>
            <Badge className="bg-emerald-600 text-white">Wave Animation</Badge>
            <Badge className="bg-blue-600 text-white">Cursor Effects</Badge>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-2 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
          <div className="flex items-center gap-2 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg transition-all',
                  activeTab === tab.id
                    ? 'bg-[#573B76] text-white'
                    : `${style.textSecondary} hover:${style.textPrimary} hover:bg-gradient-to-br hover:from-[#F9F7FB] hover:to-[#F3F0F7]`
                )}
              >
                {tab.icon}
                <span className="text-sm">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Buttons & CTAs */}
          {activeTab === 'buttons' && (
            <section>
              <h2 className={`text-2xl ${style.textPrimary} mb-4`}>Buttons & CTAs</h2>
              
              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Primary Buttons (Purple)</h3>
                <div className="flex flex-wrap gap-4">
                  <Button className={`${style.accentPrimary} ${style.accentHover} text-white ${style.borderRadius.button}`}>
                    Primary Action
                  </Button>
                  <Button className={`${style.accentPrimary} ${style.accentHover} text-white ${style.borderRadius.button}`}>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Documents
                  </Button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 ${style.accentPrimary} ${style.accentHover} text-white ${style.borderRadius.button} ${style.shadow.button} transition-all`}
                  >
                    Hover Animation
                  </motion.button>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded`}>
                    {`<Button className="bg-[#573B76] hover:bg-[#6B4A8F] text-white rounded-lg">Primary Action</Button>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Secondary Buttons (Orange)</h3>
                <div className="flex flex-wrap gap-4">
                  <Button className={`${style.accentOrange} ${style.accentOrangeHover} text-white ${style.borderRadius.button}`}>
                    Secondary Action
                  </Button>
                  <Button className={`${style.accentOrange} ${style.accentOrangeHover} text-white ${style.borderRadius.button}`}>
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Alert Action
                  </Button>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded`}>
                    {`<Button className="bg-[#FF8C42] hover:bg-[#FF9D5C] text-white rounded-lg">Secondary Action</Button>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Icon Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button className={`w-10 h-10 p-0 bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.button} hover:border-[#573B76]`}>
                    <Search className="w-4 h-4" />
                  </Button>
                  <Button className={`w-10 h-10 p-0 bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.button} hover:border-[#573B76]`}>
                    <Filter className="w-4 h-4" />
                  </Button>
                  <Button className={`w-10 h-10 p-0 bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.button} hover:border-[#573B76]`}>
                    <Star className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </section>
          )}

          {/* Cards */}
          {activeTab === 'cards' && (
            <section>
              <h2 className={`text-2xl ${style.textPrimary} mb-4`}>Cards</h2>
              
              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Stat Cards with Cursor Effects</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Card 1: Stroke/Border Animation */}
                  <CursorEffects
                    enabled={true}
                    effectType="border"
                    className="h-full"
                  >
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card} ${style.shadow.hover} transition-all cursor-pointer`}
                      style={{ backdropFilter: style.backdropBlur }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 ${style.borderRadius.button} bg-[#573B76]/20`}>
                          <Users className="w-5 h-5 text-[#573B76]" />
                        </div>
                        <span className={`text-xs ${style.textSecondary}`}>+12 this month</span>
                      </div>
                      <p className={`${style.textSecondary} text-sm mb-1`}>Total Students</p>
                      <p className={`${style.textPrimary} text-3xl`}>156</p>
                      <p className={`text-xs ${style.textMuted} mt-2`}>Stroke Border Effect</p>
                    </motion.div>
                  </CursorEffects>

                  {/* Card 2: Gradient Following Cursor */}
                  <CursorEffects
                    enabled={true}
                    effectType="gradient"
                    className="h-full"
                  >
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card} ${style.shadow.hover} transition-all cursor-pointer`}
                      style={{ backdropFilter: style.backdropBlur }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 ${style.borderRadius.button} bg-[#FF8C42]/20`}>
                          <FileText className="w-5 h-5 text-[#FF8C42]" />
                        </div>
                        <span className={`text-xs ${style.textSecondary}`}>+89 this week</span>
                      </div>
                      <p className={`${style.textSecondary} text-sm mb-1`}>Documents</p>
                      <p className={`${style.textPrimary} text-3xl`}>2,347</p>
                      <p className={`text-xs ${style.textMuted} mt-2`}>Gradient Following Effect</p>
                    </motion.div>
                  </CursorEffects>

                  {/* Card 3: Both Effects Combined */}
                  <CursorEffects
                    enabled={true}
                    effectType="both"
                    className="h-full"
                  >
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card} ${style.shadow.hover} transition-all cursor-pointer`}
                      style={{ backdropFilter: style.backdropBlur }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 ${style.borderRadius.button} bg-rose-500/20`}>
                          <AlertTriangle className="w-5 h-5 text-rose-600" />
                        </div>
                        <span className={`text-xs ${style.textSecondary}`}>3 critical</span>
                      </div>
                      <p className={`${style.textSecondary} text-sm mb-1`}>Alerts</p>
                      <p className={`${style.textPrimary} text-3xl`}>8</p>
                      <p className={`text-xs ${style.textMuted} mt-2`}>Both Effects Combined</p>
                    </motion.div>
                  </CursorEffects>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 rounded`}>
                    {`<CursorEffects enabled={true} effectType="border"> {/* Stroke animation */}
<CursorEffects enabled={true} effectType="gradient"> {/* Gradient following cursor */}
<CursorEffects enabled={true} effectType="both"> {/* Both effects */}`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Document Card with Hover Gradient</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CursorEffects
                    enabled={true}
                    effectType="wave"
                    className="h-full"
                  >
                    <div className={`h-full bg-gradient-to-br from-white to-gray-50/50 dark:${style.bgTertiary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.hover} overflow-hidden transition-all duration-200 group cursor-pointer`}>
                      {/* Document Preview */}
                      <div className={`relative h-32 bg-white dark:${style.bgPrimary} flex items-center justify-center border-b ${style.borderDefault}`}>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <FileText className="w-12 h-12 text-purple-500/40 relative z-10" />
                      </div>
                      {/* Document Info */}
                      <div className="p-4">
                        <h5 className={`text-sm ${style.textPrimary} mb-2`}>passport_scan.pdf</h5>
                        <div className="flex items-center gap-2 text-xs mb-3">
                          <Clock className={`w-3 h-3 ${style.textSecondary}`} />
                          <span className={style.textSecondary}>Jan 22, 2024</span>
                          <span className={style.textMuted}>•</span>
                          <span className={style.textSecondary}>2.4 MB</span>
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs">Valid</Badge>
                      </div>
                    </div>
                  </CursorEffects>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded overflow-x-auto`}>
                    {`<div className="group cursor-pointer">
  <div className="relative">
    <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
</div>`}
                  </code>
                </div>
              </div>
            </section>
          )}

          {/* Search Bars */}
          {activeTab === 'search' && (
            <section>
              <h2 className={`text-2xl ${style.textPrimary} mb-4`}>Search Bars</h2>
              
              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Large Search Bar (Homepage)</h3>
                <div className={`relative flex items-center bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.card} overflow-hidden hover:border-[#573B76] transition-all ${style.shadow.card}`}>
                  <Search className={`absolute left-5 w-5 h-5 ${style.textSecondary}`} />
                  <Input
                    placeholder="Search students by name or grade..."
                    className={`pl-14 pr-16 bg-transparent border-0 text-sm h-14 ${style.borderRadius.card} focus-visible:ring-0 focus-visible:ring-offset-0 ${style.textPrimary}`}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`absolute right-2 w-10 h-10 ${style.accentPrimary} ${style.borderRadius.button} flex items-center justify-center cursor-pointer transition-all`}
                  >
                    <Search className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded overflow-x-auto`}>
                    {`<div className="relative flex items-center bg-white dark:bg-gray-800 border rounded-xl h-14 hover:border-[#573B76]">
  <Search className="absolute left-5 w-5 h-5" />
  <Input className="pl-14 bg-transparent border-0" placeholder="Search..." />
  <button className="absolute right-2 w-10 h-10 bg-[#573B76] rounded-lg">
    <Search className="w-5 h-5 text-white" />
  </button>
</div>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Small Search Bar (Document Vault)</h3>
                <div className="flex-1 relative max-w-md">
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${style.textMuted}`} />
                  <Input
                    type="text"
                    placeholder="Search documents..."
                    className={`pl-10 h-9 bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.input} ${style.textPrimary} focus:outline-none focus:border-[#573B76] transition-colors`}
                  />
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded`}>
                    {`<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
  <Input className="pl-10 h-9 bg-white dark:bg-gray-800 border rounded-lg focus:border-[#573B76]" />
</div>`}
                  </code>
                </div>
              </div>
            </section>
          )}

          {/* Badges & Tags */}
          {activeTab === 'badges' && (
            <section>
              <h2 className={`text-2xl ${style.textPrimary} mb-4`}>Badges & Tags</h2>
              
              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Status Badges</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Valid
                  </Badge>
                  <Badge className="bg-amber-100 text-amber-700 border border-amber-300">
                    <Clock className="w-3 h-3 mr-1" />
                    Pending
                  </Badge>
                  <Badge className="bg-rose-100 text-rose-700 border border-rose-300">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Expired
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-700 border border-blue-300">
                    <FileText className="w-3 h-3 mr-1" />
                    Final
                  </Badge>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded`}>
                    {`<Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300">Valid</Badge>
<Badge className="bg-amber-100 text-amber-700 border border-amber-300">Pending</Badge>
<Badge className="bg-rose-100 text-rose-700 border border-rose-300">Expired</Badge>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Filter Tabs</h3>
                <div className="flex flex-wrap gap-2">
                  <Button className="h-8 text-xs rounded-lg px-4 bg-[#573B76] text-white hover:bg-[#6B4A8F]">
                    All (24)
                  </Button>
                  <Button className="h-8 text-xs rounded-lg px-4 bg-white text-gray-700 border border-gray-200 hover:border-[#573B76]">
                    Inactive Tab
                  </Button>
                  <Button className="h-8 text-xs rounded-lg px-4 bg-emerald-600 text-white hover:bg-emerald-700">
                    Valid
                  </Button>
                  <Button className="h-8 text-xs rounded-lg px-4 bg-amber-600 text-white hover:bg-amber-700">
                    Needs Approval
                  </Button>
                  <Button className="h-8 text-xs rounded-lg px-4 bg-rose-600 text-white hover:bg-rose-700">
                    Needs Attention
                  </Button>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Count Badges</h3>
                <div className="flex flex-wrap gap-3">
                  <div className={`flex items-center gap-2 px-4 py-2 ${style.borderRadius.button} bg-white dark:bg-gray-800 border ${style.borderDefault}`}>
                    <span className={`text-sm ${style.textSecondary} whitespace-nowrap`}>1 of 6</span>
                  </div>
                  <Badge className="bg-rose-100 text-rose-800 border border-rose-300">
                    24
                  </Badge>
                  <Badge className="bg-amber-100 text-amber-700 border border-amber-300">
                    12 to verify
                  </Badge>
                </div>
              </div>
            </section>
          )}

          {/* Animations */}
          {activeTab === 'animations' && (
            <section>
              <h2 className={`text-2xl ${style.textPrimary} mb-4`}>Animations</h2>
              
              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Hover Effects</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.hover} transition-all cursor-pointer text-center`}
                  >
                    <p className={`text-sm ${style.textPrimary}`}>Hover me (y: -4)</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.hover} transition-all cursor-pointer text-center`}
                  >
                    <p className={`text-sm ${style.textPrimary}`}>Hover me (scale: 1.05)</p>
                  </motion.div>
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.hover} transition-all cursor-pointer text-center`}
                  >
                    <p className={`text-sm ${style.textPrimary}`}>Click me (scale: 0.95)</p>
                  </motion.div>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 dark:bg-gray-800 rounded`}>
                    {`<motion.div whileHover={{ y: -4 }}>Hover Effect</motion.div>
<motion.div whileHover={{ scale: 1.05 }}>Scale Effect</motion.div>
<motion.div whileTap={{ scale: 0.95 }}>Click Effect</motion.div>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Gradient Hover Overlay</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="group relative h-32 bg-white rounded-xl border border-gray-200 overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10 flex items-center justify-center h-full">
                      <FileText className="w-12 h-12 text-purple-500/40" />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 rounded overflow-x-auto`}>
                    {`<div className="group relative">
  <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  <div className="relative z-10">Content</div>
</div>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Cursor Effects (Stroke Border Animation)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CursorEffects
                    enabled={true}
                    effectType="border"
                  >
                    <div className={`bg-gradient-to-br from-white to-gray-50/50 ${style.borderRadius.card} border ${style.borderDefault} p-12 cursor-pointer`}>
                      <div className="flex flex-col items-center justify-center gap-3">
                        <Users className="w-12 h-12 text-[#573B76]" />
                        <p className={`text-sm ${style.textPrimary} text-center`}>Move your cursor around the edges</p>
                        <p className={`text-xs ${style.textMuted} text-center`}>Animated purple border follows cursor</p>
                      </div>
                    </div>
                  </CursorEffects>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 rounded`}>
                    {`<CursorEffects enabled={true} effectType="border">
  <div>Stroke border animation</div>
</CursorEffects>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 mb-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Cursor Effects (Gradient Following)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CursorEffects
                    enabled={true}
                    effectType="gradient"
                  >
                    <div className={`bg-gradient-to-br from-white to-gray-50/50 ${style.borderRadius.card} border ${style.borderDefault} p-12 cursor-pointer`}>
                      <div className="flex flex-col items-center justify-center gap-3">
                        <FileText className="w-12 h-12 text-[#FF8C42]" />
                        <p className={`text-sm ${style.textPrimary} text-center`}>Move your cursor over the card</p>
                        <p className={`text-xs ${style.textMuted} text-center`}>Purple gradient follows your cursor</p>
                      </div>
                    </div>
                  </CursorEffects>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 rounded`}>
                    {`<CursorEffects enabled={true} effectType="gradient">
  <div>Gradient following cursor</div>
</CursorEffects>`}
                  </code>
                </div>
              </div>

              <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 ${style.shadow.card}`} style={{ backdropFilter: style.backdropBlur }}>
                <h3 className={`text-lg ${style.textPrimary} mb-4`}>Cursor Effects (Both Combined)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CursorEffects
                    enabled={true}
                    effectType="both"
                  >
                    <div className={`bg-gradient-to-br from-white to-gray-50/50 ${style.borderRadius.card} border ${style.borderDefault} p-12 cursor-pointer`}>
                      <div className="flex flex-col items-center justify-center gap-3">
                        <AlertTriangle className="w-12 h-12 text-rose-600" />
                        <p className={`text-sm ${style.textPrimary} text-center`}>Ultimate cursor effect!</p>
                        <p className={`text-xs ${style.textMuted} text-center`}>Both stroke border AND gradient</p>
                      </div>
                    </div>
                  </CursorEffects>
                </div>
                <div className="mt-4">
                  <code className={`text-xs ${style.textSecondary} block p-3 bg-gray-100 rounded`}>
                    {`<CursorEffects enabled={true} effectType="both">
  <div>Both effects combined</div>
</CursorEffects>`}
                  </code>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}