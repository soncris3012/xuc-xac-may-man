import React, { useState } from 'react';
import {
  Users,
  Sparkles,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  HelpCircle,
  BarChart3,
  Hand,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { sounds } from '../services/audio';

export default function BettingTable({
  currentBets = {},
  onPlaceBet,
  lastWinningBets = [],
  disabled = false,
  liveBets = [],
  centerContent = null,
  history = [],
  onOpenRules,
  onScrollToHistory,
  onScrollToPlayers,
}) {
  const [showExtraBets, setShowExtraBets] = useState(false);
  const [muted, setMuted] = useState(false);

  const getBetAmount = (key) => currentBets[key] || 0;
  const isWinning = (key) => lastWinningBets.includes(key);

  const pending = liveBets.filter((b) => b.status === 'pending');

  const getRoomStats = (zone) => {
    const matching = pending.filter((b) => b.bet_zone === zone);
    const total = matching.reduce((sum, b) => sum + Number(b.bet_amount || 0), 0);
    const uniqueUsers = new Set(matching.map((b) => b.user_id || b.username)).size;
    return { total, count: uniqueUsers };
  };

  const taiRoom = getRoomStats('TAI');
  const xiuRoom = getRoomStats('XIU');

  const extraActiveCount = Object.entries(currentBets).filter(
    ([k, v]) => k !== 'TAI' && k !== 'XIU' && v > 0
  ).length;

  const roundTag = `#${(1689600 + history.length).toLocaleString('en-US').replace(/,/g, '')}`;
  const recentBeads = history.slice(0, 18);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    if (typeof sounds.setMuted === 'function') {
      sounds.setMuted(next);
    }
  };

  const sumPayouts = [
    { sum: 4, rate: '1:50' },
    { sum: 5, rate: '1:20' },
    { sum: 6, rate: '1:15' },
    { sum: 7, rate: '1:12' },
    { sum: 8, rate: '1:8' },
    { sum: 9, rate: '1:6' },
    { sum: 10, rate: '1:6' },
    { sum: 11, rate: '1:6' },
    { sum: 12, rate: '1:6' },
    { sum: 13, rate: '1:8' },
    { sum: 14, rate: '1:12' },
    { sum: 15, rate: '1:15' },
    { sum: 16, rate: '1:20' },
    { sum: 17, rate: '1:50' },
  ];

  return (
    <div className="w-full space-y-3 pt-4">
      {/* STADIUM / PILL-SHAPED GOLDEN-RIMMED TÀI XỈU TABLE */}
      <div className="relative mx-auto max-w-5xl">
        {/* Top Golden Crest & Round ID Badge (#1689654) */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
          <div className="px-4 py-0.5 rounded-full bg-gradient-to-b from-[#fce08b] via-[#c89428] to-[#7a540b] border border-[#fff2b2]/70 shadow-lg flex items-center gap-1.5">
            <span className="text-xs">🪙</span>
            <span className="text-[11px] font-black tracking-wider text-stone-950">{roundTag}</span>
            <span className="text-xs">🪙</span>
          </div>
        </div>

        {/* Left Floating Circular Edge Buttons (Chat, ?, Chart) */}
        <div className="hidden sm:flex flex-col gap-2 absolute -left-3 top-1/2 -translate-y-1/2 z-30">
          <button
            type="button"
            onClick={onScrollToPlayers}
            title="Người chơi trực tuyến"
            className="w-9 h-9 rounded-full bg-gradient-to-b from-[#3b2a14] to-[#1a1107] border-2 border-[#d4af37] text-[#fce08b] flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenRules}
            title="Luật chơi"
            className="w-9 h-9 rounded-full bg-gradient-to-b from-[#3b2a14] to-[#1a1107] border-2 border-[#d4af37] text-[#fce08b] flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onScrollToHistory}
            title="Soi cầu & Lịch sử"
            className="w-9 h-9 rounded-full bg-gradient-to-b from-[#3b2a14] to-[#1a1107] border-2 border-[#d4af37] text-[#fce08b] flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            <BarChart3 className="w-4 h-4" />
          </button>
        </div>

        {/* Right Floating Circular Edge Buttons (Sound, Nặn) */}
        <div className="hidden sm:flex flex-col gap-2 absolute -right-3 top-1/2 -translate-y-1/2 z-30">
          <button
            type="button"
            onClick={toggleSound}
            title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            className="w-9 h-9 rounded-full bg-gradient-to-b from-[#3b2a14] to-[#1a1107] border-2 border-[#d4af37] text-[#fce08b] flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenRules}
            title="Kéo bát để nặn 360°"
            className="w-9 h-9 rounded-full bg-gradient-to-b from-[#3b2a14] to-[#1a1107] border-2 border-[#d4af37] text-[#fce08b] flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            <Hand className="w-4 h-4" />
          </button>
        </div>

        {/* Outer Metallic Gold Stadium Border */}
        <div
          className="rounded-[44px] md:rounded-full p-[5px] shadow-[0_24px_65px_rgba(0,0,0,0.95)]"
          style={{
            background: 'linear-gradient(180deg, #fce38a 0%, #c89428 45%, #724e09 80%, #d4af37 100%)',
          }}
        >
          {/* Inner Dark Bevel */}
          <div className="rounded-[40px] md:rounded-full p-[3px] bg-[#1a0d07] relative overflow-hidden">
            {/* Split Green (TÀI) & Red (XỈU) Felt Container */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch relative rounded-[38px] md:rounded-full overflow-hidden pb-9 md:pb-10">
              {/* LEFT HALF: EMERALD GREEN TÀI */}
              <div
                className={`md:col-span-4 py-6 px-5 sm:px-8 flex flex-col items-center justify-center text-center relative transition-all min-h-[250px] ${
                  isWinning('TAI') ? 'ring-4 ring-inset ring-[#fce08b]' : ''
                }`}
                style={{
                  background: 'radial-gradient(circle at 42% 45%, #2b8a20 0%, #165510 58%, #0a2b07 100%)',
                }}
              >
                {/* Players count */}
                <div className="flex items-center gap-1.5 text-xs font-black text-[#d4f7b8] mb-2.5 drop-shadow">
                  <span>{taiRoom.count}</span>
                  <Users className="w-3.5 h-3.5 text-[#fce08b]" />
                </div>

                {/* Giant TÀI Title */}
                <h2
                  className="text-5xl sm:text-6xl font-black tracking-wider leading-none select-none text-[#fce08b]"
                  style={{
                    textShadow: '0 3px 6px rgba(0,0,0,0.75), 0 0 18px rgba(252,224,139,0.25)',
                  }}
                >
                  TÀI
                </h2>
                <span className="text-[11px] font-bold text-emerald-200/85 tracking-widest mt-1.5">
                  11 – 17 (1:1)
                </span>

                {/* Total Room Bet */}
                <div className="mt-2 text-lg sm:text-xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] tracking-wide">
                  {taiRoom.total.toLocaleString('vi-VN')}
                </div>

                {/* User's Bet Pill or Gold CƯỢC Button */}
                <div className="mt-3 flex flex-col items-center gap-1.5 w-full max-w-[165px]">
                  {getBetAmount('TAI') > 0 && (
                    <div className="px-3.5 py-1 rounded-full bg-black/55 border border-[#fce08b]/40 text-xs font-black text-[#fce08b] shadow-inner">
                      {getBetAmount('TAI').toLocaleString('vi-VN')}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onPlaceBet('TAI')}
                    disabled={disabled}
                    className="w-full py-2 rounded-xl font-black text-sm tracking-wider text-stone-950 uppercase border border-[#fff2b2]/80 shadow-[0_4px_14px_rgba(0,0,0,0.5)] disabled:opacity-50 disabled:cursor-not-allowed transition transform active:scale-95"
                    style={{
                      background: 'linear-gradient(180deg, #ffe787 0%, #e5aa17 55%, #b57b05 100%)',
                    }}
                  >
                    CƯỢC
                  </button>
                </div>
              </div>

              {/* CENTER: GOLDEN CIRCULAR BOWL STAGE */}
              <div
                className="md:col-span-4 py-4 px-2 flex flex-col items-center justify-center relative z-20"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(10,43,7,0.95) 0%, rgba(28,15,8,0.98) 50%, rgba(51,5,4,0.95) 100%)',
                }}
              >
                {centerContent}
              </div>

              {/* RIGHT HALF: CRIMSON RED XỈU */}
              <div
                className={`md:col-span-4 py-6 px-5 sm:px-8 flex flex-col items-center justify-center text-center relative transition-all min-h-[250px] ${
                  isWinning('XIU') ? 'ring-4 ring-inset ring-[#fce08b]' : ''
                }`}
                style={{
                  background: 'radial-gradient(circle at 58% 45%, #c21e16 0%, #780f0a 58%, #380504 100%)',
                }}
              >
                {/* Players count */}
                <div className="flex items-center gap-1.5 text-xs font-black text-amber-200 mb-2.5 drop-shadow">
                  <Users className="w-3.5 h-3.5 text-[#fce08b]" />
                  <span>{xiuRoom.count}</span>
                </div>

                {/* Giant XỈU Title */}
                <h2
                  className="text-5xl sm:text-6xl font-black tracking-wider leading-none text-white select-none"
                  style={{
                    textShadow: '0 3px 6px rgba(0,0,0,0.75)',
                  }}
                >
                  XỈU
                </h2>
                <span className="text-[11px] font-bold text-rose-200/85 tracking-widest mt-1.5">
                  4 – 10 (1:1)
                </span>

                {/* Total Room Bet */}
                <div className="mt-2 text-lg sm:text-xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] tracking-wide">
                  {xiuRoom.total.toLocaleString('vi-VN')}
                </div>

                {/* User's Bet Pill or Gold CƯỢC Button */}
                <div className="mt-3 flex flex-col items-center gap-1.5 w-full max-w-[165px]">
                  {getBetAmount('XIU') > 0 && (
                    <div className="px-3.5 py-1 rounded-full bg-black/55 border border-[#fce08b]/40 text-xs font-black text-[#fce08b] shadow-inner">
                      {getBetAmount('XIU').toLocaleString('vi-VN')}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onPlaceBet('XIU')}
                    disabled={disabled}
                    className="w-full py-2 rounded-xl font-black text-sm tracking-wider text-stone-950 uppercase border border-[#fff2b2]/80 shadow-[0_4px_14px_rgba(0,0,0,0.5)] disabled:opacity-50 disabled:cursor-not-allowed transition transform active:scale-95"
                    style={{
                      background: 'linear-gradient(180deg, #ffe787 0%, #e5aa17 55%, #b57b05 100%)',
                    }}
                  >
                    CƯỢC
                  </button>
                </div>
              </div>

              {/* Floating Bottom Bead Road Pill tucked inside the bottom edge of the oval */}
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-30 max-w-[88%] bg-black/85 border border-[#d4af37]/60 rounded-full px-3.5 py-1.5 flex items-center justify-center gap-1.5 overflow-x-auto shadow-xl">
                {recentBeads.length === 0 ? (
                  <span className="text-[10px] text-stone-500">Chưa có lịch sử cầu</span>
                ) : (
                  [...recentBeads].reverse().map((r, idx) => {
                    const sum = r.total_score || r.dice_1 + r.dice_2 + r.dice_3;
                    const isTai = sum >= 11;
                    return (
                      <span
                        key={r.id || idx}
                        title={`${r.dice_1}-${r.dice_2}-${r.dice_3} = ${sum} (${isTai ? 'TÀI' : 'XỈU'})`}
                        className={`w-4 h-4 flex-shrink-0 rounded-full border shadow-sm transition-transform hover:scale-125 ${
                          isTai
                            ? 'bg-gradient-to-b from-stone-700 to-stone-950 border-stone-500/80'
                            : 'bg-gradient-to-b from-white to-stone-300 border-stone-400'
                        }`}
                      />
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPACT EXPANDABLE SECONDARY BETS BAR (Chẵn / Lẻ / Bão / Tổng 4-17) */}
      <div className="bg-[#150a09]/90 border border-[#b8923a]/25 rounded-2xl overflow-hidden max-w-5xl mx-auto">
        <button
          type="button"
          onClick={() => setShowExtraBets((prev) => !prev)}
          className="w-full px-4 py-2 flex items-center justify-between text-xs font-bold text-[#e5be53] hover:bg-white/5 transition"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#f5d061]" />
            <span>Cửa Cược Mở Rộng (Chẵn / Lẻ • Bão 1:30 • Đoán Tổng 4-17)</span>
            {extraActiveCount > 0 && (
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full text-[10px]">
                Đang đặt {extraActiveCount} cửa
              </span>
            )}
          </span>
          {showExtraBets ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showExtraBets && (
          <div className="p-3 sm:p-4 pt-2 border-t border-white/10 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { key: 'CHAN', label: 'CHẴN', sub: '1:1' },
                { key: 'BAO', label: 'BÃO BẤT KỲ', sub: '1:30' },
                { key: 'LE', label: 'LẺ', sub: '1:1' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  disabled={disabled}
                  onClick={() => onPlaceBet(item.key)}
                  className={`py-2.5 px-2 rounded-xl border text-center transition relative ${
                    isWinning(item.key)
                      ? 'bg-amber-500/20 border-[#f5d061] ring-2 ring-[#f5d061]/50'
                      : 'bg-black/40 border-white/10 hover:border-[#b8923a]/60'
                  } disabled:opacity-50`}
                >
                  <div className="text-xs sm:text-sm font-black text-white">{item.label}</div>
                  <div className="text-[10px] font-bold text-[#f5d061]">{item.sub}</div>
                  {getBetAmount(item.key) > 0 && (
                    <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-emerald-500 text-stone-950 text-[10px] font-black">
                      {getBetAmount(item.key).toLocaleString('vi-VN')}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {sumPayouts.map((item) => {
                const key = `SUM_${item.sum}`;
                const bet = getBetAmount(key);
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={disabled}
                    onClick={() => onPlaceBet(key)}
                    className={`py-1.5 px-1 rounded-lg border text-center transition ${
                      isWinning(key)
                        ? 'bg-amber-500/20 border-[#f5d061] ring-1 ring-[#f5d061]'
                        : 'bg-black/40 border-white/10 hover:border-[#b8923a]/60'
                    } disabled:opacity-50`}
                  >
                    <div className="text-xs font-black text-white">{item.sum}</div>
                    <div className="text-[9px] text-[#e5be53] font-semibold">{item.rate}</div>
                    {bet > 0 && (
                      <div className="mt-0.5 text-[9px] font-black text-emerald-400 truncate">
                        {bet >= 1000 ? `${Math.round(bet / 1000)}K` : bet}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
