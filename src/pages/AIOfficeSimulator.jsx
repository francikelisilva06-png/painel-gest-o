import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Users, Sparkles, AlertTriangle, Shield, Play, RefreshCw, 
  Terminal, BarChart3, HelpCircle, Layers, CheckCircle2, Coffee, Video, Target, 
  DollarSign, ArrowRight, Eye, ShieldAlert, Minimize2, Maximize2, Compass, MessageSquare
} from 'lucide-react';
import { useStore } from '../store';
import { AgentManager } from '../agents/AgentManager';

// Custom blocky pixel-art SVG characters representing animated office workers
const renderAvatar = (agent, state) => {
  const hairColor = agent.hairColor || '#4a3728';
  const shirtColor = agent.shirtColor || '#3b82f6';
  const skinColor = agent.skinColor || '#fcd34d';
  const pantsColor = agent.pantsColor || '#1f2937';
  const accessory = agent.accessory;

  // Typing speed fluctuations slightly per agent
  const typingDur = agent.id === 'ceo' ? '0.2s' : '0.35s';

  return (
    <div className={`avatar-wrapper ${state}`} style={{ 
      position: 'relative', 
      width: '38px', 
      height: '52px',
      transform: 'translateY(-14px)' // Lift off floor grid slightly to stand beautifully upright
    }}>
      <svg viewBox="0 0 32 48" shapeRendering="crispEdges" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        {/* Soft Drop shadow behind sprite - pixelated shadow rectangle */}
        <rect x="6" y="44" width="20" height="4" fill="rgba(0, 0, 0, 0.4)" rx="2" />

        {/* Sit Chair Backrest (Rendered behind the character body) */}
        {state === 'sitting' && (
          <g>
            {/* Chair post */}
            <rect x="14" y="30" width="4" height="6" fill="#475569" />
            
            {/* Chair cushion backing - premium retro-style curve design */}
            {agent.id === 'ceo' || agent.id === 'supervisor' || agent.id === 'finance_analyst' ? (
              /* Executive leather chair */
              <g>
                <rect x="5" y="10" width="22" height="22" fill="#3f1b15" stroke="#1f0a07" strokeWidth="1.5" rx="3" />
                <rect x="9" y="6" width="14" height="5" fill="#3f1b15" stroke="#1f0a07" strokeWidth="1.5" rx="1.5" />
              </g>
            ) : agent.id === 'campaign_creator' || agent.id === 'video_agent' || agent.id === 'trend_agent' ? (
              /* High-end Gaming chair */
              <g>
                <rect x="4" y="6" width="24" height="26" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" rx="3.5" />
                {/* Gaming chair color accents */}
                <rect x="4" y="6" width="3" height="26" fill="#00f2fe" />
                <rect x="25" y="6" width="3" height="26" fill="#00f2fe" />
                <rect x="8" y="3" width="16" height="4" fill="#0f172a" rx="1.5" />
              </g>
            ) : (
              /* Standard Ergonomic office chair */
              <rect x="6" y="12" width="20" height="20" fill="#334155" stroke="#1e293b" strokeWidth="1.2" rx="3" />
            )}
          </g>
        )}

        {/* Legs Group (Blocky) */}
        <g>
          {state === 'walking' || state === 'carrying' ? (
            <>
              {/* Walking leg swing animation */}
              <g transform="rotate(15 12 32)">
                <animateTransform attributeName="transform" type="rotate" values="-24 12 32; 24 12 32; -24 12 32" dur="0.45s" repeatCount="indefinite" />
                <rect x="10.5" y="32" width="4" height="10" fill={pantsColor} />
                <rect x="10" y="41" width="4.5" height="2.5" fill="#1e1510" rx="0.5" />
              </g>
              <g transform="rotate(-15 19 32)">
                <animateTransform attributeName="transform" type="rotate" values="24 19 32; -24 19 32; 24 19 32" dur="0.45s" repeatCount="indefinite" />
                <rect x="17.5" y="32" width="4" height="10" fill={pantsColor} />
                <rect x="17.5" y="41" width="4.5" height="2.5" fill="#1e1510" rx="0.5" />
              </g>
            </>
          ) : state === 'sitting' ? (
            <>
              {/* Sitting bent legs */}
              <rect x="9" y="31" width="14" height="4" fill={pantsColor} />
              <rect x="9" y="35" width="4" height="6" fill={pantsColor} />
              <rect x="19" y="35" width="4" height="6" fill={pantsColor} />
              <rect x="8.5" y="40" width="4.5" height="2.5" fill="#1e1510" rx="0.5" />
              <rect x="18.5" y="40" width="4.5" height="2.5" fill="#1e1510" rx="0.5" />
            </>
          ) : (
            <>
              {/* Idle standing legs */}
              <rect x="10.5" y="32" width="4" height="10" fill={pantsColor} />
              <rect x="10" y="41" width="4.5" height="2.5" fill="#1e1510" rx="0.5" />
              <rect x="17.5" y="32" width="4" height="10" fill={pantsColor} />
              <rect x="17.5" y="41" width="4.5" height="2.5" fill="#1e1510" rx="0.5" />
            </>
          )}
        </g>

        {/* Torso / Shirt (Chibi round cut) */}
        <rect x="9" y="20" width="14" height="13" fill={shirtColor} rx="2" />

        {/* Accessory: Shirt graphics / Blazer details */}
        {agent.id === 'ceo' && (
          <g>
            {/* CEO gold blazer collar line */}
            <path d="M 9 20 L 13 32 M 23 20 L 19 32" stroke="#fbbf24" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* White undershirt V */}
            <polygon points="13,20 19,20 16,26" fill="#ffffff" />
            {/* Red necktie */}
            <rect x="15.5" y="21" width="1" height="5" fill="#ef4444" />
          </g>
        )}
        {agent.id === 'video_agent' && (
          <g>
            {/* Video player play symbol on shirt */}
            <polygon points="14,24 14,29 19,26.5" fill="#ffffff" />
          </g>
        )}
        {agent.id === 'design_creator' && (
          <g>
            {/* Design palette colors on shirt */}
            <circle cx="12" cy="24" r="1.5" fill="#f43f5e" />
            <circle cx="16" cy="24" r="1.5" fill="#3b82f6" />
            <circle cx="14" cy="27" r="1.5" fill="#eab308" />
          </g>
        )}
        {agent.id === 'workflow_agent' && (
          <g>
            {/* Tech grid automation icon */}
            <rect x="13" y="23" width="6" height="6" fill="none" stroke="#22c55e" strokeWidth="1" rx="0.5" />
            <circle cx="16" cy="26" r="1" fill="#22c55e" />
          </g>
        )}
        {agent.id === 'safety_agent' && (
          <g>
            {/* Shield graphics for Safety Officer */}
            <path d="M 13 23 L 19 23 L 19 26 Q 16 29 13 26 Z" fill="#fcd34d" stroke="#b45309" strokeWidth="1" />
          </g>
        )}

        {/* Accessory: Tie (Blocky) */}
        {accessory === 'tie' && agent.id !== 'ceo' && (
          <rect x="15" y="20" width="2" height="9" fill="#ef4444" rx="0.5" />
        )}
        
        {/* Collar Neck */}
        <rect x="13" y="18" width="6" height="3.5" fill={skinColor} />

        {/* Head (Chibi cute round head) */}
        <rect x="8" y="7" width="16" height="13" fill={skinColor} rx="3.5" />

        {/* Unique Hair Styles based on agent id with highlights */}
        {agent.id === 'ceo' && (
          <g>
            {/* Sofia Bun */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <circle cx="16" cy="2" r="3" fill={hairColor} />
            {/* Gold hair tie */}
            <rect x="14" y="3.5" width="4" height="1" fill="#fbbf24" />
            <path d="M 6 8 L 8 13 M 26 8 L 24 13" stroke={hairColor} strokeWidth="2" strokeLinecap="round" />
            {/* Hair highlight */}
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.2" />
          </g>
        )}
        {agent.id === 'brain' && (
          <g>
            {/* Alex short spiky hair */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <rect x="7" y="8" width="2.5" height="5" fill={hairColor} />
            <rect x="22.5" y="8" width="2.5" height="5" fill={hairColor} />
            <polygon points="12,4 14,2 16,4" fill={hairColor} />
            <polygon points="16,4 18,2 20,4" fill={hairColor} />
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.15" />
          </g>
        )}
        {agent.id === 'supervisor' && (
          <g>
            {/* Laura Bun */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <circle cx="16" cy="1.5" r="3.5" fill={hairColor} />
            {/* Purple Ribbon */}
            <path d="M 13 3 L 19 3" stroke="#a855f7" strokeWidth="1.5" />
            <path d="M 6 8 L 9 14 M 26 8 L 23 14" stroke={hairColor} strokeWidth="2.5" strokeLinecap="round" />
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.2" />
          </g>
        )}
        {agent.id === 'design_creator' && (
          <g>
            {/* Gabriel Spiky Hair */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <path d="M 8 4 L 7 1 M 12 4 L 11 1 M 16 4 L 16 0 M 20 4 L 21 1 M 24 4 L 25 1" stroke={hairColor} strokeWidth="2.5" strokeLinecap="round" />
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.25" />
          </g>
        )}
        {agent.id === 'campaign_creator' && (
          <g>
            {/* Jessica Twin Tails flowing hair */}
            <rect x="7" y="4" width="18" height="6" fill={hairColor} rx="1.5" />
            {/* Twin tails on sides */}
            <path d="M 6 7 Q 2 12 4 20" fill="none" stroke={hairColor} strokeWidth="3" strokeLinecap="round" />
            <path d="M 26 7 Q 30 12 28 20" fill="none" stroke={hairColor} strokeWidth="3" strokeLinecap="round" />
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.2" />
          </g>
        )}
        {agent.id === 'video_agent' && (
          <g>
            {/* Tiago cap backward */}
            <rect x="7" y="5" width="18" height="5" fill="#f97316" rx="2" />
            {/* Cap brim pointing backward */}
            <rect x="4" y="7" width="5" height="1.5" fill="#f97316" rx="0.5" />
            <rect x="7" y="9.5" width="3" height="4" fill={hairColor} />
            <rect x="22" y="9.5" width="3" height="4" fill={hairColor} />
          </g>
        )}
        {agent.id === 'demand_forecast' && (
          <g>
            {/* Mariana Ponytail */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <path d="M 7 8 Q 3 13 4 22" fill="none" stroke={hairColor} strokeWidth="3.5" strokeLinecap="round" />
            {/* Green hair tie */}
            <circle cx="6" cy="8" r="1.5" fill="#22c55e" />
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.2" />
          </g>
        )}
        {agent.id === 'finance_analyst' && (
          <g>
            {/* Bruno Side Part */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <path d="M 7 4 L 14 4 L 14 7 Z" fill="#ffffff" fillOpacity="0.15" />
            <rect x="7" y="8" width="2" height="3" fill={hairColor} />
            <rect x="23" y="8" width="2" height="3" fill={hairColor} />
          </g>
        )}
        {agent.id === 'sac_agent' && (
          <g>
            {/* Amanda cute pigtails */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <circle cx="5" cy="5" r="3" fill={hairColor} />
            <circle cx="27" cy="5" r="3" fill={hairColor} />
            {/* White clips */}
            <rect x="7" y="5" width="1.5" height="2.5" fill="#ffffff" />
            <rect x="23.5" y="5" width="1.5" height="2.5" fill="#ffffff" />
          </g>
        )}
        {agent.id === 'trend_agent' && (
          <g>
            {/* Lucas Spiky Blue */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <polygon points="9,4 10,1 12,4" fill={hairColor} />
            <polygon points="14,4 15,0 17,4" fill={hairColor} />
            <polygon points="19,4 20,1 22,4" fill={hairColor} />
            {/* Cyan highlights */}
            <polygon points="14.5,3 15,1 16,3" fill="#00f2fe" />
          </g>
        )}
        {agent.id === 'workflow_agent' && (
          <g>
            {/* Rodrigo Tech Cut */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <rect x="8" y="3" width="16" height="1.5" fill={hairColor} rx="0.5" />
            <rect x="7" y="8.5" width="1.5" height="2.5" fill={hairColor} />
            <rect x="23.5" y="8.5" width="1.5" height="2.5" fill={hairColor} />
          </g>
        )}
        {agent.id === 'safety_agent' && (
          <g>
            {/* Clara Elegant cut */}
            <rect x="7" y="4" width="18" height="5" fill={hairColor} rx="1.5" />
            <rect x="6.5" y="8" width="3" height="7.5" fill={hairColor} rx="1" />
            <rect x="22.5" y="8" width="3" height="7.5" fill={hairColor} rx="1" />
            <rect x="9" y="5" width="14" height="1" fill="#ffffff" fillOpacity="0.25" />
          </g>
        )}

        {/* Expressive Face Elements (Anime Blinking Eyes, Rosy Blush Cheeks, Mouths) */}
        <g>
          {/* Cozy Rosy cheeks */}
          <rect x="9.5" y="15" width="2.5" height="1.5" fill="#f472b6" opacity="0.65" rx="0.5" />
          <rect x="20" y="15" width="2.5" height="1.5" fill="#f472b6" opacity="0.65" rx="0.5" />

          {/* Expressive Mouth */}
          {state === 'coffee' ? (
            /* Happy coffee sip smile */
            <path d="M 14.5 15.5 Q 16 17 17.5 15.5" fill="none" stroke="#3e1b15" strokeWidth="1" strokeLinecap="round" />
          ) : agent.speech ? (
            /* Speaking open mouth - vibrating */
            <circle cx="16" cy="16" r="1.5" fill="#3e1b15">
              <animate attributeName="r" values="1.2;2;1.2" dur="0.2s" repeatCount="indefinite" />
            </circle>
          ) : (
            /* Standard tiny smile */
            <path d="M 15 16 Q 16 17 17 16" fill="none" stroke="#3e1b15" strokeWidth="1.2" strokeLinecap="round" />
          )}

          {/* Large Shiny Anime Blinking Eyes / Glasses */}
          {accessory === 'glasses' ? (
            <g>
              {/* Glasses rim */}
              <rect x="9.5" y="10.5" width="5.5" height="4.5" fill="none" stroke="#00f2fe" strokeWidth="1.2" rx="1.5" />
              <rect x="17" y="10.5" width="5.5" height="4.5" fill="none" stroke="#00f2fe" strokeWidth="1.2" rx="1.5" />
              <line x1="15" y1="12" x2="17" y2="12" stroke="#00f2fe" strokeWidth="1.2" />
              
              {/* Blinking eyes inside glasses */}
              <g>
                <rect x="11" y="12" width="2.5" height="2" fill="#000">
                  <animate attributeName="height" values="2;0;2" dur="3.5s" repeatCount="indefinite" keyTimes="0;0.94;1" />
                  <animate attributeName="y" values="12;13;12" dur="3.5s" repeatCount="indefinite" keyTimes="0;0.94;1" />
                </rect>
                <rect x="18.5" y="12" width="2.5" height="2" fill="#000">
                  <animate attributeName="height" values="2;0;2" dur="3.5s" repeatCount="indefinite" keyTimes="0;0.94;1" />
                  <animate attributeName="y" values="12;13;12" dur="3.5s" repeatCount="indefinite" keyTimes="0;0.94;1" />
                </rect>
                {/* Shiny white eye pixel */}
                <rect x="11" y="12" width="1" height="1" fill="#fff">
                  <animate attributeName="opacity" values="1;0;1" dur="3.5s" repeatCount="indefinite" keyTimes="0;0.94;1" />
                </rect>
                <rect x="18.5" y="12" width="1" height="1" fill="#fff">
                  <animate attributeName="opacity" values="1;0;1" dur="3.5s" repeatCount="indefinite" keyTimes="0;0.94;1" />
                </rect>
              </g>
            </g>
          ) : (
            <g>
              {/* Large beautiful pupil eyes with blink animation */}
              <g>
                <rect x="10.5" y="11" width="3" height="4.5" fill="#1e293b" rx="1">
                  <animate attributeName="height" values="4.5;0.2;4.5" dur="3.8s" repeatCount="indefinite" keyTimes="0;0.95;1" />
                  <animate attributeName="y" values="11;13.2;11" dur="3.8s" repeatCount="indefinite" keyTimes="0;0.95;1" />
                </rect>
                <rect x="18.5" y="11" width="3" height="4.5" fill="#1e293b" rx="1">
                  <animate attributeName="height" values="4.5;0.2;4.5" dur="3.8s" repeatCount="indefinite" keyTimes="0;0.95;1" />
                  <animate attributeName="y" values="11;13.2;11" dur="3.8s" repeatCount="indefinite" keyTimes="0;0.95;1" />
                </rect>
                {/* Shiny white anime highlight inside eye pupils */}
                <rect x="10.5" y="11" width="1.2" height="1.2" fill="#ffffff">
                  <animate attributeName="opacity" values="1;0;1" dur="3.8s" repeatCount="indefinite" keyTimes="0;0.95;1" />
                </rect>
                <rect x="18.5" y="11" width="1.2" height="1.2" fill="#ffffff">
                  <animate attributeName="opacity" values="1;0;1" dur="3.8s" repeatCount="indefinite" keyTimes="0;0.95;1" />
                </rect>
              </g>
            </g>
          )}
        </g>

        {/* Accessory: Headset (Cozy high-end details) */}
        {accessory === 'headset' && (
          <g>
            {/* Headset headband over hair */}
            <path d="M 7 11 Q 16 2 25 11" fill="none" stroke="#a855f7" strokeWidth="2.5" />
            <rect x="5.5" y="10" width="3" height="6.5" fill="#3b82f6" rx="1" />
            <rect x="23.5" y="10" width="3" height="6.5" fill="#3b82f6" rx="1" />
            <path d="M 8 14 Q 12 17 15 15" fill="none" stroke="#1d4ed8" strokeWidth="1" />
          </g>
        )}

        {/* Arms Group (Blocky & Animated chibi style with white hands) */}
        <g>
          {state === 'sitting' ? (
            <>
              {/* Typing Arms Animation */}
              <g transform="rotate(65 9 23)">
                <animateTransform attributeName="transform" type="rotate" values="50 9 23; 80 9 23; 50 9 23" dur={typingDur} repeatCount="indefinite" />
                <rect x="7" y="21" width="3" height="8" fill={shirtColor} rx="1" />
                <rect x="7" y="28" width="3" height="2" fill={skinColor} rx="0.5" />
              </g>
              <g transform="rotate(-65 23 23)">
                <animateTransform attributeName="transform" type="rotate" values="-50 23 23; -80 23 23; -50 23 23" dur={typingDur} repeatCount="indefinite" />
                <rect x="22" y="21" width="3" height="8" fill={shirtColor} rx="1" />
                <rect x="22" y="28" width="3" height="2" fill={skinColor} rx="0.5" />
              </g>
            </>
          ) : state === 'coffee' ? (
            <>
              {/* Left arm resting */}
              <rect x="6.5" y="21" width="3" height="9" fill={shirtColor} rx="1" />
              <rect x="6.5" y="29.5" width="3" height="2" fill={skinColor} rx="0.5" />
              
              {/* Right arm lifting steaming coffee mug to mouth */}
              <g transform="rotate(-55 22 23)">
                <animateTransform attributeName="transform" type="rotate" values="-55 22 23; -115 22 23; -55 22 23" dur="2.2s" repeatCount="indefinite" />
                <rect x="22" y="21" width="3" height="8.5" fill={shirtColor} rx="1" />
                <rect x="22" y="28.5" width="3" height="2" fill={skinColor} rx="0.5" />
                
                {/* Vintage red Mug lifting */}
                <g transform="translate(20, 29.5)">
                  <rect x="0" y="0" width="5.5" height="5.5" fill="#ef4444" rx="1" />
                  <rect x="4.5" y="1" width="2" height="3.5" fill="none" stroke="#ef4444" strokeWidth="1" />
                  
                  {/* Steaming block pixel rising */}
                  <rect x="1.5" y="-3.5" width="1.5" height="1.5" fill="#ffffff" opacity="0.8">
                    <animate attributeName="y" values="-3.5; -7.5; -3.5" dur="1s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8; 0; 0.8" dur="1s" repeatCount="indefinite" />
                  </rect>
                </g>
              </g>
            </>
          ) : state === 'carrying' ? (
            <>
              {/* Carrying Folder */}
              <rect x="6.5" y="21" width="3" height="9.5" fill={shirtColor} rx="1" />
              <rect x="6.5" y="29.5" width="3" height="2" fill={skinColor} rx="0.5" />
              
              <rect x="22" y="21" width="3" height="8.5" fill={shirtColor} rx="1" transform="rotate(-45 22 21)" />
              {/* Document folder shape */}
              <g transform="translate(18, 22) rotate(-10)">
                <rect x="0" y="0" width="9" height="7" fill="#d97706" rx="1" />
                <rect x="1.5" y="1.5" width="6" height="4" fill="#ffffff" />
              </g>
            </>
          ) : (
            <>
              {/* Idle standing arms */}
              <rect x="6.5" y="21" width="3" height="9.5" fill={shirtColor} rx="1" />
              <rect x="22.5" y="21" width="3" height="9.5" fill={shirtColor} rx="1" />
              <rect x="6.5" y="29.5" width="3" height="2" fill={skinColor} rx="0.5" />
              <rect x="22.5" y="29.5" width="3" height="2" fill={skinColor} rx="0.5" />
            </>
          )}
        </g>
      </svg>
    </div>
  );
};

export default function AIOfficeSimulator() {
  const { syncInterval } = useStore();
  const [tick, setTick] = useState(0);
  
  // Camera Control System
  const [camera, setCamera] = useState({ x: 10, y: -250, zoom: 0.95 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [followAgentId, setFollowAgentId] = useState(null);
  const [selectedAgentId, setSelectedAgentId] = useState('ceo');
  const [activeTab, setActiveTab] = useState('directives'); // directives, reasoning, performance
  
  // Simulation States
  const [crisisMode, setCrisisMode] = useState(false);
  const [crisisType, setCrisisType] = useState('roas'); // roas, stock, margin
  const [meetingActive, setMeetingActive] = useState(false);
  const [meetingStep, setMeetingStep] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Active Collaborative Workflow Event State
  const [activeCollab, setActiveCollab] = useState(null);
  // Flying document animation coordinates
  const [flyingDoc, setFlyingDoc] = useState(null); 

  // Live Activity Feed list
  const [liveFeeds, setLiveFeeds] = useState([
    { id: 1, text: '☕ Coffee break: Gabriel Design foi tomar um café na Coffee Area para buscar inspiração.', type: 'coffee' },
    { id: 2, text: '📈 Jessica Ads recalibrou lances no TikTok Shop (ROAS atualizado para 4.8x).', type: 'action' },
    { id: 3, text: '💰 Shopee Conta 2: Nova venda! Moletom Heavy Cotton Oversized (R$189.90)', type: 'order' },
    { id: 4, text: '🛡️ Clara Safety bloqueou uma tentativa de campanha com margem < 15%.', type: 'safe' }
  ]);

  // Telemetry logs
  const [simLogs, setSimLogs] = useState([
    '[INIT] PARTNERAI OFFICE WORLD inicializado.',
    '[PHYSICS] Planta aberta de parquet e colisor ativo.',
    '[ROUTING] Sincronização de webhooks de tráfego ativa na Shopee & TikTok Shop.'
  ]);

  const audioCtxRef = useRef(null);

  // Play retro synth bleeps
  const playRetroSound = (type = 'click') => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'click') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(350, now);
        osc.frequency.setValueAtTime(180, now + 0.05);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'success') {
        // Classic coin sound
        osc.type = 'square';
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.setValueAtTime(880, now + 0.08); // A5
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'alert') {
        // Danger alert sweep
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(150, now + 0.25);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.27);
        osc.start(now);
        osc.stop(now + 0.27);
      } else if (type === 'coffee') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.setValueAtTime(250, now + 0.06);
        osc.frequency.setValueAtTime(350, now + 0.12);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'typing') {
        // Pixel art keyboard tapping clicking sound
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600 + Math.random() * 200, now);
        gain.gain.setValueAtTime(0.008, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.03);
        osc.start(now);
        osc.stop(now + 0.03);
      }
    } catch (e) {
      console.warn('Web Audio Context fail:', e);
    }
  };

  // Helper to obtain monitor active task text matching agent's work
  const getScreenTaskText = (id) => {
    const tasks = {
      ceo: 'Reviewing Strategy',
      brain: 'Optimizing DB nodes',
      supervisor: 'Auditing system logs',
      design_creator: 'Creating Collection',
      campaign_creator: 'Optimizing Campaign',
      video_agent: 'Editing TikTok Promo',
      demand_forecast: 'Sourcing stock',
      finance_analyst: 'Calculating Profit',
      sac_agent: 'Answering support tickets',
      trend_agent: 'Scanning viral hashtags',
      workflow_agent: 'DevOps CRON check',
      safety_agent: 'Enforcing budget limit'
    };
    return tasks[id] || 'Active Task';
  };

  // Helper to obtain short status text for floating bubble
  const getLiveStatusText = (ag) => {
    if (ag.state === 'walking' || ag.state === 'carrying') {
      return 'Moving...';
    }
    if (ag.state === 'coffee') {
      return 'Coffee Break ☕';
    }
    const statusMap = {
      ceo: 'Reviewing strategic goals',
      brain: 'Analyzing telemetry',
      supervisor: 'Supervising operations',
      design_creator: 'Creating Oversized Tee',
      campaign_creator: 'Optimizing ROAS: 4.8x',
      video_agent: 'Creating TikTok video',
      demand_forecast: 'Auditing Shopee stock',
      finance_analyst: 'Auditing ledger margin',
      sac_agent: 'Replying customer support',
      trend_agent: 'Scanning viral hashtags',
      workflow_agent: 'Monitoring DevOps CRON',
      safety_agent: 'Enforcing ad limits'
    };
    return statusMap[ag.id] || 'Working...';
  };

  // Sound Alarm Loop in Crisis
  useEffect(() => {
    let loop;
    if (crisisMode && soundEnabled) {
      loop = setInterval(() => {
        playRetroSound('alert');
      }, 1200);
    }
    return () => {
      if (loop) clearInterval(loop);
    };
  }, [crisisMode, soundEnabled]);

  // Helper to obtain default agent task reflecting required work interactions
  const getDefaultAgentTask = (id) => {
    const tasks = {
      ceo: 'Planejando direcionamento estratégico...',
      brain: 'Varrendo métricas de tráfego...',
      supervisor: 'Auditando CRON e logs...',
      design_creator: 'drawing shirt concepts (Desenhando novos conceitos de camisetas)...',
      campaign_creator: 'reviewing charts (Revisando gráficos de desempenho)...',
      video_agent: 'showing mockups (Mostrando mockups de camisetas)...',
      demand_forecast: 'inventory monitoring (Monitorando inventários de roupas)...',
      finance_analyst: 'checking metrics (Verificando métricas financeiras)...',
      sac_agent: 'Sanando disputas de reembolso...',
      trend_agent: 'Monitorando hashtags no Twitter...',
      workflow_agent: 'Monitorando CRON da Commerce OS...',
      safety_agent: 'Validando limites de verba ads...'
    };
    return tasks[id] || 'Trabalhando...';
  };

  // Coordinate system for all Areas inside our ONE large open-office floor
  const roomCoordinates = {
    'CEO Area': { x: 200, y: 180 },
    'Small meeting tables': { x: 600, y: 180 },
    'Automation Team Area': { x: 1000, y: 180 },
    'Design Team Area': { x: 200, y: 500 },
    'Marketing Team Area': { x: 600, y: 500 },
    'Production Team Area': { x: 200, y: 820 },
    'Finance Team Area': { x: 600, y: 820 },
    'Customer Service Area': { x: 1000, y: 820 },
    'Growth Team Area': { x: 200, y: 1100 },
    'Coffee Area': { x: 600, y: 1100 }
  };

  // List of Desks for the single open office layout
  const deskAssets = [
    { id: 'ceo', name: 'CEO Suite Desk', x: 200, y: 180, color: '#8b5a2b', type: 'executive', glow: '#dfc19b', preview: 'strategy' },
    { id: 'brain', name: 'Brain Server Desk', x: 140, y: 220, color: '#8b5a2b', type: 'console', glow: '#dfc19b', preview: 'nodes' },
    { id: 'supervisor', name: 'Auditor Screen Desk', x: 260, y: 200, color: '#8b5a2b', type: 'standard', glow: '#dfc19b', preview: 'logs' },
    { id: 'design_creator', name: 'Design Drafting Desk', x: 200, y: 500, color: '#8b5a2b', type: 'drafting', glow: '#dfc19b', preview: 'shirt' },
    { id: 'campaign_creator', name: 'Jessica Marketing Desk', x: 600, y: 500, color: '#8b5a2b', type: 'dual-screen', glow: '#dfc19b', preview: 'charts' },
    { id: 'video_agent', name: 'Tiago Video Desk', x: 1000, y: 500, color: '#8b5a2b', type: 'dual-screen', glow: '#dfc19b', preview: 'timeline' },
    { id: 'demand_forecast', name: 'Mariana Cargo Counter', x: 200, y: 820, color: '#8b5a2b', type: 'cargo-counter', glow: '#dfc19b', preview: 'boxes' },
    { id: 'finance_analyst', name: 'Bruno Ledger Desk', x: 600, y: 820, color: '#8b5a2b', type: 'standard', glow: '#dfc19b', preview: 'ledger' },
    { id: 'sac_agent', name: 'Amanda SAC Ticket Desk', x: 1000, y: 820, color: '#8b5a2b', type: 'standard', glow: '#dfc19b', preview: 'chat' },
    { id: 'trend_agent', name: 'Lucas Growth Hub', x: 200, y: 1100, color: '#8b5a2b', type: 'standard', glow: '#dfc19b', preview: 'radar' },
    { id: 'workflow_agent', name: 'Rodrigo Automation Rack', x: 1000, y: 180, color: '#8b5a2b', type: 'console', glow: '#dfc19b', preview: 'code' },
    { id: 'safety_agent', name: 'Clara Shield Console', x: 960, y: 220, color: '#8b5a2b', type: 'console', glow: '#dfc19b', preview: 'lock' }
  ];

  // List of extra decorations to populate the office world
  const officeDecorations = [
    { type: 'bookshelf', x: 280, y: 120, name: 'Estante de Carvalho' },
    { type: 'bookshelf', x: 120, y: 460, name: 'Diretrizes Criativas' },
    { type: 'sofa', x: 440, y: 1060, name: 'Sofá de Descanso' },
    { type: 'sofa', x: 760, y: 1060, name: 'Sofá Coffee Social' },
    { type: 'wood-divider', x: 440, y: 500, name: 'Divisória Design' },
    { type: 'wood-divider', x: 440, y: 820, name: 'Divisória Finance' },
    { type: 'server-rack', x: 1080, y: 140, name: 'Mainframe Orquestrador' },
    { type: 'server-rack', x: 1080, y: 220, name: 'Backup de Segurança' }
  ];

  // Collaborative Event presets triggered periodically
  const collabEvents = [
    {
      senderId: 'design_creator',
      receiverId: 'campaign_creator',
      senderText: '🎨 Jessica, desenhei o mockup Oversized Boxy Tee! Veja o corte.',
      receiverText: '🎯 Sensacional! Vou criar os anúncios agora no TikTok e Shopee.',
      senderTask: 'drawing shirt concepts (Desenhando novos conceitos de camisetas)...',
      receiverTask: 'creating ads (Criando anúncios para TikTok e Shopee)...'
    },
    {
      senderId: 'campaign_creator',
      receiverId: 'finance_analyst',
      senderText: '💸 Bruno, o ROAS bateu 5.2x nos moletons! Posso subir a verba?',
      receiverText: '📈 EBITDA aprovado! Margens brutas sustentam escala imediata.',
      senderTask: 'reviewing charts (Revisando gráficos de desempenho)...',
      receiverTask: 'checking metrics (Verificando métricas financeiras)...'
    },
    {
      senderId: 'demand_forecast',
      receiverId: 'ceo',
      senderText: '🏭 Sofia, estoque virtual Shopee sincronizado e runway de 45 dias!',
      receiverText: '👑 Excelente, Mariana! Vamos planejar a queima estratégica de inverno.',
      senderTask: 'inventory monitoring (Monitorando estoque virtual)...',
      receiverTask: 'Avaliando metas estratégicas...'
    },
    {
      senderId: 'sac_agent',
      receiverId: 'campaign_creator',
      senderText: '💬 Jess, feedbacks elogiando muito a costura do moletom pre-venda!',
      receiverText: '🎯 Excelente prova social! Criando novo anúncio estático de depoimentos.',
      senderTask: 'Enviando sentimento do cliente...',
      receiverTask: 'creating ads (Criando anúncios de prova social)...'
    },
    {
      senderId: 'trend_agent',
      receiverId: 'design_creator',
      senderText: '📈 Gabriel, a hashtag #boxyhoodie está viralizando no TikTok agora!',
      receiverText: '🎨 Excelente! Vou adaptar nossa Boxy Tee para o mockup com capuz.',
      senderTask: 'Enviando relatório de hashtags...',
      receiverTask: 'showing mockups (Mostrando mockups adaptados)...'
    }
  ];

  // 12 Active animated workers (avatars)
  const [agents, setAgents] = useState([
    { id: 'ceo', name: 'Sofia CEO', dept: 'CEO Area', role: 'Diretora Executiva', hairColor: '#e0a96d', shirtColor: '#1e3a8a', skinColor: '#fed7aa', pantsColor: '#1e293b', accessory: 'tie', x: 200, y: 180, homeX: 200, homeY: 180, targetX: 200, targetY: 180, state: 'sitting', task: 'Planejando direcionamento estratégico...', progress: 40, speech: '' },
    { id: 'brain', name: 'Alex Brain', dept: 'CEO Area', role: 'Sócio IA Principal', hairColor: '#451a03', shirtColor: '#4c1d95', skinColor: '#ffedd5', pantsColor: '#374151', accessory: 'glasses', x: 140, y: 220, homeX: 140, homeY: 220, targetX: 140, targetY: 220, state: 'sitting', task: 'Varrendo métricas de tráfego...', progress: 65, speech: '' },
    { id: 'supervisor', name: 'Laura Auditora', dept: 'CEO Area', role: 'Supervisora Geral', hairColor: '#27272a', shirtColor: '#701a75', skinColor: '#fef08a', pantsColor: '#090d16', accessory: 'glasses', x: 260, y: 200, homeX: 260, homeY: 200, targetX: 260, targetY: 200, state: 'sitting', task: 'Auditando CRON e logs...', progress: 10, speech: '' },
    { id: 'design_creator', name: 'Gabriel Design', dept: 'Design Team Area', role: 'Criador Estampas', hairColor: '#b45309', shirtColor: '#065f46', skinColor: '#ffedd5', pantsColor: '#1e293b', accessory: 'headset', x: 200, y: 500, homeX: 200, homeY: 500, targetX: 200, targetY: 500, state: 'sitting', task: 'drawing shirt concepts (Desenhando novos conceitos de camisetas)...', progress: 80, speech: '' },
    { id: 'campaign_creator', name: 'Jessica Ads', dept: 'Marketing Team Area', role: 'Gestora Tráfego', hairColor: '#ea580c', shirtColor: '#9d174d', skinColor: '#fef08a', pantsColor: '#1e293b', accessory: 'headset', x: 600, y: 500, homeX: 600, homeY: 500, targetX: 600, targetY: 500, state: 'sitting', task: 'reviewing charts (Revisando gráficos de desempenho)...', progress: 30, speech: '' },
    { id: 'video_agent', name: 'Tiago Editor', dept: 'Design Team Area', role: 'TikTok Video Creator', hairColor: '#172554', shirtColor: '#f97316', skinColor: '#fed7aa', pantsColor: '#1e293b', accessory: 'hat', x: 1000, y: 500, homeX: 1000, homeY: 500, targetX: 1000, targetY: 500, state: 'sitting', task: 'showing mockups (Mostrando mockups de camisetas)...', progress: 50, speech: '' },
    { id: 'demand_forecast', name: 'Mariana Forecast', dept: 'Production Team Area', role: 'Previsora Giro', hairColor: '#451a03', shirtColor: '#15803d', skinColor: '#fed7aa', pantsColor: '#090d16', accessory: 'glasses', x: 200, y: 820, homeX: 200, homeY: 820, targetX: 200, targetY: 820, state: 'sitting', task: 'inventory monitoring (Monitorando inventário físico e virtual)...', progress: 95, speech: '' },
    { id: 'finance_analyst', name: 'Bruno Finanças', dept: 'Finance Team Area', role: 'EBITDA Custódio', hairColor: '#1e293b', shirtColor: '#1e293b', skinColor: '#ffedd5', pantsColor: '#1f2937', accessory: 'tie', x: 600, y: 820, homeX: 600, homeY: 820, targetX: 600, targetY: 820, state: 'sitting', task: 'checking metrics (Verificando métricas financeiras)...', progress: 15, speech: '' },
    { id: 'sac_agent', name: 'Amanda SAC', dept: 'Customer Service Area', role: 'Suporte Shopee', hairColor: '#a21caf', shirtColor: '#0369a1', skinColor: '#fef08a', pantsColor: '#1f2937', accessory: 'headset', x: 1000, y: 820, homeX: 1000, homeY: 820, targetX: 1000, targetY: 820, state: 'sitting', task: 'Sanando disputas de reembolso...', progress: 75, speech: '' },
    { id: 'trend_agent', name: 'Lucas Growth', dept: 'Growth Team Area', role: 'Caçador Tendências', hairColor: '#1e3a8a', shirtColor: '#b45309', skinColor: '#ffedd5', pantsColor: '#374151', accessory: 'glasses', x: 200, y: 1100, homeX: 200, homeY: 1100, targetX: 200, targetY: 1100, state: 'sitting', task: 'Monitorando hashtags no Twitter...', progress: 5, speech: '' },
    { id: 'workflow_agent', name: 'Rodrigo DevOps', dept: 'Automation Team Area', role: 'Orquestrador DevOps', hairColor: '#18181b', shirtColor: '#be123c', skinColor: '#fed7aa', pantsColor: '#090d16', accessory: 'glasses', x: 1000, y: 180, homeX: 1000, homeY: 180, targetX: 1000, targetY: 180, state: 'sitting', task: 'Monitorando CRON da Commerce OS...', progress: 88, speech: '' },
    { id: 'safety_agent', name: 'Clara Safety', dept: 'Automation Team Area', role: 'Guardiã Comercial', hairColor: '#65350f', shirtColor: '#991b1b', skinColor: '#fcd34d', pantsColor: '#1e293b', accessory: 'tie', x: 960, y: 220, homeX: 960, homeY: 220, targetX: 960, targetY: 220, state: 'sitting', task: 'Validando limites de verba ads...', progress: 99, speech: '' }
  ]);

  // Drag handles for the Camera Panning system
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setFollowAgentId(null); // Release lock
    setDragStart({ x: e.clientX - camera.x, y: e.clientY - camera.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setCamera(prev => ({
      ...prev,
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Zoom controls
  const handleZoom = (amount) => {
    playRetroSound('click');
    setCamera(prev => ({
      ...prev,
      zoom: Math.max(0.4, Math.min(2.5, prev.zoom + amount))
    }));
  };

  // Smooth Room Focus
  const handleFocusRoom = (roomName, customCoords) => {
    playRetroSound('click');
    setFollowAgentId(null);
    const coords = customCoords || roomCoordinates[roomName];
    if (coords) {
      setCamera({
        x: -coords.x + 350,
        y: -coords.y + 220,
        zoom: 1.05
      });
      setSimLogs(prev => [
        ...prev,
        `[CAMERA] Focando no setor: ${roomName.toUpperCase()}`
      ]);
    }
  };

  // Follow Mode lock
  const handleFollowAgent = (agentId) => {
    playRetroSound('click');
    setFollowAgentId(agentId);
    const ag = agents.find(a => a.id === agentId);
    if (ag) {
      setCamera({
        x: -ag.x + 350,
        y: -ag.y + 220,
        zoom: 1.25
      });
      setSimLogs(prev => [
        ...prev,
        `[CAMERA] Lock-On: Seguindo passos de ${ag.name}`
      ]);
    }
  };

  // Periodic physics / movement simulation step
  useEffect(() => {
    const physicsLoop = setInterval(() => {
      // 1. If a flying document is active, animate its coordinates
      if (flyingDoc) {
        setFlyingDoc(prevDoc => {
          if (!prevDoc) return null;
          const dx = prevDoc.targetX - prevDoc.x;
          const dy = prevDoc.targetY - prevDoc.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 15) {
            // Document arrived!
            return null;
          }

          return {
            ...prevDoc,
            x: prevDoc.x + (dx / dist) * 35,
            y: prevDoc.y + (dy / dist) * 35
          };
        });
      }

      setAgents(prevAgents => {
        return prevAgents.map(agent => {
          // Calculate movement interpolation
          const dx = agent.targetX - agent.x;
          const dy = agent.targetY - agent.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          let nextX = agent.x;
          let nextY = agent.y;
          let nextState = agent.state;
          let speech = agent.speech;

          if (dist > 10) {
            const speed = crisisMode ? 28 : 14;
            nextX = agent.x + (dx / dist) * speed;
            nextY = agent.y + (dy / dist) * speed;
            if (nextState !== 'carrying') {
              nextState = 'walking';
            }
          } else {
            // Arrived at target!
            if (agent.state === 'walking' || agent.state === 'carrying') {
              // Check if we arrived at Coffee counter
              if (agent.targetX === 600 && agent.targetY === 1100) {
                nextState = 'coffee';
                speech = '☕ Hum, café 8-bit premium!';
                playRetroSound('coffee');
              } 
              // Check if arrived at Board conference table
              else if (agent.targetX === 600 && agent.targetY === 180) {
                nextState = 'sitting';
                speech = '👥 Reunido no Conselho.';
              } 
              // Check if arrived at crisis war room (which is now secondary Small Meeting Tables)
              else if (crisisMode && agent.targetX === 1000 && agent.targetY === 1100) {
                nextState = 'sitting';
                speech = '👥 Alinhando crise!';
              }
              // Check if arrived for dynamic collaboration desk delivery
              else if (activeCollab && agent.id === activeCollab.senderId && activeCollab.phase === 'walking_to') {
                nextState = 'talking';
                speech = activeCollab.senderText;
                playRetroSound('success');

                // Trigger flying document from sender to receiver
                setFlyingDoc({
                  x: agent.x,
                  y: agent.y,
                  targetX: agent.targetX,
                  targetY: agent.targetY
                });

                // Advance collaboration state machine
                setTimeout(() => {
                  // Receiver responds
                  setAgents(current => current.map(subAg => {
                    if (subAg.id === activeCollab.receiverId) {
                      return {
                        ...subAg,
                        state: 'talking',
                        speech: activeCollab.receiverText
                      };
                    }
                    if (subAg.id === activeCollab.senderId) {
                      return { ...subAg, speech: '' };
                    }
                    return subAg;
                  }));

                  // Trigger flying document back to home/sender desk
                  setFlyingDoc({
                    x: agent.targetX,
                    y: agent.targetY,
                    targetX: agent.homeX,
                    targetY: agent.homeY
                  });

                  // Return home sequence
                  setTimeout(() => {
                    setAgents(current => current.map(subAg => {
                      if (subAg.id === activeCollab.senderId) {
                        return {
                          ...subAg,
                          targetX: subAg.homeX,
                          targetY: subAg.homeY,
                          state: 'walking',
                          speech: '🏃‍♂️ De volta ao posto!',
                          task: 'Trabalhando...'
                        };
                      }
                      if (subAg.id === activeCollab.receiverId) {
                        return {
                          ...subAg,
                          state: 'sitting',
                          speech: '',
                          task: activeCollab.receiverTask
                        };
                      }
                      return subAg;
                    }));

                    setActiveCollab(null);
                  }, 3000);

                }, 3000);

              } else {
                nextState = 'sitting';
                speech = '';
              }
            }
          }

          // Fluctuate progress and tasks
          let progress = agent.progress;
          let task = agent.task;

          if (nextState === 'sitting' && !meetingActive) {
            progress += Math.floor(Math.random() * 8) + 2;
            if (progress >= 100) {
              progress = 0;
              const speechTriggers = [
                '💡 Ideia: Ajustar caimento nos moletons!',
                '📊 ROAS recalibrado para 4.8x!',
                '✅ Estoque virtual Shopee sincronizado.',
                '🛡️ Margens aprovadas, sem vazamentos.',
                '📝 Novo post viral compilado!'
              ];
              speech = speechTriggers[Math.floor(Math.random() * speechTriggers.length)];
              playRetroSound('success');
            }
          } else if (nextState === 'coffee') {
            // Decrement coffee break duration
            progress = Math.max(0, progress - 15);
            if (progress <= 0) {
              // Return home
              return {
                ...agent,
                x: nextX,
                y: nextY,
                targetX: agent.homeX,
                targetY: agent.homeY,
                state: 'walking',
                progress: 20,
                speech: '🏃‍♂️ De volta ao trabalho!',
                task: 'Trabalhando...'
              };
            }
          }

          return {
            ...agent,
            x: nextX,
            y: nextY,
            state: nextState,
            progress,
            speech,
            task
          };
        });
      });

      // Update board room dialogue sequence steps during meeting councils
      if (meetingActive) {
        setMeetingStep(prev => (prev + 1) % 6);
      }

      // Play retro keyboard typing sounds occasionally if the selected agent is sitting/working
      if (soundEnabled && Math.random() > 0.55) {
        setAgents(current => {
          const selectedAg = current.find(a => a.id === selectedAgentId);
          if (selectedAg && selectedAg.state === 'sitting' && !meetingActive) {
            setTimeout(() => playRetroSound('typing'), 0);
          }
          return current;
        });
      }

      setTick(t => t + 1);
    }, 400);

    return () => clearInterval(physicsLoop);
  }, [crisisMode, meetingActive, activeCollab, flyingDoc, soundEnabled, selectedAgentId]);

  // Periodic random behavior logic (Collaborations & Coffee breaks)
  useEffect(() => {
    const behaviorLoop = setInterval(() => {
      if (meetingActive || crisisMode || activeCollab) return;

      // 50% chance to trigger coffee break, 50% to trigger collaborative desk meeting
      if (Math.random() > 0.55) {
        // Trigger Coffee break
        setAgents(prev => {
          const keys = prev.filter(a => a.state === 'sitting' && a.id !== 'ceo');
          if (keys.length === 0) return prev;
          const targetAgent = keys[Math.floor(Math.random() * keys.length)];
          
          setLiveFeeds(f => [
            { id: `${Date.now()}-${Math.random()}`, text: `☕ Coffee Break: ${targetAgent.name} está caminhando para a Coffee Area.`, type: 'coffee' },
            ...f.slice(0, 6)
          ]);
          setSimLogs(l => [
            ...l,
            `[COFFEE] Agente ${targetAgent.name} foi recarregar cafeína na cafeteria.`
          ]);

          return prev.map(a => {
            if (a.id === targetAgent.id) {
              return {
                ...a,
                targetX: 600,
                targetY: 1100,
                state: 'walking',
                speech: '🏃‍♂️ Café rápido!',
                task: 'Indo tomar café...'
              };
            }
            return a;
          });
        });
      } else {
        // Trigger desk collaboration movement!
        const collab = collabEvents[Math.floor(Math.random() * collabEvents.length)];
        const senderAg = agents.find(a => a.id === collab.senderId);
        const receiverAg = agents.find(a => a.id === collab.receiverId);

        if (senderAg && receiverAg && senderAg.state === 'sitting' && receiverAg.state === 'sitting') {
          setActiveCollab({
            ...collab,
            phase: 'walking_to'
          });

          setSimLogs(l => [
            ...l,
            `[COLLAB] ${senderAg.name} se deslocando até mesa de ${receiverAg.name} para entregar projeto.`
          ]);

          setLiveFeeds(f => [
            { id: `${Date.now()}-${Math.random()}`, text: `🤝 Colaboração: ${senderAg.name} está entregando projeto para ${receiverAg.name}.`, type: 'action' },
            ...f.slice(0, 6)
          ]);

          // Set sender to walk to receiver desk
          setAgents(prev => prev.map(a => {
            if (a.id === senderAg.id) {
              return {
                ...a,
                targetX: receiverAg.homeX + 15,
                targetY: receiverAg.homeY + 15,
                state: 'carrying',
                speech: '🏃‍♂️ Levando projeto...',
                task: collab.senderTask
              };
            }
            return a;
          }));
        }
      }
    }, 18000);

    return () => clearInterval(behaviorLoop);
  }, [meetingActive, crisisMode, activeCollab, agents]);

  // Sync camera position in follow-lock mode
  useEffect(() => {
    if (followAgentId) {
      const ag = agents.find(a => a.id === followAgentId);
      if (ag) {
        setCamera(prev => ({
          ...prev,
          x: -ag.x + 350,
          y: -ag.y + 220
        }));
      }
    }
  }, [agents, followAgentId]);

  // Extraordinary meeting trigger
  const handleTriggerMeeting = () => {
    playRetroSound('success');
    setMeetingActive(true);
    setMeetingStep(0);
    setSimLogs(prev => [
      ...prev,
      '[MEETING] Reunião extraordinária convocada nas mesas redondas centrais.'
    ]);
    setLiveFeeds(f => [
      { id: `${Date.now()}-${Math.random()}`, text: '👥 Alinhamento: Sofia CEO convocou diretores para debater métricas.', type: 'meeting' },
      ...f.slice(0, 6)
    ]);

    // Send agents to Small Meeting Tables tables chairs
    setAgents(prev => {
      const directors = ['ceo', 'brain', 'supervisor', 'design_creator', 'campaign_creator', 'finance_analyst'];
      return prev.map(a => {
        if (directors.includes(a.id)) {
          return {
            ...a,
            targetX: 600 + (Math.random() * 80 - 40),
            targetY: 180 + (Math.random() * 60 - 30),
            state: 'walking',
            speech: '🏃‍♂️ Alinhando nas mesas!'
          };
        }
        return a;
      });
    });
  };

  const handleEndMeeting = () => {
    playRetroSound('click');
    setMeetingActive(false);
    setSimLogs(prev => [
      ...prev,
      '[MEETING] Reunião encerrada. Decisões aplicadas.'
    ]);

    // Send agents back to desks
    setAgents(prev => {
      return prev.map(a => {
        return {
          ...a,
          targetX: a.homeX,
          targetY: a.homeY,
          state: 'walking',
          speech: '🏃‍♂️ Voltando ao meu desk!'
        };
      });
    });
  };

  // Trigger Crisis Mode (Small Meeting Tables)
  const handleTriggerCrisis = (type) => {
    setCrisisType(type);
    setCrisisMode(true);
    playRetroSound('alert');
    setSimLogs(prev => [
      ...prev,
      `[MEETING TABLES] ALERTA DE CRÍTICO DE ${type.toUpperCase()}! Alinhamento emergencial nas mesas redondas.`
    ]);
    setLiveFeeds(f => [
      { id: `${Date.now()}-${Math.random()}`, text: `🚨 ALERTA: Sprints emergenciais para correção de queda em ${type.toUpperCase()}!`, type: 'danger' },
      ...f.slice(0, 6)
    ]);

    // Campaign creator, Finance analyst, and Safety agent run at double speed to Crisis Meeting Tables
    setAgents(prev => {
      return prev.map(a => {
        if (a.id === 'campaign_creator' || a.id === 'finance_analyst' || a.id === 'safety_agent' || a.id === 'ceo') {
          return {
            ...a,
            targetX: 1000 + (Math.random() * 80 - 40),
            targetY: 1100 + (Math.random() * 60 - 30),
            state: 'walking',
            speech: '🏃‍♂️💨 CORRENDO PARA MESAS!'
          };
        }
        return a;
      });
    });
  };

  const handleResolveCrisis = () => {
    setCrisisMode(false);
    playRetroSound('success');
    setSimLogs(prev => [
      ...prev,
      '[MEETING TABLES] Contenção concluída nas mesas. Parâmetros operacionais normalizados.'
    ]);
    setLiveFeeds(f => [
      { id: `${Date.now()}-${Math.random()}`, text: '✅ Contenção Concluída: Escala de margens reajustada com sucesso.', type: 'success' },
      ...f.slice(0, 6)
    ]);

    // Return to desks
    setAgents(prev => {
      return prev.map(a => {
        return {
          ...a,
          targetX: a.homeX,
          targetY: a.homeY,
          state: 'walking',
          speech: '🏃‍♂️ Posto reestabelecido!'
        };
      });
    });
  };

  const getMeetingText = () => {
    const scripts = [
      { speaker: 'Sofia CEO', bubble: '👑', text: 'ALINHAMENTO INICIADO. Meta V8: Escalar faturamento total em +35%.' },
      { speaker: 'Alex Brain', bubble: '🧠', text: 'Varrendo dados. Margem atual de tecidos é de 31.4% BRL.' },
      { speaker: 'Jessica Ads', bubble: '🎯', text: 'Identificamos CPA 12% menor no TikTok Shop em moletons.' },
      { speaker: 'Bruno Finanças', bubble: '💸', text: 'Excelente. Aumentar em R$450 verba de anúncios gera ROAS de 4.8x.' },
      { speaker: 'Sofia CEO', bubble: '👑', text: 'Aprovado! Rodrigo DevOps, execute a escala imediatamente!' },
      { speaker: 'Rodrigo DevOps', bubble: '⚙️', text: 'Comando recebido. Escalando orçamento com trava de segurança.' }
    ];
    return scripts[meetingStep];
  };

  const meetingScript = getMeetingText();

  // Selected agent details
  const activeAgentData = agents.find(a => a.id === selectedAgentId);
  const classDetails = AgentManager.agentsRegistry.get(activeAgentData?.id || 'ceo');

  // Gamified performance rating based on role
  const getAgentStars = (id) => {
    const ratings = {
      ceo: { rate: 5, impact: 'EBITDA +38%', metric: 'Visão Geral' },
      brain: { rate: 5, impact: 'Decisões 99%', metric: 'Processamento' },
      supervisor: { rate: 4, impact: 'Zero Falhas', metric: 'Supervisão' },
      design_creator: { rate: 5, impact: '5 Estampas Campeãs', metric: 'Modelagem' },
      campaign_creator: { rate: 4, impact: 'ROAS 5.2x Médio', metric: 'Tráfego' },
      video_agent: { rate: 4, impact: '2.4M Views TikTok', metric: 'Conteúdo' },
      demand_forecast: { rate: 4, impact: 'Furo Estoque 0%', metric: 'Runway' },
      finance_analyst: { rate: 5, impact: 'Margem Líquida +22%', metric: 'Audit' },
      sac_agent: { rate: 4, impact: 'Avaliação 4.9⭐', metric: 'NPS Suporte' },
      trend_agent: { rate: 4, impact: '3 Drops Validados', metric: 'Growth' },
      workflow_agent: { rate: 5, impact: '24ms Latência API', metric: 'DevOps' },
      safety_agent: { rate: 5, impact: 'Zero Estouro Verba', metric: 'Auditoria' }
    };
    return ratings[id] || { rate: 4, impact: 'EBITDA +12%', metric: 'Giro' };
  };

  const getAgentComms = (id) => {
    const data = {
      ceo: [
        { type: 'in', sender: 'Alex Brain', msg: 'Varrendo métricas: Margem bruta consolidada Shopee/TikTok em 31.4%.' },
        { type: 'out', receiver: 'Alex Brain', msg: 'Excelente. Prossiga com o direcionamento estratégico.' },
        { type: 'in', sender: 'Mariana Forecast', msg: 'Estoque virtual Shopee sincronizado e runway atualizada para 45 dias.' }
      ],
      brain: [
        { type: 'out', receiver: 'Sofia CEO', msg: 'Metas validadas. ROAS de escala sustentável no TikTok Shop é 4.8x.' },
        { type: 'in', sender: 'Laura Auditora', msg: 'Logs e fluxo de CRON auditados. Zero anomalias comerciais.' },
        { type: 'out', receiver: 'Jessica Ads', msg: 'Liberando travas de orçamento no TikTok Shop.' }
      ],
      supervisor: [
        { type: 'out', receiver: 'Alex Brain', msg: 'Supervisionando governança. Aprovando repasses Shopee.' },
        { type: 'in', sender: 'Clara Safety', msg: 'Trava de segurança comercial validada sem vazamento de orçamento.' },
        { type: 'out', receiver: 'Clara Safety', msg: 'Excelente. Manter verificação dupla ativa.' }
      ],
      design_creator: [
        { type: 'out', receiver: 'Jessica Ads', msg: 'Mockup Oversized Boxy Streetwear concluído! Confere o corte.' },
        { type: 'in', sender: 'Lucas Growth', msg: '#boxyhoodie viralizando no TikTok agora! Vamos desenhar adaptação.' },
        { type: 'out', receiver: 'Lucas Growth', msg: 'Boa! Entrando na fila de modelagem com capuz.' }
      ],
      campaign_creator: [
        { type: 'in', sender: 'Gabriel Design', msg: 'Mockup Oversized Boxy Streetwear concluído!' },
        { type: 'out', receiver: 'Gabriel Design', msg: 'Sensacional! Subindo campanha teste na Shopee Conta 1.' },
        { type: 'out', receiver: 'Bruno Finanças', msg: 'ROAS médio em 5.2x nos moletons. Liberação de R$450 verba de escala.' }
      ],
      video_agent: [
        { type: 'out', receiver: 'Jessica Ads', msg: 'Novo vídeo provador exportado com legendas dinâmicas.' },
        { type: 'in', sender: 'Lucas Growth', msg: 'Aproveitar áudio viral que está crescendo em SP.' },
        { type: 'out', receiver: 'Lucas Growth', msg: 'Perfeito, editando segunda variação com áudio trending.' }
      ],
      demand_forecast: [
        { type: 'out', receiver: 'Sofia CEO', msg: 'Giro de coleções auditado. Cobertura de estoque está saudável.' },
        { type: 'in', sender: 'Bruno Finanças', msg: 'Custos de frete Shopee Conta 2 reduzidos em 4%.' },
        { type: 'out', receiver: 'Bruno Finanças', msg: 'Impacto computado no ROI geral.' }
      ],
      finance_analyst: [
        { type: 'in', sender: 'Jessica Ads', msg: 'Margens brutas aprovadas para aumento de orçamento?' },
        { type: 'out', receiver: 'Jessica Ads', msg: 'EBITDA aprovado! Limites sustentam escala imediata.' },
        { type: 'in', sender: 'Amanda SAC', msg: 'Reembolso Shopee Conta 2 resolvido.' }
      ],
      sac_agent: [
        { type: 'out', receiver: 'Jessica Ads', msg: 'Feedbacks elogiando costura! Prova social pronta para anúncios.' },
        { type: 'in', sender: 'Bruno Finanças', msg: 'Chargebacks consolidados no ledger mensal.' },
        { type: 'out', receiver: 'Sofia CEO', msg: 'NPS médio subiu para 4.9⭐ neste drop.' }
      ],
      trend_agent: [
        { type: 'out', receiver: 'Gabriel Design', msg: '#boxyhoodie viralizando no TikTok. Novo drop recomendado.' },
        { type: 'in', sender: 'Tiago Editor', msg: 'Qual o principal nicho do vídeo viral?' },
        { type: 'out', receiver: 'Tiago Editor', msg: 'Foco streetwear minimalista oversized.' }
      ],
      workflow_agent: [
        { type: 'out', receiver: 'Clara Safety', msg: 'Verificando logs de CRON de segurança no servidor.' },
        { type: 'in', sender: 'Alex Brain', msg: 'Alinhando tempo de resposta de governança de aprovação.' },
        { type: 'out', receiver: 'Alex Brain', msg: 'Comando executado. Latência da fila estabilizada em 24ms.' }
      ],
      safety_agent: [
        { type: 'in', sender: 'Laura Auditora', msg: 'Existem lances manuais acima do teto estipulado?' },
        { type: 'out', receiver: 'Laura Auditora', msg: 'Negado. Todas as alterações passam pela aprovação do dono.' },
        { type: 'out', receiver: 'Jessica Ads', msg: 'Trava de R$1200 por dia ativa na Shopee Conta 3.' }
      ]
    };
    return data[id] || [
      { type: 'in', sender: 'CEO Agent', msg: 'Alinhando direcionamento de governança.' },
      { type: 'out', receiver: 'Supervisor', msg: 'Status ok.' }
    ];
  };

  const performanceMetrics = activeAgentData ? getAgentStars(activeAgentData.id) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Visual styles for single open floor PARTNERAI OFFICE WORLD */}
      <style>{`
        .retro-sim-viewport {
          position: relative;
          background: #211510;
          border: 4px double #5d4037;
          border-radius: 8px;
          overflow: hidden;
          width: 100%;
          height: 620px;
          box-shadow: inset 0 0 120px rgba(0,0,0,0.9);
          cursor: grab;
          image-rendering: pixelated;
        }

        .retro-sim-viewport:active {
          cursor: grabbing;
        }

        /* Scanning CRT Line effects */
        .crt-scanlines {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(rgba(18, 16, 35, 0) 50%, rgba(0, 0, 0, 0.25) 50%);
          background-size: 100% 4px;
          z-index: 10;
          opacity: 0.35;
        }

        /* Beautiful 2D floor plane containing our cozy Gather-style office */
        .retro-board-plane {
          position: absolute;
          width: 1300px;
          height: 1300px;
          background-color: #2b303c; /* Elegant dark slate blue matching the reference */
          background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 2px, transparent 2px, transparent 10px);
          border: 12px solid #1e2530; /* Cozy dark frame */
          box-shadow: 0 30px 60px rgba(0,0,0,0.8);
          transform-origin: 0 0;
          transition: transform 0.1s cubic-bezier(0.1, 0.8, 0.3, 1);
        }

        /* Hybrid Floors for Work Areas - Gather Town styled felt carpets and wood panels */
        .floor-cyber-carpet {
          position: absolute;
          border-radius: 4px;
          box-shadow: inset 0 0 15px rgba(0, 0, 0, 0.5), 0 4px 10px rgba(0,0,0,0.3);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 4px solid #3e2723;
        }

        .floor-cyber-carpet:hover {
          filter: brightness(1.1);
          box-shadow: inset 0 0 25px rgba(0, 0, 0, 0.6), 0 8px 16px rgba(0,0,0,0.4);
        }

        .floor-wood {
          background-color: #c29153; /* Warm golden oak wood */
          background-image: 
            linear-gradient(90deg, transparent 95%, #3e2723 95%),
            linear-gradient(0deg, transparent 96%, #3e2723 96%);
          background-size: 28px 80px;
        }

        .floor-carpet-cozy {
          background-color: #581c87; /* Soft violet/plum felt carpet */
          background-image: 
            repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(0,0,0,0.15) 4px, rgba(0,0,0,0.15) 8px),
            repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(0,0,0,0.15) 4px, rgba(0,0,0,0.15) 8px);
        }

        .floor-tiles {
          background-color: #3b4252; /* Slate/nordic corporate felt tiles */
          background-image: 
            linear-gradient(90deg, rgba(255,255,255,0.05) 2px, transparent 2px),
            linear-gradient(0deg, rgba(255,255,255,0.05) 2px, transparent 2px);
          background-size: 32px 32px;
        }

        .floor-steel {
          background-color: #2e3440; /* High-tech automation metal grid */
          background-image: 
            radial-gradient(rgba(0, 242, 254, 0.1) 15%, transparent 15%),
            linear-gradient(90deg, #1f232a 1px, transparent 1px),
            linear-gradient(0deg, #1f232a 1px, transparent 1px);
          background-size: 8px 8px, 32px 32px, 32px 32px;
        }

        .floor-glass {
          background: rgba(6, 182, 212, 0.12);
          box-shadow: inset 0 0 30px rgba(6, 182, 212, 0.4), 0 0 15px rgba(6, 182, 212, 0.1);
        }

        .floor-glass::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(90deg, transparent 48%, rgba(6, 182, 212, 0.25) 48%, rgba(6, 182, 212, 0.25) 52%, transparent 52%),
            linear-gradient(0deg, transparent 48%, rgba(6, 182, 212, 0.25) 48%, rgba(6, 182, 212, 0.25) 52%, transparent 52%);
          background-size: 44px 44px;
          pointer-events: none;
        }

        @keyframes starTwinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        .floor-cyber-carpet:hover {
          filter: brightness(1.15);
        }

        .carpet-nametag-flat {
          position: absolute;
          top: 6px;
          left: 10px;
          font-family: 'monospace';
          font-size: 0.62rem;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
          z-index: 10;
        }

        /* Glowing screen task glows */
        .task-monitor-glow {
          animation: monitorScreenPulse 2.5s infinite alternate;
        }

        @keyframes monitorScreenPulse {
          0% { box-shadow: 0 0 6px rgba(0, 242, 254, 0.3); }
          100% { box-shadow: 0 0 12px rgba(0, 242, 254, 0.65); }
        }

        @keyframes monitorBar {
          0% { width: 10%; }
          100% { width: 90%; }
        }

        @keyframes neonDash {
          to {
            stroke-dashoffset: -40;
          }
        }

        /* Upright counter-rotated sprite containers */
        .upright-standing-wrapper {
          position: absolute;
          transform-style: preserve-3d;
          pointer-events: auto;
          transition: left 0.4s linear, top 0.4s linear; /* Gliding movements */
        }

        .upright-element {
          transform-origin: bottom center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Empty isometric chair */
        .retro-iso-chair {
          width: 18px;
          height: 24px;
          border: 2px solid #334155;
          border-radius: 2px;
          background: #1e293b;
          box-shadow: 0 3px 0 rgba(0,0,0,0.4);
        }

        /* 8-bit conversation bubbles */
        .pixel-speech-bubble {
          background: #fff;
          border: 2px solid #5d4037;
          border-radius: 0px;
          padding: 4px 8px;
          font-family: 'monospace';
          font-size: 0.58rem;
          color: #5d4037;
          white-space: nowrap;
          box-shadow: 3px 3px 0 rgba(0,0,0,0.3);
          position: relative;
          z-index: 80;
          margin-bottom: 6px;
          line-height: 1.2;
          animation: pixelFloat 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28);
        }

        .live-status-bubble {
          background: rgba(15, 23, 42, 0.95);
          border: 1.5px solid #00f2fe;
          border-radius: 4px;
          padding: 2px 6px;
          font-family: 'monospace';
          font-size: 0.55rem;
          color: #fff;
          white-space: nowrap;
          box-shadow: 0 0 10px rgba(0, 242, 254, 0.5);
          position: relative;
          z-index: 100;
          pointer-events: none;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 5px;
          animation: bubbleGlowPulse 2s infinite alternate;
        }

        @keyframes bubbleGlowPulse {
          0% { border-color: #00f2fe; box-shadow: 0 0 6px rgba(0, 242, 254, 0.4); }
          100% { border-color: #ff007f; box-shadow: 0 0 12px rgba(255, 0, 127, 0.7); }
        }

        @keyframes pixelFloat {
          0% { transform: scale(0.6) translateY(12px); }
          100% { transform: scale(1) translateY(0); }
        }

        .pixel-speech-bubble::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          border-width: 4px 4px 0;
          border-style: solid;
          border-color: #fff transparent;
          display: block;
          width: 0;
        }

        .pixel-speech-bubble::before {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          border-width: 5px 5px 0;
          border-style: solid;
          border-color: #5d4037 transparent;
          display: block;
          width: 0;
          z-index: -1;
        }

        /* Flying document animation envelopes */
        .flying-envelope-doc {
          position: absolute;
          width: 14px;
          height: 10px;
          background: #fff;
          border: 2px solid #334155;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
          z-index: 150;
          pointer-events: none;
          transition: left 0.4s linear, top 0.4s linear;
        }

        .flying-envelope-doc::after {
          content: '📄';
          font-size: 0.45rem;
          position: absolute;
          left: 1px;
          top: -2px;
        }

        /* Crisis styling red pulsing grid tint */
        .crisis-grid-active {
          animation: crisisFlashGrid 1.2s infinite steps(2);
        }

        @keyframes crisisFlashGrid {
          0% { background-color: rgba(93, 64, 55, 0.25); }
          100% { background-color: rgba(180, 83, 9, 0.15); }
        }

        /* Coffee cup vapor particles */
        .coffee-steam-particle {
          position: absolute;
          width: 3px;
          height: 8px;
          background: rgba(255,255,255,0.45);
          animation: steamRise 1.6s infinite linear;
        }

        @keyframes steamRise {
          0% { transform: translateY(0) scaleX(1); opacity: 0.8; }
          50% { transform: translateY(-7px) scaleX(1.4); opacity: 0.35; }
          100% { transform: translateY(-15px) scaleX(0.4); opacity: 0; }
        }

        /* Upright Potted office plant */
        .office-potted-monstera {
          width: 20px;
          height: 28px;
          background: linear-gradient(#15803d, #166534);
          border-radius: 50% 50% 0 0;
          box-shadow: 0 4px 6px rgba(0,0,0,0.3);
          position: relative;
        }

        .office-pot {
          width: 14px;
          height: 10px;
          background: #a16207;
          border-radius: 0 0 2px 2px;
          margin-top: auto;
          border: 2px solid #5d4037;
        }

        /* 8-bit Double border layouts */
        .retro-double-border {
          border: 4px double #5d4037;
          border-radius: 4px;
        }

        .retro-double-border-neon {
          border: 4px double #8b5a2b;
          border-radius: 4px;
        }

        .active-tab-nav {
          border-bottom: 2px solid #8b5a2b !important;
          color: #dfc19b !important;
        }

        @keyframes pulseGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes rotateRadar {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* Header controls bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            AI Office <span style={{ color: '#dfc19b' }}>• PARTNERAI OFFICE WORLD</span>
            <span className="command-badge" style={{ background: 'rgba(139, 90, 43, 0.1)', color: '#dfc19b', borderColor: '#5d4037' }}>
              COZY RETRO 8-BIT ACTIVE
            </span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Simulador de escritório aberto isométrico estilo pixel-art. Agentes andam fisicamente entre mesas, conversam via balões de diálogo e tomam café em tempo real.
          </p>
        </div>

        {/* Global Sound Toggler */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playRetroSound('click');
            }}
            className="btn btn-outline"
            style={{ 
              fontSize: '0.75rem', 
              borderColor: soundEnabled ? '#8b5a2b' : 'var(--border-light)',
              color: soundEnabled ? '#dfc19b' : 'var(--text-muted)'
            }}
          >
            🔊 {soundEnabled ? 'Áudio Retro Ativo' : 'Áudio Mudo'}
          </button>
        </div>
      </div>

      {/* Viewport & Controls Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.65fr', gap: '20px' }}>
        
        {/* Isometric office map container */}
        <div className="retro-double-border-neon" style={{ background: '#1c120c', overflow: 'hidden', position: 'relative' }}>
          
          {/* Top Status panel ticker */}
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            height: '38px', 
            background: '#2b1a11', 
            borderBottom: '3px solid #5d4037',
            zIndex: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            fontSize: '0.75rem',
            fontFamily: 'monospace'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: '#dfc19b', fontWeight: 'bold' }}>
                🕹️ OFFICE WORLD MAP
              </span>
              <span style={{ color: '#5d4037' }}>|</span>
              <span style={{ color: crisisMode ? 'var(--risk-red)' : 'var(--profit-green)', fontWeight: 'bold' }}>
                ● DEPLOYMENT STATUS: {crisisMode ? `CRÍTICO (${crisisType.toUpperCase()})` : 'ESTÁVEL'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              {meetingActive ? (
                <button 
                  onClick={handleEndMeeting}
                  className="btn" 
                  style={{ padding: '2px 8px', fontSize: '0.65rem', background: '#991b1b', border: '2px solid #5d4037', color: '#fff', fontWeight: 'bold', borderRadius: '0px' }}
                >
                  🚪 Encerrar Reunião
                </button>
              ) : (
                <button 
                  onClick={handleTriggerMeeting}
                  className="btn btn-outline" 
                  style={{ padding: '2px 8px', fontSize: '0.65rem', borderColor: '#8b5a2b', color: '#dfc19b', borderRadius: '0px' }}
                >
                  👥 Iniciar Papo de Equipe
                </button>
              )}

              {crisisMode ? (
                <button 
                  onClick={handleResolveCrisis}
                  className="btn" 
                  style={{ padding: '2px 8px', fontSize: '0.65rem', background: '#166534', border: '2px solid #5d4037', color: '#fff', fontWeight: 'bold', borderRadius: '0px' }}
                >
                  🛡️ Solucionar Crise
                </button>
              ) : (
                <button 
                  onClick={() => handleTriggerCrisis('roas')}
                  className="btn" 
                  style={{ padding: '2px 8px', fontSize: '0.65rem', background: '#991b1b', border: '2px solid #5d4037', color: '#fff', fontWeight: 'bold', borderRadius: '0px' }}
                >
                  🚨 Simular Queda ROAS
                </button>
              )}
            </div>
          </div>

          {/* Isometric viewport frame supporting mouse panning & zooming */}
          <div 
            className="retro-sim-viewport"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div className="crt-scanlines" />

            {/* Rotated Floor Plane grid */}
            <div 
              className={`retro-board-plane ${crisisMode ? 'crisis-grid-active' : ''}`}
              style={{
                transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.zoom})`,
              }}
            >
              
              {/* RENDER NEON PATH CONNECTIONS */}
              <svg style={{ position: 'absolute', inset: 0, width: '1300px', height: '1300px', pointerEvents: 'none', zIndex: 1 }}>
                {/* Horizontal main cables */}
                <path d="M 210 190 L 610 190 L 1010 190" stroke="#00f2fe" strokeWidth="3" fill="none" strokeDasharray="10, 10" style={{ animation: 'neonDash 4s linear infinite', filter: 'drop-shadow(0 0 5px #00f2fe)' }} />
                <path d="M 210 510 L 610 510 L 1010 510" stroke="#ff007f" strokeWidth="3" fill="none" strokeDasharray="10, 10" style={{ animation: 'neonDash 4s linear infinite reverse', filter: 'drop-shadow(0 0 5px #ff007f)' }} />
                <path d="M 210 830 L 610 830 L 1010 830" stroke="#00f2fe" strokeWidth="3" fill="none" strokeDasharray="10, 10" style={{ animation: 'neonDash 4s linear infinite', filter: 'drop-shadow(0 0 5px #00f2fe)' }} />
                <path d="M 210 1110 L 610 1110 L 1010 1110" stroke="#ff007f" strokeWidth="3" fill="none" strokeDasharray="10, 10" style={{ animation: 'neonDash 4s linear infinite reverse', filter: 'drop-shadow(0 0 5px #ff007f)' }} />
                
                {/* Vertical connecting lines */}
                <path d="M 210 190 L 210 1110" stroke="#ff007f" strokeWidth="2.5" fill="none" strokeDasharray="8, 8" style={{ animation: 'neonDash 5s linear infinite', filter: 'drop-shadow(0 0 4px #ff007f)' }} />
                <path d="M 610 190 L 610 1110" stroke="#00f2fe" strokeWidth="2.5" fill="none" strokeDasharray="8, 8" style={{ animation: 'neonDash 5s linear infinite reverse', filter: 'drop-shadow(0 0 4px #00f2fe)' }} />
                <path d="M 1010 190 L 1010 1110" stroke="#ff007f" strokeWidth="2.5" fill="none" strokeDasharray="8, 8" style={{ animation: 'neonDash 5s linear infinite', filter: 'drop-shadow(0 0 4px #ff007f)' }} />
              </svg>

              {/* RENDER PREMIUM HYBRID FLOORS & DECORATIVE SUB-CABLES */}
              {[
                { id: 'ceo', name: 'CEO Area', floorClass: 'floor-wood', x: 100, y: 80, w: 220, h: 220 },
                { id: 'board', name: 'Small meeting tables', floorClass: 'floor-tiles', x: 500, y: 80, w: 220, h: 220 },
                { id: 'automation', name: 'Automation Team Area', floorClass: 'floor-steel', x: 900, y: 80, w: 220, h: 220 },
                { id: 'design', name: 'Design Team Area', floorClass: 'floor-wood', x: 100, y: 400, w: 220, h: 220 },
                { id: 'marketing', name: 'Marketing Team Area', floorClass: 'floor-carpet-cozy', x: 500, y: 400, w: 220, h: 220 },
                { id: 'content', name: 'Design Team Area', floorClass: 'floor-carpet-cozy', x: 900, y: 400, w: 220, h: 220 },
                { id: 'production', name: 'Production Team Area', floorClass: 'floor-tiles', x: 100, y: 720, w: 220, h: 220 },
                { id: 'finance', name: 'Finance Team Area', floorClass: 'floor-tiles', x: 500, y: 720, w: 220, h: 220 },
                { id: 'cs', name: 'Customer Service Area', floorClass: 'floor-carpet-cozy', x: 900, y: 720, w: 220, h: 220 },
                { id: 'growth', name: 'Growth Team Area', floorClass: 'floor-carpet-cozy', x: 100, y: 1000, w: 220, h: 220 },
                { id: 'coffee', name: 'Coffee Area', floorClass: 'floor-wood', x: 500, y: 1000, w: 220, h: 220 },
                { id: 'war', name: 'Small meeting tables', floorClass: 'floor-tiles', x: 900, y: 1000, w: 220, h: 220 }
              ].map(carpet => {
                return (
                  <div
                    key={carpet.id}
                    className={`floor-cyber-carpet ${carpet.floorClass}`}
                    style={{
                      left: carpet.x,
                      top: carpet.y,
                      width: carpet.w,
                      height: carpet.h,
                      border: '4px solid #5d4037',
                      position: 'absolute'
                    }}
                    onClick={() => handleFocusRoom(carpet.name, { x: carpet.x + carpet.w / 2, y: carpet.y + carpet.h / 2 })}
                  >
                    {/* SVG Sub-cables under Glass Floor */}
                    {carpet.floorClass === 'floor-glass' && (
                      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                        <path d="M 20 20 L 200 200" stroke="#00f2fe" strokeWidth="2" fill="none" opacity="0.6" strokeDasharray="5,5" style={{ animation: 'neonDash 2s linear infinite' }} />
                        <path d="M 200 20 L 20 200" stroke="#ff007f" strokeWidth="2" fill="none" opacity="0.6" strokeDasharray="5,5" style={{ animation: 'neonDash 2s linear infinite reverse' }} />
                      </svg>
                    )}

                    {/* Flat layout caption */}
                    <div className="carpet-nametag-flat">
                      ● {carpet.name}
                    </div>
                  </div>
                );
              })}

              {/* SEAMLESS DECORATED TOP WALL (Gather.town/Stardew Style) */}
              <div style={{
                position: 'absolute',
                left: '100px',
                top: '0px',
                width: '1120px',
                height: '80px',
                background: '#3e2723', // Dark mahogany wood color
                border: '4px solid #1f0a07',
                borderBottom: '8px solid #5d4037', // Thicker wooden wall trim
                boxShadow: 'inset 0 10px 20px rgba(0,0,0,0.6), 0 10px 15px rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 40px',
                zIndex: 85,
                imageRendering: 'pixelated'
              }}>
                {/* Left Starry Window */}
                <div style={{
                  width: '100px',
                  height: '46px',
                  background: 'linear-gradient(to bottom, #1e1b4b, #311042)',
                  border: '3px solid #1f0a07',
                  borderRadius: '4px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8)'
                }}>
                  {/* Blinking stars */}
                  <div style={{ position: 'absolute', top: '6px', left: '12px', width: '2px', height: '2px', background: '#fff', animation: 'starTwinkle 2s infinite', opacity: 0.8 }} />
                  <div style={{ position: 'absolute', top: '20px', left: '40px', width: '2px', height: '2px', background: '#fff', animation: 'starTwinkle 3s infinite', animationDelay: '0.5s', opacity: 0.9 }} />
                  <div style={{ position: 'absolute', top: '10px', right: '15px', width: '2.5px', height: '2.5px', background: '#fef08a', animation: 'starTwinkle 2.5s infinite', animationDelay: '1.2s' }} />
                  {/* City Skyline */}
                  <svg viewBox="0 0 100 40" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '20px', opacity: 0.85 }}>
                    <rect x="5" y="10" width="12" height="30" fill="#090514" />
                    <rect x="25" y="5" width="16" height="35" fill="#0f0926" />
                    <rect x="50" y="15" width="14" height="25" fill="#090514" />
                    <rect x="75" y="8" width="18" height="32" fill="#0f0926" />
                  </svg>
                </div>

                {/* Left-Center Wall Bookshelf */}
                <div style={{
                  width: '80px',
                  height: '42px',
                  background: '#5d4037',
                  border: '2.5px solid #1f0a07',
                  borderRadius: '3px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '2px'
                }}>
                  {[1, 2].map(row => (
                    <div key={row} style={{ height: '14px', borderBottom: '2px solid #1f0a07', display: 'flex', gap: '2px', background: '#a16207', overflow: 'hidden' }}>
                      <div style={{ width: '4px', height: '100%', background: '#b91c1c' }} />
                      <div style={{ width: '3px', height: '100%', background: '#3b82f6' }} />
                      <div style={{ width: '4px', height: '100%', background: '#10b981' }} />
                      <div style={{ width: '3px', height: '100%', background: '#f59e0b' }} />
                      <div style={{ width: '5px', height: '100%', background: '#8b5a2b' }} />
                    </div>
                  ))}
                </div>

                {/* Large Center Neon PartnerAI Letreiro */}
                <div style={{
                  height: '52px',
                  background: 'linear-gradient(135deg, #1f120e, #0c0806)',
                  border: '3px double #00f2fe',
                  borderRadius: '6px',
                  boxShadow: '0 0 20px rgba(0, 242, 254, 0.4), inset 0 0 10px rgba(0, 242, 254, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: '0 24px',
                  animation: 'pulseGlow 2.5s infinite alternate'
                }}>
                  <span style={{
                    fontFamily: 'monospace',
                    fontSize: '0.85rem',
                    fontWeight: '900',
                    color: '#fff',
                    textShadow: '0 0 5px #00f2fe, 0 0 10px #00f2fe, 0 0 15px #ff007f',
                    letterSpacing: '3px',
                    textAlign: 'center',
                    lineHeight: '1.2'
                  }}>
                    ⚡ PARTNERAI SOCIAL OFFICE ⚡
                  </span>
                  <span style={{
                    fontSize: '5.5px',
                    color: '#ff007f',
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                    letterSpacing: '1.5px',
                    marginTop: '2px',
                    textShadow: '0 0 4px #ff007f'
                  }}>
                    ACTIVE IA WORKSPACE ORCHESTRATOR
                  </span>
                </div>

                {/* Right-Center Wall Bookshelf */}
                <div style={{
                  width: '80px',
                  height: '42px',
                  background: '#5d4037',
                  border: '2.5px solid #1f0a07',
                  borderRadius: '3px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '2px'
                }}>
                  {[1, 2].map(row => (
                    <div key={row} style={{ height: '14px', borderBottom: '2px solid #1f0a07', display: 'flex', gap: '2px', background: '#a16207', overflow: 'hidden' }}>
                      <div style={{ width: '3px', height: '100%', background: '#10b981' }} />
                      <div style={{ width: '4px', height: '100%', background: '#b91c1c' }} />
                      <div style={{ width: '3px', height: '100%', background: '#3b82f6' }} />
                      <div style={{ width: '4px', height: '100%', background: '#f59e0b' }} />
                      <div style={{ width: '5px', height: '100%', background: '#8b5a2b' }} />
                    </div>
                  ))}
                </div>

                {/* Right Starry Window */}
                <div style={{
                  width: '100px',
                  height: '46px',
                  background: 'linear-gradient(to bottom, #1e1b4b, #311042)',
                  border: '3px solid #1f0a07',
                  borderRadius: '4px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8)'
                }}>
                  {/* Blinking stars */}
                  <div style={{ position: 'absolute', top: '10px', left: '20px', width: '2px', height: '2px', background: '#fff', animation: 'starTwinkle 2s infinite', opacity: 0.9 }} />
                  <div style={{ position: 'absolute', top: '25px', left: '55px', width: '2px', height: '2px', background: '#fff', animation: 'starTwinkle 3s infinite', animationDelay: '0.8s', opacity: 0.8 }} />
                  <div style={{ position: 'absolute', top: '8px', right: '30px', width: '2.5px', height: '2.5px', background: '#fef08a', animation: 'starTwinkle 2.5s infinite', animationDelay: '0.4s' }} />
                  {/* City Skyline */}
                  <svg viewBox="0 0 100 40" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '20px', opacity: 0.85 }}>
                    <rect x="10" y="5" width="18" height="35" fill="#0f0926" />
                    <rect x="35" y="15" width="12" height="25" fill="#090514" />
                    <rect x="55" y="8" width="15" height="32" fill="#0f0926" />
                    <rect x="75" y="12" width="14" height="28" fill="#090514" />
                  </svg>
                </div>
              </div>

              {/* RENDER TRANSLUCENT GLASS PARTITIONS */}
              {[
                { id: 'gp_ceo1', x: 320, y: 130, orient: 'vertical' },
                { id: 'gp_ceo2', x: 320, y: 230, orient: 'vertical' },
                { id: 'gp_ceo3', x: 160, y: 300, orient: 'horizontal' },
                { id: 'gp_ceo4', x: 260, y: 300, orient: 'horizontal' },
                { id: 'gp_auto1', x: 900, y: 130, orient: 'vertical' },
                { id: 'gp_auto2', x: 900, y: 230, orient: 'vertical' },
                { id: 'gp_auto3', x: 950, y: 300, orient: 'horizontal' },
                { id: 'gp_auto4', x: 1050, y: 300, orient: 'horizontal' }
              ].map(part => {
                const isHoriz = part.orient === 'horizontal';
                return (
                  <div key={part.id} className="upright-standing-wrapper" style={{ left: part.x, top: part.y, zIndex: Math.floor(part.y) + 15 }}>
                    <div className="upright-element">
                      <div style={{
                        width: isHoriz ? '80px' : '15px',
                        height: '70px',
                        background: 'rgba(6, 182, 212, 0.16)',
                        border: '2px solid rgba(6, 182, 212, 0.5)',
                        boxShadow: '0 0 10px rgba(6, 182, 212, 0.3), inset 0 0 6px rgba(6, 182, 212, 0.2)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0.3) 55%, transparent 60%)',
                          pointerEvents: 'none'
                        }} />
                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: '#475569' }} />
                        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '3px', background: '#475569' }} />
                        <div style={{ width: '3px', height: '12px', background: '#94a3b8', borderRadius: '1px' }} />
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* RENDER DYNAMIC OFFICE FURNITURE & DECORATIONS */}
              {officeDecorations.map((decor, idx) => (
                <div key={idx} className="upright-standing-wrapper" style={{ left: decor.x, top: decor.y, zIndex: Math.floor(decor.y) + 20 }}>
                  <div className="upright-element">
                    {decor.type === 'bookshelf' ? (
                      /* Upright Wooden Bookshelf */
                      <div style={{
                        width: '22px',
                        height: '42px',
                        background: '#5d4037',
                        border: '2.5px solid #3e1b15',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.4)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: '2px',
                        borderRadius: '1px'
                      }}>
                        {[1, 2, 3].map(row => (
                          <div key={row} style={{ height: '10px', borderBottom: '2px solid #3e1b15', display: 'flex', gap: '1px', paddingBottom: '1px', background: '#c89d70' }}>
                            <div style={{ width: '3px', height: '100%', background: '#b91c1c' }} />
                            <div style={{ width: '2px', height: '100%', background: '#1e3a8a' }} />
                            <div style={{ width: '3px', height: '100%', background: '#15803d' }} />
                            <div style={{ width: '2px', height: '100%', background: '#d97706' }} />
                          </div>
                        ))}
                      </div>
                    ) : decor.type === 'sofa' ? (
                      /* Modern Slate Felt Couch */
                      <div style={{
                        width: '42px',
                        height: '22px',
                        background: '#334155',
                        border: '2.5px solid #1e293b',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                        borderRadius: '4px',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <div style={{ position: 'absolute', bottom: '2px', left: '2px', right: '2px', height: '10px', background: '#475569', borderRadius: '2px' }} />
                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: '#1e293b' }} />
                        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '4px', background: '#1e293b' }} />
                      </div>
                    ) : decor.type === 'server-rack' ? (
                      /* Futuristic Server Rack Mainframe */
                      <div style={{
                        width: '20px',
                        height: '46px',
                        background: '#1e293b',
                        border: '2.5px solid #475569',
                        boxShadow: '0 5px 10px rgba(0,242,254,0.15)',
                        borderRadius: '2px',
                        padding: '3px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}>
                        {[1, 2, 3, 4].map(slot => (
                          <div key={slot} style={{ width: '100%', height: '5px', background: '#090d16', borderRadius: '1px', display: 'flex', gap: '2px', padding: '1px' }}>
                            <div style={{ width: '3px', height: '100%', background: Math.random() > 0.4 ? '#22c55e' : '#ef4444', animation: Math.random() > 0.5 ? 'pulse 0.6s infinite' : 'none' }} />
                            <div style={{ width: '3px', height: '100%', background: '#3b82f6' }} />
                            <div style={{ width: '3px', height: '100%', background: '#eab308', animation: Math.random() > 0.3 ? 'pulse 0.4s infinite' : 'none' }} />
                          </div>
                        ))}
                      </div>
                    ) : decor.type === 'wood-divider' ? (
                      /* Upright rustic wooden room divider with slots/shelves and a plant on top */
                      <div style={{
                        width: '42px',
                        height: '28px',
                        background: '#8b5a2b',
                        border: '2.5px solid #5d4037',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                        borderRadius: '2px',
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: '2px'
                      }}>
                        <div style={{ display: 'flex', gap: '2px', height: '12px' }}>
                          <div style={{ flexGrow: 1, background: '#a16207', borderRight: '1.5px solid #5d4037' }} />
                          <div style={{ flexGrow: 1, background: '#a16207', borderRight: '1.5px solid #5d4037' }} />
                          <div style={{ flexGrow: 1, background: '#a16207' }} />
                        </div>
                        <div style={{
                          position: 'absolute',
                          top: '-8px',
                          left: '16px',
                          width: '8px',
                          height: '8px',
                          background: '#16a34a',
                          border: '1.5px solid #15803d',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <div style={{ width: '3px', height: '3px', background: '#78350f', borderRadius: '50%' }} />
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}

              {/* RENDER ISOMETRIC WOODEN DESKS & DYNAMIC RETRO CRT/CURVED MONITORS */}
              {deskAssets.map(desk => {
                const monitorColor = desk.glow;
                const isOccupied = agents.some(a => a.homeX === desk.x && a.homeY === desk.y && a.state === 'sitting');

                return (
                  <React.Fragment key={desk.id}>
                    
                    {/* Solid oak wood Desk slab flat on ground */}
                    <div style={{
                      position: 'absolute',
                      left: desk.x - 32,
                      top: desk.y - 20,
                      width: desk.type === 'executive' ? '74px' : '62px',
                      height: desk.type === 'executive' ? '46px' : '36px',
                      background: desk.type === 'executive' ? '#966f33' : '#c29153',
                      border: desk.type === 'executive' ? '4px solid #271a0c' : '3px solid #3e2723',
                      boxShadow: '0 4px 0 #3e2723, 0 8px 12px rgba(0,0,0,0.4)',
                      borderRadius: desk.type === 'executive' ? '6px' : '3px',
                      zIndex: Math.floor(desk.y) + 5
                    }}>
                      {/* White cookie plate with chocolate chip cookies 🍪 */}
                      <div style={{
                        position: 'absolute',
                        left: '6px',
                        bottom: '5px',
                        width: '12px',
                        height: '12px',
                        background: '#f8fafc',
                        border: '1.2px solid #cbd5e1',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                      }}>
                        <div style={{
                          fontSize: '7px',
                          lineHeight: 1,
                          transform: 'translateY(-0.5px)'
                        }}>🍪</div>
                      </div>

                      {/* Keyboard */}
                      <div style={{
                        position: 'absolute',
                        left: '21px',
                        bottom: '5px',
                        width: '24px',
                        height: '6px',
                        background: '#090d16',
                        border: '1px solid #4b5563',
                        display: 'flex',
                        gap: '2px',
                        padding: '1px'
                      }}>
                        <div style={{ width: '4px', height: '100%', background: '#9ca3af' }} />
                        <div style={{ width: '8px', height: '100%', background: '#9ca3af' }} />
                        <div style={{ width: '4px', height: '100%', background: '#9ca3af' }} />
                      </div>

                      {/* Mouse */}
                      <div style={{
                        position: 'absolute',
                        right: '8px',
                        bottom: '5px',
                        width: '4px',
                        height: '6px',
                        background: desk.type === 'executive' ? '#b91c1c' : '#111827',
                        borderRadius: '1px'
                      }} />

                      {/* Red/Gold Coffee Mug */}
                      <div style={{
                        position: 'absolute',
                        right: '4px',
                        top: '4px',
                        width: '6px',
                        height: '6px',
                        background: desk.type === 'executive' ? '#d97706' : '#dc2626',
                        borderRight: '2.5px solid #fff',
                        borderRadius: '50%',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.2)'
                      }} />

                      {/* Scattered papers */}
                      <div style={{
                        position: 'absolute',
                        left: '4px',
                        top: '4px',
                        width: '12px',
                        height: '14px',
                        background: '#fcfcfc',
                        border: '1px solid #9ca3af',
                        transform: 'rotate(-10deg)',
                        boxShadow: '1px 1px 2px rgba(0,0,0,0.2)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        padding: '2px'
                      }}>
                        <div style={{ width: '100%', height: '1px', background: '#e5e7eb' }} />
                        <div style={{ width: '80%', height: '1px', background: '#e5e7eb' }} />
                      </div>

                      {/* Tiny desk plant in clay pot */}
                      {(desk.type === 'executive' || desk.type === 'drafting') && (
                        <div style={{
                          position: 'absolute',
                          left: '42px',
                          top: '3px',
                          width: '8px',
                          height: '8px',
                          background: '#16a34a',
                          border: '1.5px solid #a16207',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.15)'
                        }}>
                          <div style={{ width: '3px', height: '3px', background: '#78350f', borderRadius: '50%' }} />
                        </div>
                      )}
                    </div>

                    {/* Upright Desk visual computer setup */}
                    <div className="upright-standing-wrapper" style={{ left: desk.x - 12, top: desk.y - 8, zIndex: Math.floor(desk.y) + 12 }}>
                      <div className="upright-element">
                        
                        {desk.type === 'executive' ? (
                          /* Premium Titan Curved Widescreen Monitor */
                          <div className="task-monitor-glow" style={{
                            width: '44px',
                            height: '20px',
                            background: '#1e293b',
                            border: '1.5px solid #94a3b8',
                            borderRadius: '3px',
                            padding: '1px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            boxShadow: '0 4px 10px rgba(0,242,254,0.3)'
                          }}>
                            <div style={{
                              position: 'absolute',
                              inset: 0,
                              background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%)',
                              pointerEvents: 'none'
                            }} />
                            
                            <div style={{
                              width: '40px',
                              height: '15px',
                              background: '#020617',
                              borderRadius: '1.5px',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                              position: 'relative',
                              padding: '1px'
                            }}>
                              <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(rgba(0,242,254,0) 50%, rgba(0,242,254,0.15) 50%)',
                                backgroundSize: '100% 2px',
                                pointerEvents: 'none'
                              }} />
                              
                              <span style={{
                                fontSize: '4.5px',
                                color: '#00f2fe',
                                fontFamily: 'monospace',
                                fontWeight: 'bold',
                                textShadow: '0 0 2px #00f2fe',
                                whiteSpace: 'nowrap',
                                textTransform: 'uppercase',
                                transform: 'scale(0.85)'
                              }}>
                                {getScreenTaskText(desk.id)}
                              </span>
                              
                              <div style={{ width: '24px', height: '1.5px', background: 'rgba(255,255,255,0.1)', marginTop: '1.5px', borderRadius: '0.5px' }}>
                                <div style={{ height: '100%', background: '#00f2fe', width: '65%', animation: 'monitorBar 2s infinite linear alternate' }} />
                              </div>
                            </div>
                          </div>
                        ) : desk.type === 'dual-screen' ? (
                          /* Dual Monitor Setup for Gaming/Ads desks (Clean 2D) */
                          <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                            <div className="task-monitor-glow" style={{
                              width: '22px',
                              height: '15px',
                              background: '#090d16',
                              border: '1.2px solid #ff007f',
                              borderRadius: '2px',
                              padding: '1px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: '0 2px 6px rgba(255,0,127,0.2)'
                            }}>
                              <div style={{
                                width: '18px',
                                height: '11px',
                                background: '#11050f',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden'
                              }}>
                                <span style={{
                                  fontSize: '3.5px',
                                  color: '#ff007f',
                                  fontFamily: 'monospace',
                                  fontWeight: 'bold',
                                  textTransform: 'uppercase',
                                  transform: 'scale(0.8)'
                                }}>
                                  {getScreenTaskText(desk.id).substring(0, 8)}
                                </span>
                              </div>
                            </div>

                            <div className="task-monitor-glow" style={{
                              width: '22px',
                              height: '15px',
                              background: '#090d16',
                              border: '1.2px solid #ff007f',
                              borderRadius: '2px',
                              padding: '1px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: '0 2px 6px rgba(255,0,127,0.2)'
                            }}>
                              <div style={{
                                width: '18px',
                                height: '11px',
                                background: '#11050f',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.5px',
                                padding: '1px',
                                justifyContent: 'center'
                              }}>
                                <div style={{ height: '2px', background: '#ff007f', width: '75%' }} />
                                <div style={{ height: '2px', background: '#00f2fe', width: '45%' }} />
                              </div>
                            </div>
                          </div>
                        ) : desk.type === 'console' ? (
                          /* High Tech Mainframe Console screen */
                          <div className="task-monitor-glow" style={{
                            width: '28px',
                            height: '20px',
                            background: '#334155',
                            border: '1.5px solid #64748b',
                            borderRadius: '2px',
                            padding: '1.5px',
                            boxShadow: '0 3px 6px rgba(0,0,0,0.4)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <div style={{
                              width: '23px',
                              height: '14px',
                              background: '#0f172a',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                              position: 'relative'
                            }}>
                              {desk.preview === 'code' && (
                                <span style={{ fontSize: '4.5px', color: '#22c55e', fontFamily: 'monospace', fontWeight: 'bold' }}>{"{...}"}</span>
                              )}
                              {desk.preview === 'lock' && (
                                <span style={{ fontSize: '5px', animation: 'pulse 1s infinite' }}>🔒</span>
                              )}
                              {desk.preview === 'nodes' && (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8px', width: '100%', padding: '1px' }}>
                                  <div style={{ width: '2px', height: '2px', background: '#22c55e' }} />
                                  <div style={{ width: '2px', height: '2px', background: '#3b82f6' }} />
                                  <div style={{ width: '2px', height: '2px', background: '#ef4444' }} />
                                  <div style={{ width: '2px', height: '2px', background: '#22c55e' }} />
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          /* Classic Retro CRT Monitor */
                          <div style={{
                            width: '26px',
                            height: '21px',
                            background: '#dfc19b',
                            border: '2px solid #5d4037',
                            padding: '1.5px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0 3px 0 rgba(0,0,0,0.4)',
                            borderRadius: '2px'
                          }}>
                            <div style={{
                              width: '20px',
                              height: '14px',
                              background: '#1a3a2a',
                              border: '1px solid #5d4037',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                              position: 'relative'
                            }}>
                              <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(rgba(0,0,0,0) 50%, rgba(0,0,0,0.35) 50%)',
                                backgroundSize: '100% 2px',
                                pointerEvents: 'none'
                              }} />
                              
                              <span style={{
                                fontSize: '3.5px',
                                color: '#39ff14',
                                fontFamily: 'monospace',
                                fontWeight: 'bold',
                                whiteSpace: 'nowrap',
                                textTransform: 'uppercase',
                                transform: 'scale(0.8)'
                              }}>
                                {getScreenTaskText(desk.id).substring(0, 9)}
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {/* Stands and Bases */}
                        <div style={{ width: '4px', height: '3px', background: desk.type === 'executive' ? '#64748b' : '#5d4037' }} />
                        <div style={{ width: '10px', height: '2px', background: desk.type === 'executive' ? '#64748b' : '#5d4037', borderRadius: '1px' }} />

                        {/* Beautiful Cozy empty chairs when agent is not sitting */}
                        {!isOccupied && (
                          <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            marginTop: '4px',
                            position: 'relative',
                            zIndex: Math.floor(desk.y) + 4
                          }}>
                            {/* Chair backrest */}
                            {desk.type === 'executive' ? (
                              <div style={{ width: '22px', height: '18px', background: '#3f1b15', border: '2px solid #1f0a07', borderRadius: '4px', boxShadow: '0 3px 5px rgba(0,0,0,0.4)' }} />
                            ) : desk.type === 'dual-screen' ? (
                              <div style={{ width: '24px', height: '20px', background: '#0f172a', border: '2px solid #1e293b', borderRadius: '4px', boxShadow: '0 3px 5px rgba(0, 242, 254, 0.25)' }} />
                            ) : (
                              <div style={{ width: '20px', height: '16px', background: '#334155', border: '1.5px solid #1e293b', borderRadius: '3px', boxShadow: '0 3px 5px rgba(0,0,0,0.3)' }} />
                            )}
                            {/* Chair seat cushion */}
                            {desk.type === 'executive' ? (
                              <div style={{ width: '24px', height: '6px', background: '#2d130e', border: '2px solid #1f0a07', borderRadius: '2px', marginTop: '-2px' }} />
                            ) : desk.type === 'dual-screen' ? (
                              <div style={{ width: '26px', height: '6px', background: '#060a12', border: '2px solid #1e293b', borderRadius: '2px', marginTop: '-2px' }} />
                            ) : (
                              <div style={{ width: '20px', height: '5px', background: '#1e293b', border: '1.5px solid #0f172a', borderRadius: '2px', marginTop: '-2px' }} />
                            )}
                            {/* Chair support post and base feet */}
                            <div style={{ width: '4px', height: '6px', background: '#475569' }} />
                            <div style={{ width: '16px', height: '2px', background: '#334155', borderRadius: '1px' }} />
                          </div>
                        )}

                      </div>
                    </div>

                    {/* Stacks of logical retro cargo boxes in Production Area */}
                    {desk.id === 'demand_forecast' && (
                      <div className="upright-standing-wrapper" style={{ left: desk.x + 28, top: desk.y + 12, zIndex: Math.floor(desk.y) + 12 }}>
                        <div className="upright-element" style={{ gap: '2px' }}>
                          <div style={{ width: '12px', height: '10px', background: '#d97706', border: '2px solid #5d4037' }} />
                          <div style={{ width: '13px', height: '10px', background: '#b45309', border: '2px solid #5d4037', marginTop: '-3px' }} />
                        </div>
                      </div>
                    )}

                    {/* Grey retro server racks standing in Automation Area */}
                    {desk.id === 'workflow_agent' && (
                      <div className="upright-standing-wrapper" style={{ left: desk.x + 36, top: desk.y - 20, zIndex: Math.floor(desk.y) + 12 }}>
                        <div className="upright-element">
                          <div style={{ width: '18px', height: '36px', background: '#4b5563', border: '2.5px solid #5d4037', display: 'flex', flexDirection: 'column', gap: '2.5px', padding: '2px' }}>
                            <div style={{ width: '100%', height: '3px', background: '#1e293b', display: 'flex', gap: '1px' }}>
                              <div style={{ width: '3px', height: '2px', background: '#22c55e', animation: 'pulse 0.4s infinite' }} />
                            </div>
                            <div style={{ width: '100%', height: '3px', background: '#1e293b', display: 'flex', gap: '1px' }}>
                              <div style={{ width: '3px', height: '2px', background: '#ef4444' }} />
                            </div>
                            <div style={{ width: '100%', height: '3px', background: '#1e293b', display: 'flex', gap: '1px' }}>
                              <div style={{ width: '3px', height: '2px', background: '#eab308', animation: 'pulse 0.6s infinite' }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  </React.Fragment>
                );
              })}

              {/* RENDER SMALL WOODEN ROUND MEETING TABLES WITH SEATS */}
              {/* Table 1 */}
              <div style={{
                position: 'absolute',
                left: 550,
                top: 130,
                width: 50,
                height: 50,
                background: '#8b5a2b',
                border: '3px solid #5d4037',
                borderRadius: '50%',
                zIndex: 220,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.4)'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  border: '2px dashed #dfc19b',
                  borderRadius: '50%'
                }} />
              </div>
              
              {/* Chairs around Table 1 */}
              <div style={{ position: 'absolute', left: 565, top: 105, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 219 }} />
              <div style={{ position: 'absolute', left: 565, top: 185, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 221 }} />
              <div style={{ position: 'absolute', left: 525, top: 145, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 220 }} />
              <div style={{ position: 'absolute', left: 605, top: 145, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 220 }} />

              {/* Table 2 */}
              <div style={{
                position: 'absolute',
                left: 620,
                top: 190,
                width: 50,
                height: 50,
                background: '#8b5a2b',
                border: '3px solid #5d4037',
                borderRadius: '50%',
                zIndex: 220,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.4)'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  border: '2px dashed #dfc19b',
                  borderRadius: '50%'
                }} />
              </div>

              {/* Chairs around Table 2 */}
              <div style={{ position: 'absolute', left: 635, top: 165, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 219 }} />
              <div style={{ position: 'absolute', left: 635, top: 245, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 221 }} />
              <div style={{ position: 'absolute', left: 595, top: 205, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 220 }} />
              <div style={{ position: 'absolute', left: 675, top: 205, width: 20, height: 20, background: '#c89d70', border: '2.5px solid #5d4037', borderRadius: '50%', zIndex: 220 }} />

              {/* Potted monstera green plants standing in corners for organic cozy retro aesthetic */}
              {[
                { x: 120, y: 120 }, { x: 1100, y: 120 }, { x: 120, y: 1120 }
              ].map((plant, idx) => (
                <div key={idx} className="upright-standing-wrapper" style={{ left: plant.x, top: plant.y, zIndex: Math.floor(plant.y) + 30 }}>
                  <div className="upright-element">
                    <div className="office-potted-monstera" />
                    <div className="office-pot" />
                  </div>
                </div>
              ))}

              {/* Cozy Steaming Coffee Counter */}
              <div className="upright-standing-wrapper" style={{ left: 580, top: 1060, zIndex: 1080 }}>
                <div className="upright-element" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {/* Upright Coffee Bar Counter */}
                  <div style={{
                    width: '74px',
                    height: '36px',
                    background: '#8b5a2b',
                    border: '3px solid #5d4037',
                    boxShadow: '0 5px 8px rgba(0,0,0,0.4)',
                    borderRadius: '2px',
                    position: 'relative',
                    padding: '3px',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end'
                  }}>
                    {/* Vintage Espresso Machine */}
                    <div style={{
                      width: '24px',
                      height: '22px',
                      background: '#94a3b8',
                      border: '2px solid #475569',
                      borderRadius: '1px',
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                      paddingBottom: '2px'
                    }}>
                      {/* Red lights */}
                      <div style={{ position: 'absolute', top: '2px', left: '2px', width: '3px', height: '3px', background: '#ef4444', borderRadius: '50%' }} />
                      <div style={{ position: 'absolute', top: '2px', left: '7px', width: '3px', height: '3px', background: '#22c55e', borderRadius: '50%' }} />
                      {/* Portafilter spigots */}
                      <div style={{ display: 'flex', gap: '3px' }}>
                        <div style={{ width: '4px', height: '4px', background: '#334155' }} />
                        <div style={{ width: '4px', height: '4px', background: '#334155' }} />
                      </div>
                    </div>

                    {/* Stacked coffee cups */}
                    <div style={{ display: 'flex', gap: '2px', marginBottom: '2px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '1.5px' }}>
                        <div style={{ width: '8px', height: '5px', background: '#fff', border: '1px solid #94a3b8', borderRight: '2px solid #fff', borderRadius: '1px' }} />
                        <div style={{ width: '8px', height: '5px', background: '#fff', border: '1px solid #94a3b8', borderRight: '2px solid #fff', borderRadius: '1px' }} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '1.5px' }}>
                        <div style={{ width: '8px', height: '5px', background: '#3b82f6', border: '1px solid #1d4ed8', borderRight: '2px solid #3b82f6', borderRadius: '1px' }} />
                      </div>
                    </div>

                    {/* Steaming mug on the counter */}
                    <div style={{
                      width: '7px',
                      height: '7px',
                      background: '#dc2626',
                      borderRight: '1.5px solid #fff',
                      borderRadius: '50%',
                      position: 'relative',
                      marginBottom: '2px'
                    }}>
                      {/* Coffee Steam particles */}
                      <div className="coffee-steam-particle" style={{ left: '1px', top: '-10px' }} />
                      <div className="coffee-steam-particle" style={{ left: '4px', top: '-12px', animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* RENDER FLYING DOCUMENT ENVELOPES */}
              {flyingDoc && (
                <div 
                  className="flying-envelope-doc"
                  style={{
                    left: flyingDoc.x,
                    top: flyingDoc.y
                  }}
                />
              )}

              {/* RENDER ANIMATED AI WORKERS (AVATARS) & FLOATING STATUS BUBBLES */}
              {agents.map(ag => {
                const isSelected = selectedAgentId === ag.id;
                const agColor = '#dfc19b';
                
                return (
                  <div
                    key={ag.id}
                    className="upright-standing-wrapper"
                    style={{
                      left: ag.x,
                      top: ag.y,
                      zIndex: Math.floor(ag.y) + 120 // Proper isometric depth layering
                    }}
                  >
                    
                    {/* Visual upright elements */}
                    <div className="upright-element">
                      
                      {/* Speech bubble if speaking */}
                      {ag.speech && (
                        <div className="pixel-speech-bubble">
                          {ag.speech}
                        </div>
                      )}

                      {/* Floating pink-cyan live status bubble above characters' heads when speech is empty */}
                      {!ag.speech && !meetingActive && (
                        <div className="live-status-bubble">
                          💬 {getLiveStatusText(ag)}
                        </div>
                      )}

                      {/* Thinking bubble with animated dots */}
                      {!ag.speech && ag.state === 'sitting' && ag.progress >= 40 && ag.progress <= 60 && !meetingActive && (
                        <div className="pixel-speech-bubble" style={{ background: '#f5f5dc', borderColor: '#5d4037', padding: '3px 6px' }}>
                          <span style={{ animation: 'pulse 1s infinite', fontSize: '0.65rem', color: '#5d4037', fontWeight: 'bold' }}>💭 ...</span>
                        </div>
                      )}

                      {/* Dialog in meeting tables council */}
                      {meetingActive && ag.id === 'ceo' && meetingScript.speaker === 'Sofia CEO' && (
                        <div className="pixel-speech-bubble" style={{ borderColor: '#8b5a2b' }}>
                          👑 {meetingScript.text}
                        </div>
                      )}
                      {meetingActive && ag.id === 'brain' && meetingScript.speaker === 'Alex Brain' && (
                        <div className="pixel-speech-bubble" style={{ borderColor: '#8b5a2b' }}>
                          🧠 {meetingScript.text}
                        </div>
                      )}
                      {meetingActive && ag.id === 'campaign_creator' && meetingScript.speaker === 'Jessica Ads' && (
                        <div className="pixel-speech-bubble" style={{ borderColor: '#8b5a2b' }}>
                          🎯 {meetingScript.text}
                        </div>
                      )}
                      {meetingActive && ag.id === 'finance_analyst' && meetingScript.speaker === 'Bruno Finanças' && (
                        <div className="pixel-speech-bubble" style={{ borderColor: '#8b5a2b' }}>
                          💸 {meetingScript.text}
                        </div>
                      )}
                      {meetingActive && ag.id === 'workflow_agent' && meetingScript.speaker === 'Rodrigo DevOps' && (
                        <div className="pixel-speech-bubble" style={{ borderColor: '#8b5a2b' }}>
                          ⚙️ {meetingScript.text}
                        </div>
                      )}

                      {/* Hover/Selection glowing indicator ring flat on floor */}
                      {isSelected && (
                        <div style={{
                          position: 'absolute',
                          bottom: '-12px',
                          width: '32px',
                          height: '14px',
                          border: '2.5px solid #dfc19b',
                          boxShadow: '0 0 8px #5d4037',
                          borderRadius: '50%',
                          animation: 'pulse 1.2s infinite'
                        }} />
                      )}

                      {/* Actual Custom Blocky SVG Avatar rendering */}
                      <div 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAgentId(ag.id);
                          playRetroSound('click');
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        {renderAvatar(ag, ag.state)}
                      </div>

                      {/* Small badge name under worker */}
                      <div style={{ 
                        background: '#2b1a11', 
                        border: '1.5px solid #5d4037', 
                        padding: '1px 4px', 
                        borderRadius: '0px', 
                        fontSize: '0.45rem', 
                        marginTop: '-4px',
                        whiteSpace: 'nowrap',
                        color: '#dfc19b',
                        fontFamily: 'monospace',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
                        fontWeight: 'bold'
                      }}>
                        {ag.name.split(' ')[0]}
                      </div>

                      {/* Progress bar line under tag */}
                      <div style={{ width: '26px', height: '2px', background: 'rgba(93,64,55,0.3)', marginTop: '2.5px', borderRadius: '0px', overflow: 'hidden' }}>
                        <div style={{ width: `${ag.progress}%`, height: '100%', background: '#8b5a2b' }} />
                      </div>

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Bottom camera dashboard */}
          <div style={{ 
            position: 'absolute', 
            bottom: '10px', 
            left: '10px', 
            background: 'rgba(43, 26, 17, 0.95)', 
            border: '3px solid #5d4037', 
            padding: '8px', 
            borderRadius: '0px',
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            width: '260px'
          }}>
            <span style={{ fontSize: '0.65rem', color: '#dfc19b', fontFamily: 'monospace', fontWeight: 'bold' }}>
              🎮 CAMERA DASHBOARD V2 (DRAG TO PAN)
            </span>
            
            <div style={{ display: 'flex', gap: '6px' }}>
              <button onClick={() => handleZoom(0.15)} className="btn btn-outline" style={{ flexGrow: 1, padding: '2px', fontSize: '0.65rem', borderRadius: '0px', borderColor: '#5d4037', color: '#dfc19b' }}>
                [ Zoom + ]
              </button>
              <button onClick={() => handleZoom(-0.15)} className="btn btn-outline" style={{ flexGrow: 1, padding: '2px', fontSize: '0.65rem', borderRadius: '0px', borderColor: '#5d4037', color: '#dfc19b' }}>
                [ Zoom - ]
              </button>
              <button onClick={() => setCamera({ x: 10, y: -250, zoom: 0.95 })} className="btn btn-outline" style={{ flexGrow: 1, padding: '2px', fontSize: '0.65rem', borderRadius: '0px', borderColor: '#5d4037', color: '#dfc19b' }}>
                [ Reset ]
              </button>
            </div>

            <div>
              <span style={{ display: 'block', fontSize: '0.55rem', color: '#dfc19b', marginBottom: '3px', textTransform: 'uppercase', fontFamily: 'monospace' }}>Focar Area</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px' }}>
                {['CEO Area', 'Small meeting tables', 'Coffee Area', 'Automation Team Area'].map(rm => (
                  <button 
                    key={rm} 
                    onClick={() => handleFocusRoom(rm)} 
                    className="btn btn-outline" 
                    style={{ fontSize: '0.52rem', padding: '2px', borderRadius: '0px', borderColor: '#5d4037', color: '#dfc19b' }}
                  >
                    {rm.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span style={{ display: 'block', fontSize: '0.55rem', color: '#dfc19b', marginBottom: '3px', textTransform: 'uppercase', fontFamily: 'monospace' }}>Seguir Agente</span>
              <select 
                value={followAgentId || ''} 
                onChange={(e) => handleFollowAgent(e.target.value || null)}
                style={{ 
                  width: '100%', 
                  background: '#1c120c', 
                  border: '2px solid #5d4037', 
                  color: '#dfc19b', 
                  fontSize: '0.68rem', 
                  padding: '3px',
                  borderRadius: '0px',
                  fontFamily: 'monospace'
                }}
              >
                <option value="">Livre (Sem Trava)</option>
                {agents.map(ag => (
                  <option key={ag.id} value={ag.id}>{ag.name}</option>
                ))}
              </select>
            </div>
          </div>

        </div>

        {/* Right Tabbed Agent Inspector log */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* COGNITIVE INSPECTOR V2 */}
          <div className="retro-double-border" style={{ padding: '16px', background: 'rgba(43,26,17,0.85)', minHeight: '340px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ borderBottom: '2px solid #5d4037', paddingBottom: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.65rem', color: '#dfc19b', fontFamily: 'monospace', fontWeight: 'bold', display: 'block' }}>
                📋 COGNITIVE AGENT INSPECTOR
              </span>
              <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', margin: '4px 0 0 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {activeAgentData ? activeAgentData.name : 'Selecionar Trabalhador'}
              </h3>
            </div>

            {activeAgentData && classDetails ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.75rem', flexGrow: 1 }}>
                
                {/* Navigation Tabs inside Inspector */}
                <div style={{ display: 'flex', borderBottom: '2px solid #5d4037', gap: '10px', marginBottom: '4px', overflowX: 'auto', whiteSpace: 'nowrap', scrollbarWidth: 'none' }}>
                  <button 
                    onClick={() => setActiveTab('directives')}
                    className={`btn-tab ${activeTab === 'directives' ? 'active-tab-nav' : ''}`}
                    style={{ background: 'none', border: 'none', color: '#888', padding: '4px 0', fontSize: '0.65rem', fontFamily: 'monospace', cursor: 'pointer' }}
                  >
                    DIRETRIZES
                  </button>
                  <button 
                    onClick={() => setActiveTab('reasoning')}
                    className={`btn-tab ${activeTab === 'reasoning' ? 'active-tab-nav' : ''}`}
                    style={{ background: 'none', border: 'none', color: '#888', padding: '4px 0', fontSize: '0.65rem', fontFamily: 'monospace', cursor: 'pointer' }}
                  >
                    RACIOCÍNIO
                  </button>
                  <button 
                    onClick={() => setActiveTab('comms')}
                    className={`btn-tab ${activeTab === 'comms' ? 'active-tab-nav' : ''}`}
                    style={{ background: 'none', border: 'none', color: '#888', padding: '4px 0', fontSize: '0.65rem', fontFamily: 'monospace', cursor: 'pointer' }}
                  >
                    COMUNICAÇÃO
                  </button>
                  <button 
                    onClick={() => setActiveTab('performance')}
                    className={`btn-tab ${activeTab === 'performance' ? 'active-tab-nav' : ''}`}
                    style={{ background: 'none', border: 'none', color: '#888', padding: '4px 0', fontSize: '0.65rem', fontFamily: 'monospace', cursor: 'pointer' }}
                  >
                    DESEMPENHO
                  </button>
                </div>

                {activeTab === 'directives' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ textTransform: 'uppercase', fontSize: '0.65rem', color: '#dfc19b', fontWeight: 'bold' }}>
                        🏢 {activeAgentData.dept}
                      </span>
                      <span className="command-badge" style={{ background: 'rgba(139,90,43,0.15)', color: '#dfc19b', borderColor: '#5d4037', borderRadius: '0px' }}>
                        {activeAgentData.state.toUpperCase()}
                      </span>
                    </div>

                    <div style={{ background: '#1c120c', padding: '8px', border: '2px solid #5d4037', borderRadius: '0px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <span>Tarefa Ativa</span>
                        <span style={{ color: '#dfc19b', fontWeight: 'bold' }}>{activeAgentData.progress}%</span>
                      </div>
                      <p style={{ fontSize: '0.7rem', color: '#fff', margin: '0 0 6px 0', fontFamily: 'monospace', lineHeight: '1.3' }}>
                        {activeAgentData.task}
                      </p>
                      <div style={{ width: '100%', height: '4px', background: 'rgba(93,64,55,0.4)', borderRadius: '0px', overflow: 'hidden' }}>
                        <div style={{ width: `${activeAgentData.progress}%`, height: '100%', background: '#dfc19b' }} />
                      </div>
                    </div>

                    <div>
                      <span style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>Meta Principal</span>
                      <p style={{ margin: '2px 0', fontSize: '0.7rem', color: '#fff', lineHeight: '1.35' }}>
                        {classDetails.goal || 'Maximizar conversões e auditar custos estratégicos.'}
                      </p>
                    </div>

                    <div>
                      <span style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>Diretivas de Negócio</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '3px' }}>
                        {(classDetails.rules || ['Supervisar orquestração activa', 'Auditar limites com aprovação']).slice(0, 3).map((rl, idx) => (
                          <span key={idx} style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                            ▪ {rl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reasoning' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ background: '#1c120c', padding: '8px', border: '2px solid #5d4037', height: '180px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.65rem', color: '#39ff14', lineHeight: '1.4' }}>
                      <div>[AUDIT] Sincronizando logs de webhook correspondente...</div>
                      <div>[MEM] Sincronizado cache com Sócio IA Principal...</div>
                      <div>[DECISION] Verificado ROAS médio: {performanceMetrics?.metric === 'Tráfego' ? '5.2x' : '4.6x'}. Fila liberada.</div>
                      <div>[THOUGHT] Próxima iteração requer alinhamento no conselho geral.</div>
                      <div>[LOG] Tarefa de governança executada com aprovação do proprietário.</div>
                    </div>
                    <span style={{ fontSize: '0.55rem', color: 'var(--text-muted)' }}>Raciocínio autônomo auditado via governança humana.</span>
                  </div>
                )}

                {activeTab === 'comms' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ background: '#1c120c', padding: '8px', border: '2px solid #5d4037', height: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {getAgentComms(activeAgentData.id).map((c, idx) => (
                        <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: c.type === 'in' ? 'flex-start' : 'flex-end', fontSize: '0.65rem' }}>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.55rem', marginBottom: '1px', fontFamily: 'monospace' }}>
                            {c.type === 'in' ? `📥 De: ${c.sender}` : `📤 Para: ${c.receiver}`}
                          </span>
                          <div style={{ 
                            background: c.type === 'in' ? 'rgba(223, 193, 155, 0.1)' : 'rgba(139, 90, 43, 0.1)',
                            border: c.type === 'in' ? '1px solid rgba(223, 193, 155, 0.3)' : '1px solid rgba(139, 90, 43, 0.3)',
                            borderRadius: '0px',
                            padding: '4px 6px',
                            color: '#fff',
                            maxWidth: '90%',
                            fontFamily: 'monospace',
                            lineHeight: '1.2'
                          }}>
                            {c.msg}
                          </div>
                        </div>
                      ))}
                    </div>
                    <span style={{ fontSize: '0.55rem', color: 'var(--text-muted)' }}>Histórico recente de comunicações do agente no conselho.</span>
                  </div>
                )}

                {activeTab === 'performance' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', border: '2px solid #5d4037', borderRadius: '0px' }}>
                        <span style={{ display: 'block', fontSize: '0.55rem', color: 'var(--text-secondary)' }}>MÉTRICA CHAVE</span>
                        <span style={{ fontSize: '0.78rem', color: '#dfc19b', fontWeight: 'bold' }}>{performanceMetrics.metric}</span>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '8px', border: '2px solid #5d4037', borderRadius: '0px' }}>
                        <span style={{ display: 'block', fontSize: '0.55rem', color: 'var(--text-secondary)' }}>IMPACTO EBITDA</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--profit-green)', fontWeight: 'bold' }}>{performanceMetrics.impact}</span>
                      </div>
                    </div>

                    <div>
                      <span style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Classificação de Eficiência</span>
                      <div style={{ display: 'flex', gap: '4px', fontSize: '1rem', color: '#eab308' }}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i}>{i < performanceMetrics.rate ? '★' : '☆'}</span>
                        ))}
                      </div>
                    </div>

                    {/* Manual override action buttons */}
                    <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
                      <button 
                        onClick={() => {
                          playRetroSound('success');
                          setAgents(prev => prev.map(a => {
                            if (a.id === selectedAgentId) {
                              return {
                                ...a,
                                targetX: 600,
                                targetY: 1100,
                                state: 'walking',
                                speech: '🏃‍♂️ Café rápido!',
                                task: 'Indo tomar café...'
                              };
                            }
                            return a;
                          }));
                          setSimLogs(l => [...l, `[MANUAL] Forçado Coffee Break para ${activeAgentData.name}`]);
                        }}
                        className="btn btn-outline" 
                        style={{ flexGrow: 1, padding: '4px', fontSize: '0.65rem', borderRadius: '0px', borderColor: '#5d4037', color: '#dfc19b' }}
                      >
                        ☕ Forçar Café
                      </button>
                      <button 
                        onClick={() => {
                          playRetroSound('success');
                          setAgents(prev => prev.map(a => {
                            if (a.id === selectedAgentId) {
                              return {
                                ...a,
                                targetX: a.homeX,
                                targetY: a.homeY,
                                state: 'walking',
                                speech: '🏃‍♂️ Voltando ao meu desk!'
                              };
                            }
                            return a;
                          }));
                        }}
                        className="btn btn-outline" 
                        style={{ flexGrow: 1, padding: '4px', fontSize: '0.65rem', borderRadius: '0px', borderColor: '#5d4037', color: '#dfc19b' }}
                      >
                        🏢 Voltar ao Desk
                      </button>
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textAlign: 'center', padding: '32px 16px', flexGrow: 1 }}>
                Selecione qualquer trabalhador animado na planta para inspecionar suas diretrizes de governança em tempo real.
              </p>
            )}
          </div>

          {/* 📡 EVENT TICKER */}
          <div className="retro-double-border" style={{ padding: '16px', background: 'rgba(43,26,17,0.85)', flexGrow: 1, display: 'flex', flexDirection: 'column', height: '180px' }}>
            <span style={{ fontSize: '0.65rem', color: '#dfc19b', fontFamily: 'monospace', fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>
              📡 LIVE EVENT TICKER
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto', flexGrow: 1 }}>
              {liveFeeds.map(feed => (
                <div key={feed.id} style={{ borderBottom: '1px dashed #5d4037', paddingBottom: '6px', fontSize: '0.68rem', lineHeight: '1.3' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                    <span style={{ fontWeight: 'bold', color: feed.type === 'danger' ? 'var(--risk-red)' : (feed.type === 'success' ? 'var(--profit-green)' : '#dfc19b') }}>
                      {feed.type.toUpperCase()}
                    </span>
                    <span>Agora</span>
                  </div>
                  <p style={{ color: '#fff', margin: 0, fontFamily: 'monospace' }}>{feed.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Simulator logs console */}
      <div className="retro-double-border" style={{ padding: '12px', background: '#1c120c' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
          <Terminal size={14} style={{ color: '#dfc19b' }} />
          <span style={{ fontSize: '0.65rem', color: '#fff', fontFamily: 'monospace', fontWeight: 'bold' }}>
            SIMULATOR TELEMETRY DEPLOYMENT ENGINE LOGS
          </span>
          <span className="glowing-dot green" style={{ marginLeft: 'auto', width: '5px', height: '5px' }}></span>
        </div>
        <div style={{ 
          height: '90px', 
          overflowY: 'auto', 
          background: '#0a0604', 
          border: '2px solid #5d4037', 
          padding: '8px', 
          fontFamily: 'monospace', 
          fontSize: '0.65rem', 
          color: '#39ff14',
          lineHeight: '1.4'
        }}>
          {simLogs.map((log, idx) => (
            <div key={idx}>{log}</div>
          ))}
        </div>
      </div>

    </div>
  );
}
