import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Building, Activity, LogOut, Settings, Bell, DollarSign, ShieldCheck } from 'lucide-react';

interface UserData {
    id: number;
    email: string;
    role: string;
    first_name?: string;
    last_name?: string;
}

function AdminDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState<UserData | null>(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (!userData) {
            navigate('/login');
            return;
        }
        const parsedUser = JSON.parse(userData);
        if (parsedUser.role !== 'admin') {
            // Security redirect: Non-admins trying to access admin dashboard
            navigate('/dashboard');
            return;
        }
        setUser(parsedUser);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-kots-dark text-white font-sans flex">
            {/* Admin Sidebar */}
            <aside className="w-64 bg-white/5 border-r border-white/10 flex flex-col fixed h-full z-10">
                <div className="p-6">
                    <span className="font-bold text-2xl tracking-tight">KOTS<span className="text-kots-gold">Admin</span></span>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <button onClick={() => alert("Already on Overview")} className="flex items-center gap-3 px-4 py-3 bg-kots-gold/10 text-kots-gold rounded-xl font-medium transition-colors w-full text-left">
                        <Activity size={20} /> Overview
                    </button>
                    <button onClick={() => alert("Properties management coming soon!")} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left">
                        <Building size={20} /> Properties
                    </button>
                    <button onClick={() => alert("Tenant management coming soon!")} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left">
                        <Users size={20} /> Tenants
                    </button>
                    <button onClick={() => alert("Financials module coming soon!")} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left">
                        <DollarSign size={20} /> Financials
                    </button>
                    <button onClick={() => alert("Access logs coming soon!")} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left">
                        <ShieldCheck size={20} /> Access Logs
                    </button>
                    <button onClick={() => alert("Settings coming soon!")} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left">
                        <Settings size={20} /> Settings
                    </button>
                </nav>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 mb-4 px-4">
                        <div className="w-10 h-10 rounded-full bg-kots-gold flex items-center justify-center text-kots-dark font-bold">
                            {user.first_name ? user.first_name[0] : 'A'}
                        </div>
                        <div>
                            <p className="font-bold text-sm">{user.first_name || 'Admin'}</p>
                            <p className="text-xs text-gray-400">Super Admin</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm"
                    >
                        <LogOut size={16} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Admin Content */}
            <main className="flex-1 ml-64 p-8">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
                        <p className="text-gray-400">System status and key performance indicators.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                    </div>
                </header>

                {/* KPI Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: "Total Revenue", value: "₹24.5L", change: "+12%", icon: <DollarSign className="text-green-400" /> },
                        { label: "Occupancy Rate", value: "92%", change: "+3%", icon: <Users className="text-blue-400" /> },
                        { label: "Active Properties", value: "14", change: "0", icon: <Building className="text-purple-400" /> },
                        { label: "System Health", value: "98%", change: "Stable", icon: <Activity className="text-green-400" /> }
                    ].map((stat, idx) => (
                        <div key={idx} className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-white/5 rounded-lg">{stat.icon}</div>
                                <span className="text-green-400 text-xs font-bold bg-green-500/10 px-2 py-1 rounded-full">{stat.change}</span>
                            </div>
                            <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.label}</h3>
                            <p className="text-2xl font-bold">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Content Area */}
                <div className="grid grid-cols-3 gap-8">
                    {/* Recent Signups */}
                    <div className="col-span-2 bg-white/5 rounded-2xl border border-white/10 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">Recent Tenant Activity</h2>
                            <button className="text-sm text-kots-gold hover:underline">View All</button>
                        </div>

                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                                            <Users size={16} className="text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="font-medium">User #{1000 + i}</p>
                                            <p className="text-xs text-gray-500">Applied for Unit 30{i}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400">2h ago</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                        <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
                        <div className="space-y-3">
                            <button onClick={() => alert("Feature 'Add New Property' coming soon!")} className="w-full py-3 bg-kots-gold text-kots-dark font-bold rounded-lg hover:bg-yellow-400 transition-colors">
                                Add New Property
                            </button>
                            <button onClick={() => alert("Feature 'Verify Documents' coming soon!")} className="w-full py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors">
                                Verify Documents
                            </button>
                            <button onClick={() => alert("System is healthy.")} className="w-full py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors">
                                System Maintenance
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
