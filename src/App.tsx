import React, { useState } from 'react';
import { Compass, Gamepad2, Music, GraduationCap, Microscope, Tv, Search, ArrowUp, ArrowDown, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

const ServerCard: React.FC<{ server: any, rank?: number, onClick: () => void }> = ({ server, rank, onClick }) => {
  const [voteStatus, setVoteStatus] = useState<'up' | 'down' | null>(null);
  const [votes, setVotes] = useState(server.upvotes);

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (voteStatus === 'up') {
      setVoteStatus(null);
      setVotes(votes - 1);
    } else {
      setVoteStatus('up');
      setVotes(voteStatus === 'down' ? votes + 2 : votes + 1);
    }
  };

  const handleDownvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (voteStatus === 'down') {
      setVoteStatus(null);
      setVotes(votes + 1);
    } else {
      setVoteStatus('down');
      setVotes(voteStatus === 'up' ? votes - 2 : votes - 1);
    }
  };

  return (
    <div 
      onClick={onClick}
      className="bg-[#232428] rounded-xl overflow-hidden hover:shadow-xl transition-all duration-200 cursor-pointer group flex flex-col h-full hover:-translate-y-1"
    >
      <div className="relative h-28 bg-gray-800">
        <img src={server.banner} alt="Banner" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#232428]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 left-3 p-1 bg-[#232428] rounded-2xl z-10">
          <img src={server.icon} alt="Icon" className="w-14 h-14 rounded-xl object-cover" referrerPolicy="no-referrer" />
        </div>
        {rank && (
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md rounded-full p-0.5 border border-white/10 shadow-sm flex items-center gap-1">
            <button 
              onClick={handleUpvote}
              className={`p-1 rounded-full hover:bg-white/20 transition-colors ${voteStatus === 'up' ? 'text-[#23A559]' : 'text-white'}`}
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <span className={`text-[11px] font-bold min-w-[2.5ch] text-center ${voteStatus === 'up' ? 'text-[#23A559]' : voteStatus === 'down' ? 'text-[#DA373C]' : 'text-white'}`}>
              {formatNumber(votes)}
            </span>
            <button 
              onClick={handleDownvote}
              className={`p-1 rounded-full hover:bg-white/20 transition-colors ${voteStatus === 'down' ? 'text-[#DA373C]' : 'text-white'}`}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
      <div className="p-4 pt-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-white font-bold text-base flex items-center gap-1.5 leading-tight">
            {server.name}
            <CheckCircle2 className="w-4 h-4 text-[#23A559] fill-[#23A559]/20" />
          </h3>
          <button 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#4752C4] hover:bg-[#5865F2] text-white text-xs font-medium py-1 px-4 rounded-full transition-colors shrink-0"
          >
            Join
          </button>
        </div>
        <p className="text-[#B5BAC1] text-xs mt-2 line-clamp-2 group-hover:line-clamp-none flex-1 leading-relaxed transition-all duration-300">{server.description}</p>
        
        <div className="flex items-center gap-4 mt-4 text-xs text-[#B5BAC1] font-medium">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#23A559] shadow-[0_0_4px_#23A559]"></div>
            {formatNumber(server.onlineCount)} Online
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#80848E]"></div>
            {formatNumber(server.memberCount)} Members
          </div>
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${active ? 'bg-[#3F4147] text-white' : 'text-[#B5BAC1] hover:bg-[#3F4147] hover:text-white'}`}>
    <div className="w-5 h-5">{icon}</div>
    <span className="font-medium text-[15px]">{label}</span>
  </button>
);

const Pagination = ({ currentPage, totalPages, onPageChange }: { currentPage: number, totalPages: number, onPageChange: (page: number) => void }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button 
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-3 py-1.5 rounded bg-[#2B2D31] text-white disabled:opacity-50 hover:bg-[#3F4147] transition-colors text-sm font-medium"
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 rounded flex items-center justify-center transition-colors text-sm font-medium ${currentPage === page ? 'bg-[#5865F2] text-white' : 'bg-[#2B2D31] text-white hover:bg-[#3F4147]'}`}
        >
          {page}
        </button>
      ))}
      <button 
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-3 py-1.5 rounded bg-[#2B2D31] text-white disabled:opacity-50 hover:bg-[#3F4147] transition-colors text-sm font-medium"
      >
        Next
      </button>
    </div>
  );
};

