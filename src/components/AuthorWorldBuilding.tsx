import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, MapPin, Shield, Zap, BookMarked, Share2, Plus, Trash2, 
  ChevronRight, Sparkles, Trophy, Edit, ShieldAlert, Award, Star 
} from 'lucide-react';

export interface CharacterItem {
  id: string;
  name: string;
  realm: string;
  faction: string;
  role: 'Protagonist' | 'Antagonist' | 'Supporting' | 'Mentor';
  bio: string;
  equipment: string;
}

export interface LocationItem {
  id: string;
  name: string;
  density: string;
  owner: string;
  treasures: string;
  description: string;
}

export interface FactionItem {
  id: string;
  name: string;
  patriarch: string;
  foundation: string;
  memberCount: number;
  techniques: string;
}

export interface PowerRealmItem {
  id: string;
  name: string;
  description: string;
  requirements: string;
  danger: 'Mild' | 'Moderate' | 'Severe' | 'Tribulation';
}

export interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
}

export interface RelationshipItem {
  id: string;
  source: string;
  target: string;
  type: 'Master-Disciple' | 'Dao Companions' | 'Sworn Enemies' | 'Bitter Rivals' | 'Sworn Siblings' | 'Unrequited Love';
}

interface AuthorWorldBuildingProps {
  characters: CharacterItem[];
  setCharacters: React.Dispatch<React.SetStateAction<CharacterItem[]>>;
  locations: LocationItem[];
  setLocations: React.Dispatch<React.SetStateAction<LocationItem[]>>;
  factions: FactionItem[];
  setFactions: React.Dispatch<React.SetStateAction<FactionItem[]>>;
  powerRealms: PowerRealmItem[];
  setPowerRealms: React.Dispatch<React.SetStateAction<PowerRealmItem[]>>;
  glossary: GlossaryItem[];
  setGlossary: React.Dispatch<React.SetStateAction<GlossaryItem[]>>;
  relationships: RelationshipItem[];
  setRelationships: React.Dispatch<React.SetStateAction<RelationshipItem[]>>;
  onTriggerToast: (type: 'success' | 'error' | 'info' | 'warning' | 'gold', title: string, desc: string) => void;
}

