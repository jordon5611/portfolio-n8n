import React from "react";

const AuroraBackground = ({ className = "", children, showRadialGradient = false, ...props }) => {
  return (
    <div
      className={`relative flex flex-col h-full items-center justify-center bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-900 text-white transition-bg ${className}`}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        {/* Base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-blue-950/20 to-pink-950/30"></div>

        {/* Primary aurora layer - vibrant colors */}
        <div
          className={`
            [--aurora-1:linear-gradient(135deg,rgba(139,92,246,0.4)_0%,rgba(59,130,246,0.5)_20%,rgba(16,185,129,0.4)_40%,rgba(245,158,11,0.5)_60%,rgba(239,68,68,0.4)_80%,rgba(139,92,246,0.5)_100%)]
            [background-image:var(--aurora-1)]
            [background-size:400%_300%]
            [background-position:0%_0%,100%_100%]
            filter blur-[20px] saturate-150% brightness-120%
            after:content-[''] after:absolute after:inset-0 after:[background-image:var(--aurora-1)]
            after:[background-size:500%_400%]
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-screen after:opacity-70
            pointer-events-none
            absolute -inset-[40px] opacity-80 will-change-transform
          `}
        ></div>

        {/* Secondary aurora layer - different colors and timing */}
        <div
          className={`
            [--aurora-2:linear-gradient(225deg,rgba(236,72,153,0.3)_0%,rgba(168,85,247,0.4)_25%,rgba(34,211,238,0.3)_50%,rgba(251,191,36,0.4)_75%,rgba(236,72,153,0.3)_100%)]
            [background-image:var(--aurora-2)]
            [background-size:600%_400%]
            [background-position:50%_50%,25%_75%]
            filter blur-[30px] saturate-180% brightness-110%
            after:content-[''] after:absolute after:inset-0 after:[background-image:var(--aurora-2)]
            after:[background-size:700%_500%]
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-plus-darker after:opacity-60 after:animation-delay-20s
            pointer-events-none
            absolute -inset-[60px] opacity-60 will-change-transform
          `}
        ></div>

        {/* Third aurora layer - highlights */}
        <div
          className={`
            [--aurora-3:radial-gradient(circle at 30%_40%,rgba(147,51,234,0.3)_0%,transparent_50%),radial-gradient(circle at 70%_60%,rgba(59,130,246,0.3)_0%,transparent_50%),radial-gradient(circle at 50%_20%,rgba(16,185,129,0.3)_0%,transparent_50%)]
            [background-image:var(--aurora-3)]
            filter blur-[40px] saturate-200% brightness-130%
            after:content-[''] after:absolute after:inset-0 after:[background-image:var(--aurora-3)]
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-screen after:opacity-50 after:animation-delay-40s
            pointer-events-none
            absolute -inset-[20px] opacity-70 will-change-transform
          `}
        ></div>

        {/* Animated particles overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 30%, rgba(147, 51, 234, 0.3) 0%, transparent 2px),
                             radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.3) 0%, transparent 2px),
                             radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.3) 0%, transparent 2px),
                             radial-gradient(circle at 60% 20%, rgba(251, 191, 36, 0.3) 0%, transparent 2px)`,
            backgroundSize: '200px 200px, 250px 250px, 180px 180px, 220px 220px',
            backgroundPosition: '0% 0%, 100% 100%, 50% 50%, 25% 75%',
            animation: 'float 20s ease-in-out infinite'
          }}
        ></div>

        {/* Final overlay for depth and contrast */}
        <div
          className={`
            pointer-events-none
            absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-purple-950/20
          `}
        ></div>
      </div>
      {children}
    </div>
  );
};

export default AuroraBackground;