export default function App() {
  const [selectedServer, setSelectedServer] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'communities' | 'servers'>('communities');
  const [featuredPage, setFeaturedPage] = useState(1);
  const [serversPage, setServersPage] = useState(1);

  const popularNames = [
    "Midjourney", "Genshin Impact Official", "Valorant", "Minecraft", "Roblox"
  ];
  const featuredNames = [
    "Lofi Girl", "Python Discord", "Reactiflux", "Apex Legends", "Terraria",
    "Anime Soul Discord", "Design Buddies", "English", "Study Together", "Overwatch", "Rocket League", "Cyberpunk 2077",
    "Midjourney Art", "Genshin Tavern", "Valorant Pro", "Minecraft Builders", "Roblox Devs", "Fortnite Central",
    "League of Legends", "CS:GO Hub", "Dota 2 Community", "World of Warcraft", "Rust Survivors", "Rainbow Six Siege",
    "Art Network", "Music Production", "Game Dev League", "Writers' Block", "Photography", "Filmmaking",
    "Fitness & Health", "Cooking & Baking", "Travel Enthusiasts", "Language Sloth", "Tech Haven", "Crypto World"
  ];

  const generateServers = (names: string[], startIndex: number) => {
    return names.map((name, i) => ({
      id: `server-${startIndex + i}`,
      name: name,
      description: `Welcome to the official ${name} community! Join thousands of other members to chat, share, and collaborate in a safe and welcoming environment.`,
      icon: `https://picsum.photos/seed/icon${startIndex + i}/100/100`,
      banner: `https://picsum.photos/seed/banner${startIndex + i}/600/300`,
      onlineCount: Math.floor(Math.random() * 50000) + 5000,
      memberCount: Math.floor(Math.random() * 500000) + 100000,
      upvotes: Math.floor(Math.random() * 50000) + 1000,
    }));
  };

  const popularServers = generateServers(popularNames, 1);
  const featuredServers = generateServers(featuredNames, 6);
  const recentlyAddedServers = featuredServers.slice(0, 5);

  const ITEMS_PER_PAGE = 12;
  const paginatedFeatured = featuredServers.slice((featuredPage - 1) * ITEMS_PER_PAGE, featuredPage * ITEMS_PER_PAGE);
  const totalFeaturedPages = Math.ceil(featuredServers.length / ITEMS_PER_PAGE);

  const allServers = [...popularServers, ...featuredServers];
  const paginatedAllServers = allServers.slice((serversPage - 1) * ITEMS_PER_PAGE, serversPage * ITEMS_PER_PAGE);
  const totalServersPages = Math.ceil(allServers.length / ITEMS_PER_PAGE);

  return (
    <div className="flex h-screen bg-[#313338] text-white font-sans overflow-hidden selection:bg-[#5865F2] selection:text-white">
      <AnimatePresence>
        {selectedServer && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedServer(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#313338] rounded-lg overflow-hidden w-full max-w-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Banner Area */}
              <div className="relative h-32 bg-[#2B2D31]">
                <img src={selectedServer.banner} alt="Banner" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <button 
                  onClick={() => setSelectedServer(null)}
                  className="absolute top-3 right-3 p-1.5 bg-black/40 rounded-full text-white hover:bg-black/60 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Content Area */}
              <div className="px-4 pb-4">
                <div className="flex items-end gap-4 -mt-8 mb-4 relative z-10">
                  <div className="w-20 h-20 rounded-lg border-[4px] border-[#313338] bg-[#2B2D31] flex-shrink-0">
                    <img src={selectedServer.icon} alt="Icon" className="w-full h-full rounded-[4px] object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">{selectedServer.name}</h2>
                </div>
                
                <p className="text-[#DBDEE1] text-sm leading-relaxed mb-6">{selectedServer.description}</p>
                
                <div className="flex items-center justify-center gap-6 text-xs text-[#B5BAC1] font-semibold mb-6">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#23A559]"></div>
                    {formatNumber(selectedServer.onlineCount)} Online
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#80848E]"></div>
                    {formatNumber(selectedServer.memberCount)} Members
                  </div>
                </div>
                
                <button className="w-full bg-[#23A559] hover:bg-[#1A8D48] text-white font-semibold py-2.5 rounded text-sm transition-all">
                  Join Community
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div className="w-60 bg-[#2B2D31] flex flex-col flex-shrink-0">
        <div className="p-6 pb-4">
          <h2 className="text-xl font-extrabold text-white tracking-tight">Discover</h2>
        </div>
        <div className="px-3 pb-4">
          <div className="h-[1px] bg-[#1E1F22] w-full"></div>
        </div>
        <nav className="flex-1 px-2 space-y-0.5 overflow-y-auto custom-scrollbar">
          <NavItem icon={<Compass />} label="Home" active />
          <NavItem icon={<Gamepad2 />} label="Gaming" />
          <NavItem icon={<Music />} label="Music" />
          <NavItem icon={<GraduationCap />} label="Education" />
          <NavItem icon={<Microscope />} label="Science & Tech" />
          <NavItem icon={<Tv />} label="Entertainment" />
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar relative">
        {/* Hero Search */}
        <div className="relative h-[340px] flex items-center justify-center bg-[#1E1F22]">
          <img src="https://picsum.photos/seed/discordhero/1920/600" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#313338] via-[#313338]/60 to-transparent"></div>
          <div className="relative z-10 text-center w-full max-w-3xl px-6 flex flex-col items-center">
            <h1 className="text-[40px] font-extrabold mb-3 tracking-tight drop-shadow-lg">Find your community on Discord</h1>
            <p className="text-[#B5BAC1] text-lg mb-8 font-medium drop-shadow-md">From gaming, to music, to learning, there's a place for you.</p>
            <div className="relative w-full max-w-2xl group">
              <input 
                type="text" 
                placeholder="Explore communities" 
                className="w-full bg-white text-black rounded-lg py-3.5 pl-4 pr-12 outline-none focus:ring-4 focus:ring-[#5865F2]/30 shadow-lg text-[15px] font-medium transition-all"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-[#5865F2] transition-colors" />
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-8 pb-16 -mt-8 relative z-20">
          {/* Tabs */}
          <div className="flex items-center justify-center gap-6 mb-8 border-b border-[#3F4147]">
            <button 
              onClick={() => setActiveTab('communities')}
              className={`pb-4 font-semibold text-[15px] transition-colors ${activeTab === 'communities' ? 'text-white border-b-2 border-[#5865F2]' : 'text-[#B5BAC1] hover:text-white'}`}
            >
              Communities
            </button>
            <button 
              onClick={() => setActiveTab('servers')}
              className={`pb-4 font-semibold text-[15px] transition-colors ${activeTab === 'servers' ? 'text-white border-b-2 border-[#5865F2]' : 'text-[#B5BAC1] hover:text-white'}`}
            >
              Servers
            </button>
          </div>

          {activeTab === 'communities' ? (
            <>
              {/* Popular Section (5 servers) */}
              <div className="mb-14">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                  Popular Communities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                   {popularServers.map((server, i) => (
                     <ServerCard key={server.id} server={server} rank={i + 1} onClick={() => setSelectedServer(server)} />
                   ))}
                </div>
              </div>

              {/* Recently Added Section */}
              <div className="mb-14">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                  Recently Added
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                   {recentlyAddedServers.map((server) => (
                     <ServerCard key={server.id} server={server} onClick={() => setSelectedServer(server)} />
                   ))}
                </div>
              </div>

              {/* Featured Section */}
              <div>
                <h2 className="text-xl font-bold mb-6 text-white">Featured Communities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                   {paginatedFeatured.map((server) => (
                     <ServerCard key={server.id} server={server} onClick={() => setSelectedServer(server)} />
                   ))}
                </div>
                <Pagination 
                  currentPage={featuredPage} 
                  totalPages={totalFeaturedPages} 
                  onPageChange={setFeaturedPage} 
                />
              </div>
            </>
          ) : (
            /* Servers View */
            <div>
              <h2 className="text-xl font-bold mb-6 text-white">All Servers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                 {paginatedAllServers.map((server) => (
                   <ServerCard key={server.id} server={server} onClick={() => setSelectedServer(server)} />
                 ))}
              </div>
              <Pagination 
                currentPage={serversPage} 
                totalPages={totalServersPages} 
                onPageChange={setServersPage} 
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
