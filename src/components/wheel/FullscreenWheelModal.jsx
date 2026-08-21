import React, { useRef, useEffect, useState } from "react";
import { X, Play, RotateCcw, Volume2, Maximize2, Trophy } from "lucide-react";
import confetti from "canvas-confetti";
import { audioService } from "../../services/audioService";

export default function FullscreenWheelModal({ candidateList, onClose }) {
  const canvasRef = useRef(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const colors = [
    "#1E60D5", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6",
    "#06B6D4", "#EC4899", "#3B82F6", "#D97706", "#6366F1"
  ];

  // Wheel State
  const wheelState = useRef({
    currentAngle: 0,
    spinSpeed: 0,
  });

  useEffect(() => {
    drawWheel(wheelState.current.currentAngle);
  }, [candidateList]);

  const drawWheel = (angle) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 20;

    ctx.clearRect(0, 0, width, height);

    if (candidateList.length === 0) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 16px 'Be Vietnam Pro'";
      ctx.textAlign = "center";
      ctx.fillText("Không có học sinh trong danh sách quay", centerX, centerY);
      return;
    }

    const numSlices = candidateList.length;
    const sliceAngle = (2 * Math.PI) / numSlices;

    // Draw Slices
    for (let i = 0; i < numSlices; i++) {
      const startAngle = angle + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();

      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      // Draw Student Name Text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 15px 'Be Vietnam Pro'";
      ctx.fillText(candidateList[i].fullName, radius - 25, 5);
      ctx.restore();
    }

    // Draw Center Peg Button
    ctx.beginPath();
    ctx.arc(centerX, centerY, 35, 0, 2 * Math.PI);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#1E60D5";
    ctx.stroke();

    ctx.fillStyle = "#1E60D5";
    ctx.font = "black 14px 'Be Vietnam Pro'";
    ctx.textAlign = "center";
    ctx.fillText("QUAY", centerX, centerY + 5);

    // Draw Pointer Arrow at Top
    ctx.beginPath();
    ctx.moveTo(centerX - 18, 15);
    ctx.lineTo(centerX + 18, 15);
    ctx.lineTo(centerX, 45);
    ctx.closePath();
    ctx.fillStyle = "#EF4444";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  const handleSpin = () => {
    if (isSpinning || candidateList.length === 0) return;

    setIsSpinning(true);
    setWinner(null);

    const totalSpinTime = 4000; // 4s
    const startTime = performance.now();
    const initialSpeed = 0.4 + Math.random() * 0.3; // Random speed

    let lastTickAngle = wheelState.current.currentAngle;

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / totalSpinTime);
      
      // Easing out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentSpeed = initialSpeed * (1 - easeOut);

      wheelState.current.currentAngle += currentSpeed;
      drawWheel(wheelState.current.currentAngle);

      // Play tick sound every slice crossed
      const sliceAngle = (2 * Math.PI) / candidateList.length;
      if (Math.floor(wheelState.current.currentAngle / sliceAngle) !== Math.floor(lastTickAngle / sliceAngle)) {
        audioService.playTick();
        lastTickAngle = wheelState.current.currentAngle;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);

        // Determine winner
        const normalizedAngle = (wheelState.current.currentAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        // Pointer is at top (3 * PI / 2)
        const pointerAngle = (3 * Math.PI / 2 - normalizedAngle + 2 * Math.PI) % (2 * Math.PI);
        const winnerIndex = Math.floor(pointerAngle / sliceAngle) % candidateList.length;
        const selectedStudent = candidateList[winnerIndex];

        setWinner(selectedStudent);
        audioService.playVictory();

        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 },
        });
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-between p-6 text-white overflow-hidden animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 bg-rose-500 rounded-full animate-ping"></span>
          <h2 className="text-xl font-black">VÒNG QUAY MAY MẮN TRÌNH CHIẾU — LỚP 5A4</h2>
        </div>
        <button
          onClick={onClose}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition text-white"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Center Canvas Wheel */}
      <div className="relative my-auto flex flex-col items-center justify-center">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="rounded-full shadow-2xl drop-shadow-2xl cursor-pointer"
          onClick={handleSpin}
        />

        <button
          disabled={isSpinning}
          onClick={handleSpin}
          className={`mt-6 px-10 py-4 rounded-2xl font-black text-lg transition shadow-2xl flex items-center gap-3 ${
            isSpinning
              ? "bg-slate-700 text-slate-400 cursor-not-allowed"
              : "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 shadow-amber-500/30 scale-105"
          }`}
        >
          <Play className="w-6 h-6 fill-current" />
          <span>{isSpinning ? "ĐANG QUAY NỔI BẬT..." : "BẮT ĐẦU QUAY NGAY!"}</span>
        </button>
      </div>

      {/* Winner Modal Announcement overlay */}
      {winner && (
        <div className="fixed inset-0 z-60 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center text-slate-800 shadow-2xl border border-amber-300 animate-in zoom-in duration-300">
            <Trophy className="w-20 h-20 text-amber-500 mx-auto mb-3 animate-bounce" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              CHÚC MỪNG HỌC SINH TRÚNG THƯỞNG!
            </span>
            <h2 className="text-3xl font-black text-brand-600 mt-2">{winner.fullName}</h2>
            <p className="text-sm font-bold text-slate-500 mt-1">
              SBD: #{winner.code} • Tổ {winner.group} • {winner.role}
            </p>

            <button
              onClick={() => setWinner(null)}
              className="mt-6 w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-2xl transition shadow-lg shadow-brand-500/30"
            >
              Tiếp tục tiết học 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
