import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Home as HomeIcon, Settings, Calendar, Bell } from 'lucide-react';
import { Toast, ToastType } from '../components/ui/Toast';

interface UserData {
    id: number;
    email: string;
    role: string;
    first_name?: string;
    last_name?: string;
}

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState<UserData | null>(null);
    const [toast, setToast] = useState<{ show: boolean; message: string; type: ToastType }>({
        show: false,
        message: '',
        type: 'info'
    });

    const showToast = (message: string, type: ToastType = 'info') => {
        setToast({ show: true, message, type });
    };

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (!userData) {
            navigate('/login');
            return;
        }
        setUser(JSON.parse(userData));
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        showToast('Logged out successfully', 'success');
        setTimeout(() => navigate('/login'), 500);
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-kots-dark text-white font-sans">
            <Toast
                message={toast.message}
                type={toast.type}
                isVisible={toast.show}
                onClose={() => setToast(prev => ({ ...prev, show: false }))}
            />

            {/* Sidebar / Navigation */}
            <div className="flex">
                <aside className="hidden md:flex flex-col w-64 h-screen bg-white/5 border-r border-white/10 fixed">
                    <div className="p-6">
                        <span className="font-bold text-2xl tracking-tight">KOTS<span className="text-kots-gold">.</span></span>
                    </div>

                    <nav className="flex-1 px-4 space-y-2">
                        <button onClick={() => showToast("You are already on the Dashboard", 'info')} className="flex items-center gap-3 px-4 py-3 bg-kots-gold/10 text-kots-gold rounded-xl font-medium transition-colors w-full text-left cursor-pointer">
                            <HomeIcon size={20} /> Dashboard
                        </button>
                        <button onClick={() => showToast("Bookings feature is coming soon!", 'info')} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left cursor-pointer">
                            <Calendar size={20} /> Bookings
                        </button>
                        <button onClick={() => showToast("Notifications module is under development", 'info')} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left cursor-pointer">
                            <Bell size={20} /> Notifications
                        </button>
                        <button onClick={() => showToast("Settings panel will be available shortly", 'info')} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-colors w-full text-left cursor-pointer">
                            <Settings size={20} /> Settings
                        </button>
                    </nav>

                    <div className="p-4 border-t border-white/10">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer"
                        >
                            <LogOut size={20} /> Sign Out
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 md:ml-64 p-8">
                    <header className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Welcome back, {user.first_name || 'Resident'}</h1>
                            <p className="text-gray-400">Here's what's happening with your residence.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                <User size={20} className="text-gray-300" />
                            </div>
                        </div>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-kots-gold/30 transition-colors cursor-default">
                            <h3 className="text-gray-400 text-sm font-medium mb-2">Current Residence</h3>
                            <p className="text-2xl font-bold">KOTS Signature</p>
                            <span className="text-kots-gold text-sm">Unit 402</span>
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-kots-gold/30 transition-colors cursor-default">
                            <h3 className="text-gray-400 text-sm font-medium mb-2">Next Payment</h3>
                            <p className="text-2xl font-bold">₹25,000</p>
                            <span className="text-gray-500 text-sm">Due in 12 days</span>
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-kots-gold/30 transition-colors cursor-default">
                            <h3 className="text-gray-400 text-sm font-medium mb-2">Service Requests</h3>
                            <p className="text-2xl font-bold">0</p>
                            <span className="text-green-400 text-sm">All cleared</span>
                        </div>
                    </div>

                    <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                        <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between py-3 border-b border-white/5 hover:bg-white/5 px-4 -mx-4 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                        <span className="text-lg">✓</span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium">Rent Payment Successful</h4>
                                        <p className="text-sm text-gray-400">October 2025</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-400">2 days ago</span>
                            </div>
                            <div className="flex items-center justify-between py-3 border-b border-white/5 hover:bg-white/5 px-4 -mx-4 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                                        <Settings size={18} />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">Ticket #402 Closed</h4>
                                        <p className="text-sm text-gray-400">Plumbing issue resolved</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-400">5 days ago</span>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Dashboard;

