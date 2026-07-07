import { useState, useEffect } from 'react';
import { fetchInternships } from '../utils/api';
import { Briefcase, MapPin, Building, Globe, Filter, Search, Loader2 } from 'lucide-react';

interface Internship {
  id: number;
  category: string;
  subcategory: string;
  organisation: string;
  location: string;
  opportunityType: string;
  workMode: string;
  eligibleFor: string;
  website: string;
}

export default function OpportunitiesPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedMode, setSelectedMode] = useState('All');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchInternships();
        setInternships(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load opportunities');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredInternships = internships.filter(item => {
    const matchesSearch = item.organisation?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.category?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || item.opportunityType?.includes(selectedType);
    const matchesMode = selectedMode === 'All' || item.workMode?.includes(selectedMode);
    return matchesSearch && matchesType && matchesMode;
  });

  const uniqueTypes = ['All', ...Array.from(new Set(internships.map(i => i.opportunityType?.split(',')[0].trim()).filter(Boolean)))];
  const uniqueModes = ['All', ...Array.from(new Set(internships.map(i => i.workMode).filter(Boolean)))];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07090d] text-slate-900 dark:text-white pt-24 pb-12 font-['Outfit'] transition-colors duration-500">
      
      {/* Background gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-600/10 blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-fuchsia-600 dark:from-blue-400 dark:to-fuchsia-400">
            Career Opportunities
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Explore live internships and full-time roles aggregated directly from top organizations.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-center mb-8 font-bold">
            {error}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 p-6 rounded-3xl sticky top-28 shadow-sm">
              <div className="flex items-center gap-2 mb-6 text-slate-800 dark:text-white font-black uppercase tracking-widest text-sm">
                <Filter className="w-4 h-4" /> Filters
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Company or Role..." 
                      className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 block">Opportunity Type</label>
                  <select 
                    className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl py-2 px-4 text-sm focus:outline-none focus:border-blue-500 appearance-none"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    {uniqueTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 block">Work Mode</label>
                  <select 
                    className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl py-2 px-4 text-sm focus:outline-none focus:border-blue-500 appearance-none"
                    value={selectedMode}
                    onChange={(e) => setSelectedMode(e.target.value)}
                  >
                    {uniqueModes.map(mode => (
                      <option key={mode} value={mode}>{mode}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="w-full lg:w-3/4">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-500" />
                <p className="text-sm font-bold tracking-widest uppercase">Fetching Live Data...</p>
              </div>
            ) : filteredInternships.length === 0 ? (
              <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 p-12 rounded-3xl text-center shadow-sm">
                <Briefcase className="w-12 h-12 mx-auto text-slate-400 mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">No opportunities found</h3>
                <p className="text-slate-500 mt-2">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredInternships.map((job) => (
                  <div key={job.id} className="bg-white dark:bg-[#12161f] border border-slate-200 dark:border-white/5 p-6 rounded-[2rem] hover:shadow-xl dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all group flex flex-col h-full">
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-black text-lg uppercase">
                          {job.organisation?.charAt(0) || 'C'}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-tight line-clamp-1">{job.organisation}</h3>
                          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{job.category}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                        {job.opportunityType?.split(',')[0]}
                      </span>
                    </div>

                    <div className="space-y-3 mb-8 flex-grow">
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <MapPin className="w-4 h-4 text-slate-400" /> 
                        <span className="truncate">{job.location || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Building className="w-4 h-4 text-slate-400" /> 
                        <span className="truncate">{job.workMode || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Briefcase className="w-4 h-4 text-slate-400" /> 
                        <span className="truncate">{job.eligibleFor || 'All'}</span>
                      </div>
                    </div>

                    <a 
                      href={job.website?.startsWith('http') ? job.website : `https://${job.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto w-full py-3 px-4 bg-slate-100 dark:bg-white/5 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 text-slate-800 dark:text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      Apply Now <Globe className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
