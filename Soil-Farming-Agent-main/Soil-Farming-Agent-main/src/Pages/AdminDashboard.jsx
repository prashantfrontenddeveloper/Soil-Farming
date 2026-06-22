import React, { useState, useEffect, useContext } from 'react';
import { Context } from '../Context/Context';
import {
  addSoilPost,
  getAllSoils,
  updateSoilPost,
  deleteSoilPost
} from '../services/soilService';
import {
  addDistributorPost,
  getAllDistributors,
  updateDistributorPost,
  deleteDistributorPost
} from '../services/distributorService';

function AdminDashboard() {
  const { isAdmin, currentUser, setDistributorsData, setSoilsData } = useContext(Context);
  const [activeTab, setActiveTab] = useState('soil');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // UPDATED: Soil state now matches the Card component props
  const [soilPost, setSoilPost] = useState({
    title: '',
    category: '',
    description: '',
    imageUrl: '',
  });

  const [distributorPost, setDistributorPost] = useState({
    name: '', company: '', location: '', phone: '', email: '', description: ''
  });

  const [soilsList, setSoilsList] = useState([]);
  const [distributorsList, setDistributorsList] = useState([]);
  const [editingSoilId, setEditingSoilId] = useState(null);
  const [editingDistributorId, setEditingDistributorId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    fetchAllData();
  }, [isAdmin]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const soils = await getAllSoils();
      const distributors = await getAllDistributors();
      setSoilsList(soils);
      // Update global context so public Soils page reflects changes
      if (typeof setSoilsData === 'function') {
        const normalizedSoils = soils.map(s => ({
          id: s.id,
          title: s.title || s.name || '',
          category: s.category || s.type || '',
          description: s.description || s.summary || '',
          imageUrl: s.imageUrl || s.image || ''
        }));
        setSoilsData(normalizedSoils);
      }
      setDistributorsList(distributors);
      // Update global context so public Distributors page reflects changes
      if (typeof setDistributorsData === 'function') {
        const normalized = distributors.map(d => ({
          id: d.id,
          name: d.name,
          companyName: d.company || d.companyName || '',
          workLocation: d.location || d.workLocation || '',
          phoneNumber: d.phone || d.phoneNumber || '',
          emailAddress: d.email || d.emailAddress || ''
        }));
        setDistributorsData(normalized);
      }
    } catch (error) {
      console.error(error);
      alert('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  const handleSoilChange = (e) => {
    const { name, value } = e.target;
    setSoilPost(prev => ({ ...prev, [name]: value }));
  };

  const handleDistributorChange = (e) => {
    const { name, value } = e.target;
    setDistributorPost(prev => ({ ...prev, [name]: value }));
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const resetSoilForm = () => setSoilPost({ title: '', category: '', description: '', imageUrl: '' });
  const resetDistributorForm = () => setDistributorPost({ name: '', company: '', location: '', phone: '', email: '', description: '' });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!isAdmin) return alert('Only admins can perform this action');
    // Basic validation to avoid creating empty records
    if (activeTab === 'soil') {
      const { title, category } = soilPost;
      if (!title || !title.toString().trim() || !category || !category.toString().trim()) {
        return alert('Please provide at least a soil name and category');
      }
    } else {
      const { name, company, location, phone, email } = distributorPost;
      if (!name || !name.toString().trim() || !company || !company.toString().trim() || !location || !location.toString().trim() || !phone || !phone.toString().trim() || !email || !email.toString().trim()) {
        return alert('Please fill all distributor fields before saving');
      }
    }
    try {
      if (activeTab === 'soil') {
        if (editingSoilId) {
          await updateSoilPost(editingSoilId, soilPost);
          alert('Soil updated');
        } else {
          await addSoilPost(soilPost, currentUser.uid);
          alert('Soil created');
        }
        resetSoilForm();
      } else {
        if (editingDistributorId) {
          await updateDistributorPost(editingDistributorId, distributorPost);
          alert('Distributor updated');
        } else {
          await addDistributorPost(distributorPost, currentUser.uid);
          alert('Distributor created');
        }
        resetDistributorForm();
      }
      fetchAllData();
      setEditingSoilId(null);
      setEditingDistributorId(null);
    } catch (error) {
      console.error(error);
      alert('Operation failed');
    }
  }

  const handleEditSoil = (soil) => {
    setSoilPost({ title: soil.title || '', category: soil.category || '', description: soil.description || '', imageUrl: soil.imageUrl || '' });
    setEditingSoilId(soil.id);
    setActiveTab('soil');
  }

  const handleEditDistributor = (d) => {
    setDistributorPost({ name: d.name || '', company: d.company || '', location: d.location || '', phone: d.phone || '', email: d.email || '' });
    setEditingDistributorId(d.id);
    setActiveTab('distributor');
  }

  const handleDeleteSoil = async (id) => {
    if (!confirm('Delete this soil?')) return;
    try {
      await deleteSoilPost(id);
      alert('Deleted');
      fetchAllData();
    } catch (error) {
      console.error(error);
      alert('Delete failed');
    }
  }

  const handleDeleteDistributor = async (id) => {
    if (!confirm('Delete this distributor?')) return;
    try {
      await deleteDistributorPost(id);
      alert('Deleted');
      fetchAllData();
    } catch (error) {
      console.error(error);
      alert('Delete failed');
    }
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow">You are not authorized to view this page.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] flex font-sans text-slate-900 overflow-x-hidden pt-20">
      
      {/* --- MOBILE SIDEBAR OVERLAY --- */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#1a4d2e] p-8 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:h-screen
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3 select-none">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-xl">🌱</div>
            <span className="text-white font-bold text-xl tracking-tight">Admin Panel</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-white/50 hover:text-white text-2xl">×</button>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          <button 
            onClick={() => { setActiveTab('soil'); setIsSidebarOpen(false); }}
            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
              activeTab === 'soil' ? 'bg-white text-[#1a4d2e] shadow-lg font-bold' : 'text-green-100 hover:bg-white/10'
            }`}
          >
            <span className="text-lg">📦</span> Soil Inventory
          </button>
          
          <button 
            onClick={() => { setActiveTab('distributor'); setIsSidebarOpen(false); }}
            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
              activeTab === 'distributor' ? 'bg-white text-[#1a4d2e] shadow-lg font-bold' : 'text-green-100 hover:bg-white/10'
            }`}
          >
            <span className="text-lg">🤝</span> Distributors
          </button>
        </nav>

        <div className="pt-8 border-t border-white/10">
          <button className="w-full bg-red-400/10 hover:bg-red-400/20 text-red-200 py-3 rounded-xl transition-all text-sm font-medium">
            Logout
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 w-full lg:max-h-screen lg:overflow-y-auto">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 lg:p-12 pb-0">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="lg:hidden p-2 bg-white rounded-xl shadow-sm border border-slate-100">
              <svg className="w-6 h-6 text-[#1a4d2e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h1 className="text-2xl lg:text-4xl font-black text-[#1a4d2e]">
                {activeTab === 'soil' ? 'Soil Inventory' : 'Distributor Network'}
              </h1>
              <p className="hidden sm:block text-slate-400 mt-1 text-sm font-medium">Update your database settings</p>
            </div>
          </div>

          <div className="w-full md:w-auto bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between md:justify-end gap-4">
             <div className="text-left md:text-right">
                <p className="text-sm font-bold text-slate-800 leading-none">Admin User</p>
                <p className="text-[10px] uppercase tracking-wider text-green-600 font-bold">Super Admin</p>
             </div>
             <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-[#1a4d2e] font-bold">A</div>
          </div>
        </header>

        {/* --- FORM WORKSPACE --- */}
        <div className="p-6 lg:p-12">
          <div className="bg-white rounded-[2rem] lg:rounded-[2.5rem] shadow-xl shadow-green-900/5 p-6 lg:p-10 border border-slate-100">
            
            <form className="space-y-6 lg:space-y-8" onSubmit={handleSave}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
                
                {activeTab === 'soil' ? (
                  <>
                    {/* UPDATED FIELDS TO MATCH CARD COMPONENT */}
                    <FormField label="Soil Name" name="title" value={soilPost.title} onChange={handleSoilChange} placeholder="e.g. Premium Potting Mix" />
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-xs lg:text-sm font-bold text-slate-700 ml-1">Soil Category</label>
                      <select 
                         name="category" value={soilPost.category} onChange={handleSoilChange}
                         className="w-full px-5 py-3 lg:px-6 lg:py-4 bg-slate-50 border-none rounded-xl lg:rounded-2xl focus:ring-4 focus:ring-green-500/10 outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled >Select Category</option>
                        <option value="Premium">Premium</option>
                        <option value="Basic">Basic</option>
                      </select>
                    </div>

                    <FormField label="Image URL" name="imageUrl" value={soilPost.imageUrl} onChange={handleSoilChange} placeholder="https://images.unsplash.com/..." />
                
                    <div className="md:col-span-2">
                      <label className="text-xs lg:text-sm font-bold text-slate-700 ml-1 mb-2 block">Soil Description</label>
                      <textarea 
                        name="description" value={soilPost.description} onChange={handleSoilChange}
                        rows="3" placeholder="A brief summary for the card (2 lines recommended)..."
                        className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl lg:rounded-[2rem] focus:ring-4 focus:ring-green-500/10 outline-none transition-all resize-none"
                      />
                    </div>

                    {/* List of soils */}
                    <div className="md:col-span-2 mt-4">
                      <h3 className="font-bold mb-2">Existing Soils</h3>
                      {loading ? <p>Loading...</p> : (
                        <ul className="space-y-2">
                          {soilsList.map(s => (
                            <li key={s.id} className="flex items-center justify-between bg-slate-50 p-3 rounded">
                              <div>
                                <div className="font-semibold">{s.title}</div>
                                <div className="text-xs text-slate-500">{s.category}</div>
                              </div>
                              <div className="flex gap-2">
                                <button type="button" onClick={() => handleEditSoil(s)} className="text-xs text-green-700">Edit</button>
                                <button type="button" onClick={() => handleDeleteSoil(s.id)} className="text-xs text-red-600">Delete</button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                  </>
                ) : (
                  <>
                    <FormField label="Contact Person" name="name" value={distributorPost.name} onChange={handleDistributorChange} placeholder="Full Name" />
                    <FormField label="Company Name" name="company" value={distributorPost.company} onChange={handleDistributorChange} placeholder="Agro Corp" />
                    <FormField label="Work Location" name="location" value={distributorPost.location} onChange={handleDistributorChange} placeholder="City, Country" />
                    <FormField label="Phone Number" name="phone" type="tel" value={distributorPost.phone} onChange={handleDistributorChange} placeholder="+1 234..." />
                    <FormField label="Email Address" name="email" type="email" value={distributorPost.email} onChange={handleDistributorChange} placeholder="contact@company.com" />

                    {/* List of distributors */}
                    <div className="md:col-span-2 mt-4">
                      <h3 className="font-bold mb-2">Existing Distributors</h3>
                      {loading ? <p>Loading...</p> : (
                        <ul className="space-y-2">
                          {distributorsList.map(d => (
                            <li key={d.id} className="flex items-center justify-between bg-slate-50 p-3 rounded">
                              <div>
                                <div className="font-semibold">{d.name} — {d.company}</div>
                                <div className="text-xs text-slate-500">{d.location}</div>
                              </div>
                              <div className="flex gap-2">
                                <button type="button" onClick={() => handleEditDistributor(d)} className="text-xs text-green-700">Edit</button>
                                <button type="button" onClick={() => handleDeleteDistributor(d.id)} className="text-xs text-red-600">Delete</button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                  </>
                )}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-end gap-4">
                <button 
                  className="w-full sm:w-auto bg-[#1a4d2e] hover:bg-[#143b23] text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-green-900/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                  type="submit"
                >
                  <span>➕</span> {editingSoilId || editingDistributorId ? 'Update' : 'Save Card Data'}
                </button>
              </div>
            </form>

          </div>
        </div>
      </main>
    </div>
  );
}

function FormField({ label, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs lg:text-sm font-bold text-slate-700 ml-1">{label}</label>
      <input 
        {...props} 
        className="w-full px-5 py-3 lg:px-6 lg:py-4 bg-slate-50 border-none rounded-xl lg:rounded-2xl focus:ring-4 focus:ring-green-500/10 outline-none transition-all placeholder:text-slate-300"
      />
    </div>
  );
}

export default AdminDashboard;