export default function AuthorWorldBuilding({
  characters, setCharacters,
  locations, setLocations,
  factions, setFactions,
  powerRealms, setPowerRealms,
  glossary, setGlossary,
  relationships, setRelationships,
  onTriggerToast
}: AuthorWorldBuildingProps) {
  const [activeSubTab, setActiveSubTab] = useState<'chars' | 'locs' | 'factions' | 'realms' | 'glossary' | 'relations'>('chars');
  
  // Modals / Form State
  const [showAddChar, setShowAddChar] = useState(false);
  const [showAddLoc, setShowAddLoc] = useState(false);
  const [showAddFaction, setShowAddFaction] = useState(false);
  const [showAddRealm, setShowAddRealm] = useState(false);
  const [showAddGlossary, setShowAddGlossary] = useState(false);
  const [showAddRelation, setShowAddRelation] = useState(false);

  // New character form fields
  const [charName, setCharName] = useState('');
  const [charRealm, setCharRealm] = useState('Soul Sea Stage I');
  const [charFaction, setCharFaction] = useState('Divine Cauldon Sect');
  const [charRole, setCharRole] = useState<'Protagonist' | 'Antagonist' | 'Supporting' | 'Mentor'>('Protagonist');
  const [charBio, setCharBio] = useState('');
  const [charEquipment, setCharEquipment] = useState('');

  // New location form fields
  const [locName, setLocName] = useState('');
  const [locDensity, setLocDensity] = useState('Grade 9 Spiritual Source');
  const [locOwner, setLocOwner] = useState('');
  const [locTreasures, setLocTreasures] = useState('');
  const [locDesc, setLocDesc] = useState('');

  // New faction form fields
  const [facName, setFacName] = useState('');
  const [facPatriarch, setFacPatriarch] = useState('');
  const [facFoundation, setFacFoundation] = useState('Ancient Primordial Heritage');
  const [facMembers, setFacMembers] = useState(1200);
  const [facTechniques, setFacTechniques] = useState('');

  // New power realm form fields
  const [realmName, setRealmName] = useState('');
  const [realmDesc, setRealmDesc] = useState('');
  const [realmReq, setRealmReq] = useState('');
  const [realmDanger, setRealmDanger] = useState<'Mild' | 'Moderate' | 'Severe' | 'Tribulation'>('Moderate');

  // New glossary form fields
  const [glossTerm, setGlossTerm] = useState('');
  const [glossDef, setGlossDef] = useState('');

  // New relationship form fields
  const [relSource, setRelSource] = useState('');
  const [relTarget, setRelTarget] = useState('');
  const [relType, setRelType] = useState<'Master-Disciple' | 'Dao Companions' | 'Sworn Enemies' | 'Bitter Rivals' | 'Sworn Siblings' | 'Unrequited Love'>('Dao Companions');

  // Form submit handlers
  const handleAddCharacter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!charName.trim()) {
      onTriggerToast('error', 'Casting Interrupted', 'Character name is a mandatory meridian node.');
      return;
    }
    const newChar: CharacterItem = {
      id: `char-${Date.now()}`,
      name: charName,
      realm: charRealm,
      faction: charFaction,
      role: charRole,
      bio: charBio || 'A mysterious figures wandering through the martial realms.',
      equipment: charEquipment || 'Standard Iron Sabre'
    };
    setCharacters(prev => [...prev, newChar]);
    setCharName('');
    setCharBio('');
    setCharEquipment('');
    setShowAddChar(false);
    onTriggerToast('success', 'Soul Core Anchored', `Character "${newChar.name}" has been successfully etched into the Story Bible.`);
  };

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locName.trim()) {
      onTriggerToast('error', 'Casting Interrupted', 'Location title is required to ground spatial spiritual veins.');
      return;
    }
    const newLoc: LocationItem = {
      id: `loc-${Date.now()}`,
      name: locName,
      density: locDensity,
      owner: locOwner || 'Unclaimed Lands',
      treasures: locTreasures || 'None discovered yet',
      description: locDesc || 'A realm vibrating with celestial Qi energy.'
    };
    setLocations(prev => [...prev, newLoc]);
    setLocName('');
    setLocOwner('');
    setLocTreasures('');
    setLocDesc('');
    setShowAddLoc(false);
    onTriggerToast('success', 'Spatial Realm Grounded', `"${newLoc.name}" has been mapped into your story geography.`);
  };

  const handleAddFaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName.trim()) {
      onTriggerToast('error', 'Casting Interrupted', 'Sect banner requires a true faction title.');
      return;
    }
    const newFac: FactionItem = {
      id: `fac-${Date.now()}`,
      name: facName,
      patriarch: facPatriarch || 'Ancient Hermit Ancestor',
      foundation: facFoundation,
      memberCount: facMembers,
      techniques: facTechniques || 'Basic Breath Gathering Mantra'
    };
    setFactions(prev => [...prev, newFac]);
    setFacName('');
    setFacPatriarch('');
    setFacTechniques('');
    setShowAddFaction(false);
    onTriggerToast('success', 'Sect Decree Proclaimed', `Faction "${newFac.name}" has gathered its spiritual flag in the database.`);
  };

  const handleAddRealm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!realmName.trim()) {
      onTriggerToast('error', 'Casting Interrupted', 'A state of cultivation requires an active realm title.');
      return;
    }
    const newRealm: PowerRealmItem = {
      id: `realm-${Date.now()}`,
      name: realmName,
      description: realmDesc || 'A state of divine enlightenment.',
      requirements: realmReq || 'Profound core comprehension',
      danger: realmDanger
    };
    setPowerRealms(prev => [...prev, newRealm]);
    setRealmName('');
    setRealmDesc('');
    setRealmReq('');
    setShowAddRealm(false);
    onTriggerToast('gold', 'Cultivation Realm Locked', `"${newRealm.name}" has been added to the physical laws of your cosmos.`);
  };

  const handleAddGlossary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!glossTerm.trim()) return;
    const newGloss: GlossaryItem = {
      id: `gloss-${Date.now()}`,
      term: glossTerm,
      definition: glossDef || 'Spiritual phenomena of the immortal world.'
    };
    setGlossary(prev => [...prev, newGloss]);
    setGlossTerm('');
    setGlossDef('');
    setShowAddGlossary(false);
    onTriggerToast('success', 'Lexicon Codex Appended', `Spiritual term "${newGloss.term}" is now cataloged.`);
  };

  const handleAddRelation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!relSource.trim() || !relTarget.trim()) {
      onTriggerToast('error', 'Casting Interrupted', 'Relations require two distinct soul anchors.');
      return;
    }
    const newRel: RelationshipItem = {
      id: `rel-${Date.now()}`,
      source: relSource,
      target: relTarget,
      type: relType
    };
    setRelationships(prev => [...prev, newRel]);
    setShowAddRelation(false);
    onTriggerToast('success', 'Destiny Node Interlaced', `Sworn tie bound: ${relSource} ➔ ${relTarget} (${relType}).`);
  };

  // Delete helpers
  const deleteItem = (type: 'chars' | 'locs' | 'factions' | 'realms' | 'glossary' | 'relations', id: string, name: string) => {
    if (type === 'chars') setCharacters(prev => prev.filter(c => c.id !== id));
    if (type === 'locs') setLocations(prev => prev.filter(l => l.id !== id));
    if (type === 'factions') setFactions(prev => prev.filter(f => f.id !== id));
    if (type === 'realms') setPowerRealms(prev => prev.filter(r => r.id !== id));
    if (type === 'glossary') setGlossary(prev => prev.filter(g => g.id !== id));
    if (type === 'relations') setRelationships(prev => prev.filter(r => r.id !== id));
    
    onTriggerToast('info', 'Fleshy Vessel Banished', `"${name}" removed from World Book chronicles.`);
  };

  return (
    <div className="space-y-6">
      {/* Worldbuilding Header & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <h3 className="font-display font-black text-base text-[var(--text-primary)] flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-[var(--accent-gold)]" />
            Celestial Worldbuilding Bible
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">Forge and map character profiles, faction decrees, geographic spiritual nodes, and cosmic laws.</p>
        </div>

        {/* Subtabs selection */}
        <div className="flex flex-wrap bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)] text-[11px] font-bold">
          <button 
            onClick={() => setActiveSubTab('chars')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all ${activeSubTab === 'chars' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-white'}`}
          >
            <Users className="w-3.5 h-3.5" />
            Characters ({characters.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('locs')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all ${activeSubTab === 'locs' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-white'}`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Geographical Nodes ({locations.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('factions')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all ${activeSubTab === 'factions' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-white'}`}
          >
            <Shield className="w-3.5 h-3.5" />
            Sects & Factions ({factions.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('realms')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all ${activeSubTab === 'realms' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-white'}`}
          >
            <Zap className="w-3.5 h-3.5" />
            Power Realms ({powerRealms.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('glossary')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all ${activeSubTab === 'glossary' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-white'}`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            Glossary ({glossary.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('relations')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1 transition-all ${activeSubTab === 'relations' ? 'bg-[var(--accent-purple)] text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-white'}`}
          >
            <Share2 className="w-3.5 h-3.5" />
            Fate Relations ({relationships.length})
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE TAB BODY */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
          className="space-y-4"
        >
          {/* CHARACTERS PANEL */}
          {activeSubTab === 'chars' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Scroll of Active Entities</span>
                <button 
                  onClick={() => setShowAddChar(true)}
                  className="px-3 py-1.5 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Anchor New Character
                </button>
              </div>

              {characters.length === 0 ? (
                <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center text-xs text-[var(--text-muted)] space-y-2">
                  <p>Your universe is devoid of mortal life. Channel your spiritual ink to anchor a character!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {characters.map(char => (
                    <div 
                      key={char.id}
                      className="p-4 bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] hover:border-[var(--accent-purple)]/40 rounded-xl relative group transition-colors flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-display font-black text-sm text-[var(--text-primary)]">{char.name}</h4>
                            <span className="text-[10px] text-[var(--accent-gold)] font-mono">{char.realm}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[8px] font-mono font-bold ${
                            char.role === 'Protagonist' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/25' :
                            char.role === 'Antagonist' ? 'bg-red-500/10 text-red-500 border border-red-500/25' :
                            char.role === 'Mentor' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/25' : 'bg-zinc-800 text-zinc-400'
                          }`}>
                            {char.role}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] mt-2 line-clamp-2 leading-relaxed">{char.bio}</p>
                      </div>

                      <div className="pt-3 border-t border-[var(--border-color)]/30 flex items-center justify-between text-[10px]">
                        <div className="space-y-0.5">
                          <p className="text-[var(--text-muted)]">Sect: <span className="text-[var(--text-secondary)]">{char.faction}</span></p>
                          <p className="text-[var(--text-muted)]">Weapon: <span className="text-[var(--text-secondary)] font-mono">{char.equipment}</span></p>
                        </div>
                        <button 
                          onClick={() => deleteItem('chars', char.id, char.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                          title="Vanish character"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* GEOGRAPHICAL NODES */}
          {activeSubTab === 'locs' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Spatial Mapping Ledger</span>
                <button 
                  onClick={() => setShowAddLoc(true)}
                  className="px-3 py-1.5 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Map Spatial Node
                </button>
              </div>

              {locations.length === 0 ? (
                <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center text-xs text-[var(--text-muted)]">
                  The geographic canvas is a void. Plot a geographic waypoint of spiritual Qi.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {locations.map(loc => (
                    <div key={loc.id} className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-amber-500/20 rounded-xl group relative transition-all">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-display font-black text-sm text-[var(--text-primary)] flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-emerald-500" />
                            {loc.name}
                          </h4>
                          <span className="text-[9px] font-mono text-[var(--accent-purple)] bg-[var(--accent-purple)]/10 px-1.5 py-0.5 rounded-sm border border-[var(--accent-purple)]/20 mt-1 inline-block">
                            {loc.density}
                          </span>
                        </div>
                        <button 
                          onClick={() => deleteItem('locs', loc.id, loc.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">{loc.description}</p>
                      
                      <div className="pt-3 border-t border-[var(--border-color)]/30 mt-3 flex justify-between text-[10px] text-[var(--text-muted)]">
                        <span>Governed by: <strong className="text-[var(--text-secondary)]">{loc.owner}</strong></span>
                        <span>Key Treasures: <strong className="text-[var(--accent-gold)]">{loc.treasures}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SECTS & FACTIONS */}
          {activeSubTab === 'factions' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Sect Foundation Decrees</span>
                <button 
                  onClick={() => setShowAddFaction(true)}
                  className="px-3 py-1.5 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Establish Faction
                </button>
              </div>

              {factions.length === 0 ? (
                <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center text-xs text-[var(--text-muted)]">
                  No flags raised. Proclaim the foundation of a cultivation sect!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {factions.map(fac => (
                    <div key={fac.id} className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-amber-500/20 rounded-xl group relative transition-all space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-display font-black text-sm text-[var(--text-primary)] flex items-center gap-1.5">
                            <Shield className="w-4 h-4 text-purple-400" />
                            {fac.name}
                          </h4>
                          <p className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5">{fac.foundation}</p>
                        </div>
                        <button 
                          onClick={() => deleteItem('factions', fac.id, fac.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 p-2.5 bg-[var(--bg-primary)]/50 rounded-lg text-[10px]">
                        <div>
                          <p className="text-[var(--text-muted)] font-mono uppercase text-[8px]">Sect Ancestor</p>
                          <p className="font-bold text-[var(--text-secondary)]">{fac.patriarch}</p>
                        </div>
                        <div>
                          <p className="text-[var(--text-muted)] font-mono uppercase text-[8px]">Active Disciples</p>
                          <p className="font-bold text-[var(--text-secondary)]">{fac.memberCount.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="text-[10px] text-[var(--text-muted)]">
                        <strong className="text-[var(--accent-gold)]">Signature Cultivation:</strong> {fac.techniques}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* POWER SYSTEM REALMS */}
          {activeSubTab === 'realms' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Cosmic Meridian Law Scales</span>
                <button 
                  onClick={() => setShowAddRealm(true)}
                  className="px-3 py-1.5 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Codify Cultivation Realm
                </button>
              </div>

              {powerRealms.length === 0 ? (
                <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center text-xs text-[var(--text-muted)]">
                  Physical laws are uncodified. Declare the levels of progression for your power scaling system.
                </div>
              ) : (
                <div className="space-y-2">
                  {powerRealms.map((realm, idx) => (
                    <div 
                      key={realm.id} 
                      className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-[var(--accent-purple)]/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 group relative transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-[var(--accent-purple)]/20 text-[var(--accent-purple)] font-mono text-xs font-black flex items-center justify-center border border-[var(--accent-purple)]/30">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="font-display font-black text-xs text-[var(--text-primary)]">{realm.name}</h4>
                          <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">{realm.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-auto">
                        <div className="text-right text-[10px]">
                          <span className="text-[var(--text-muted)]">Meridian Requirement: </span>
                          <span className="text-[var(--text-secondary)] font-bold">{realm.requirements}</span>
                        </div>

                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold ${
                          realm.danger === 'Tribulation' ? 'bg-red-500/10 text-red-500 border border-red-500/30 animate-pulse' :
                          realm.danger === 'Severe' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                          realm.danger === 'Moderate' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-green-500/10 text-green-400'
                        }`}>
                          {realm.danger} Danger
                        </span>

                        <button 
                          onClick={() => deleteItem('realms', realm.id, realm.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* GLOSSARY */}
          {activeSubTab === 'glossary' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Scribe Glossary Index</span>
                <button 
                  onClick={() => setShowAddGlossary(true)}
                  className="px-3 py-1.5 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Define Term
                </button>
              </div>

              {glossary.length === 0 ? (
                <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center text-xs text-[var(--text-muted)]">
                  The scripture glossary is clear of definition nodes. Add dynamic jargon definitions.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {glossary.map(item => (
                    <div key={item.id} className="p-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl relative group hover:border-[var(--border-color)] transition-all">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs font-bold text-[var(--accent-gold)]">{item.term}</span>
                        <button 
                          onClick={() => deleteItem('glossary', item.id, item.term)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-relaxed">{item.definition}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* RELATIONSHIPS */}
          {activeSubTab === 'relations' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">Fate Relationship Weaver</span>
                <button 
                  onClick={() => setShowAddRelation(true)}
                  className="px-3 py-1.5 bg-[var(--accent-gold)] hover:bg-amber-600 text-black font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Weave Relationship Knot
                </button>
              </div>

              {relationships.length === 0 ? (
                <div className="border border-dashed border-[var(--border-color)] rounded-2xl p-8 text-center text-xs text-[var(--text-muted)]">
                  No destiny knots bound. Setup lines of interaction between key characters.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {relationships.map(rel => (
                    <div key={rel.id} className="p-3 bg-[var(--bg-secondary)]/80 border border-[var(--border-color)] rounded-xl flex items-center justify-between group transition-all">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[var(--text-primary)]">{rel.source}</span>
                        <span className="px-2 py-0.5 bg-[var(--accent-purple)]/20 border border-[var(--accent-purple)]/30 text-[9px] text-[var(--accent-purple)] font-mono rounded-full">
                          {rel.type}
                        </span>
                        <ChevronRight className="w-3 h-3 text-[var(--text-muted)]" />
                        <span className="font-bold text-xs text-[var(--text-primary)]">{rel.target}</span>
                      </div>
                      
                      <button 
                        onClick={() => deleteItem('relations', rel.id, `${rel.source}-${rel.target}`)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:bg-zinc-800 rounded-md transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* MODALS */}
      {/* 1. CHARACTER MODAL */}
      {showAddChar && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
              Scribe Character into Chronicles
            </h4>
            
            <form onSubmit={handleAddCharacter} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">True Name</label>
                <input 
                  type="text" 
                  value={charName} 
                  onChange={e => setCharName(e.target.value)}
                  placeholder="e.g. Master Lu Chen" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Cultivation Realm</label>
                  <input 
                    type="text" 
                    value={charRealm} 
                    onChange={e => setCharRealm(e.target.value)}
                    placeholder="e.g. Soul Sea Stage VIII" 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Sect/Faction Affinity</label>
                  <input 
                    type="text" 
                    value={charFaction} 
                    onChange={e => setCharFaction(e.target.value)}
                    placeholder="e.g. Divine Cauldron Sect" 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Narrative Destiny Role</label>
                <select 
                  value={charRole} 
                  onChange={e => setCharRole(e.target.value as any)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)]"
                >
                  <option value="Protagonist">Protagonist (Sovereign Meridian)</option>
                  <option value="Antagonist">Antagonist (Heart-Demon Obstacle)</option>
                  <option value="Mentor">Mentor (Ancient Residual Soul)</option>
                  <option value="Supporting">Supporting (Sworn Ally)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Dharma Weapon/Artifacts</label>
                <input 
                  type="text" 
                  value={charEquipment} 
                  onChange={e => setCharEquipment(e.target.value)}
                  placeholder="e.g. Heaven-Sunder Primordial Sword" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Soul Biography Context</label>
                <textarea 
                  value={charBio} 
                  onChange={e => setCharBio(e.target.value)}
                  placeholder="Describe character motivations, spiritual setbacks, or family origins..." 
                  rows={3}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-xs text-[var(--text-primary)] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddChar(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-[var(--accent-purple)] hover:bg-[var(--accent-purple)]/80 text-white rounded-xl font-bold cursor-pointer"
                >
                  Etch Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. LOCATION MODAL */}
      {showAddLoc && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)]">Map Profound Spiritual Node</h4>
            
            <form onSubmit={handleAddLocation} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Geography Name</label>
                <input 
                  type="text" 
                  value={locName} 
                  onChange={e => setLocName(e.target.value)}
                  placeholder="e.g. Abyssal Dragon Cliff" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Spiritual Qi Density Level</label>
                <input 
                  type="text" 
                  value={locDensity} 
                  onChange={e => setLocDensity(e.target.value)}
                  placeholder="e.g. Grade 9 High Immortal Cavern" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Ruling Sect/Master</label>
                  <input 
                    type="text" 
                    value={locOwner} 
                    onChange={e => setLocOwner(e.target.value)}
                    placeholder="e.g. Grand Elder Lu" 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Guarded Treasures</label>
                  <input 
                    type="text" 
                    value={locTreasures} 
                    onChange={e => setLocTreasures(e.target.value)}
                    placeholder="e.g. Residual Primordial Flame" 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Geographical Chronicle Description</label>
                <textarea 
                  value={locDesc} 
                  onChange={e => setLocDesc(e.target.value)}
                  placeholder="Describe visual atmosphere, local traps, environmental arrays..." 
                  rows={3}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddLoc(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold cursor-pointer">Ground Node</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. FACTION MODAL */}
      {showAddFaction && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)]">Establish Profound Faction Decrees</h4>
            
            <form onSubmit={handleAddFaction} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Faction/Sect Banner Title</label>
                <input 
                  type="text" 
                  value={facName} 
                  onChange={e => setFacName(e.target.value)}
                  placeholder="e.g. Heavenly Sword Summit" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Profound Founder/Patriarch</label>
                <input 
                  type="text" 
                  value={facPatriarch} 
                  onChange={e => setFacPatriarch(e.target.value)}
                  placeholder="e.g. Void sword Sage" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Spiritual Heritage Lineage</label>
                  <input 
                    type="text" 
                    value={facFoundation} 
                    onChange={e => setFacFoundation(e.target.value)}
                    placeholder="e.g. Heavenly Law Heritage" 
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Active Disciple Threshold</label>
                  <input 
                    type="number" 
                    value={facMembers} 
                    onChange={e => setFacMembers(Number(e.target.value))}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Sect-Secret Ancient Techniques</label>
                <input 
                  type="text" 
                  value={facTechniques} 
                  onChange={e => setFacTechniques(e.target.value)}
                  placeholder="e.g. Nine Heavens Cosmic Slash" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddFaction(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold cursor-pointer">Manifest Decree</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. REALM MODAL */}
      {showAddRealm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)]">Codify Cosmic Cultivation Laws</h4>
            
            <form onSubmit={handleAddRealm} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Progression Level Name</label>
                <input 
                  type="text" 
                  value={realmName} 
                  onChange={e => setRealmName(e.target.value)}
                  placeholder="e.g. Void Shattering Realm" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Breakthrough Spiritual Requirements</label>
                <input 
                  type="text" 
                  value={realmReq} 
                  onChange={e => setRealmReq(e.target.value)}
                  placeholder="e.g. Cleansing the bone marrow with Heavenly Flame" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Breakthrough Heart-Demon Danger Level</label>
                <select 
                  value={realmDanger} 
                  onChange={e => setRealmDanger(e.target.value as any)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                >
                  <option value="Mild">Mild (Gathering Breath)</option>
                  <option value="Moderate">Moderate (Meridian cleansing resistance)</option>
                  <option value="Severe">Severe (Body explosion risks)</option>
                  <option value="Tribulation">Tribulation (Divine lightning bolt striking)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Laws Description & Capabilities</label>
                <textarea 
                  value={realmDesc} 
                  onChange={e => setRealmDesc(e.target.value)}
                  placeholder="What divine techniques or soul flying capabilities does this level grant..." 
                  rows={3}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddRealm(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold cursor-pointer">Codify Law</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. GLOSSARY MODAL */}
      {showAddGlossary && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)]">Define Spiritual Phenomenon</h4>
            
            <form onSubmit={handleAddGlossary} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Eastern/Spiritual Term</label>
                <input 
                  type="text" 
                  value={glossTerm} 
                  onChange={e => setGlossTerm(e.target.value)}
                  placeholder="e.g. Heavenly Tribulation" 
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Definition / System Properties</label>
                <textarea 
                  value={glossDef} 
                  onChange={e => setGlossDef(e.target.value)}
                  placeholder="e.g. Divine lightning strikes sent by the cosmos to purge and test cultivators who break standard mortal lifespan limits..." 
                  rows={4}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddGlossary(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold cursor-pointer">Etch Term</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. RELATIONSHIP MODAL */}
      {showAddRelation && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="font-display font-black text-sm text-[var(--text-primary)]">Weave Destiny Threads</h4>
            
            <form onSubmit={handleAddRelation} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Source Character</label>
                  <select 
                    value={relSource} 
                    onChange={e => setRelSource(e.target.value)}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                  >
                    <option value="">Select Character...</option>
                    {characters.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Target Character</label>
                  <select 
                    value={relTarget} 
                    onChange={e => setRelTarget(e.target.value)}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                  >
                    <option value="">Select Character...</option>
                    {characters.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-[var(--text-muted)] block">Relationship Karmic Tie Type</label>
                <select 
                  value={relType} 
                  onChange={e => setRelType(e.target.value as any)}
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-2.5 text-[var(--text-primary)]"
                >
                  <option value="Master-Disciple">Master-Disciple (Heritage transfer)</option>
                  <option value="Dao Companions">Dao Companions (Soul bind bond)</option>
                  <option value="Sworn Enemies">Sworn Enemies (Bloody family vengeance)</option>
                  <option value="Bitter Rivals">Bitter Rivals (Competitive duelists)</option>
                  <option value="Sworn Siblings">Sworn Siblings (Blood pact brothers)</option>
                  <option value="Unrequited Love">Unrequited Love (Hidden mortal affinity)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddRelation(false)} className="px-4 py-2 bg-zinc-800 text-[var(--text-secondary)] rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[var(--accent-purple)] text-white rounded-xl font-bold cursor-pointer">Weave Tie</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
