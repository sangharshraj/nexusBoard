import { T } from "./theme";

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body, #root {
    background: ${T.bg};
    color: ${T.text};
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 4px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.5; }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .fade-up { animation: fadeUp 0.45s cubic-bezier(0.22,1,0.36,1) both; }
  .fade-up-1 { animation-delay: 0.06s; }
  .fade-up-2 { animation-delay: 0.12s; }
  .fade-up-3 { animation-delay: 0.18s; }
  .fade-up-4 { animation-delay: 0.24s; }
  .fade-up-5 { animation-delay: 0.30s; }

  .btn-primary {
    background: ${T.accent};
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 12px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.18s;
    width: 100%;
  }
  .btn-primary:hover { background: ${T.accentHover}; transform: translateY(-1px); box-shadow: 0 4px 20px ${T.accentGlow}; }
  .btn-primary:active { transform: translateY(0); }
  .btn-primary:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }

  .input-field {
    width: 100%;
    background: ${T.surfaceHover};
    border: 1.5px solid ${T.border};
    border-radius: 10px;
    padding: 12px 14px;
    color: ${T.text};
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.18s, box-shadow 0.18s;
  }
  .input-field:focus { border-color: ${T.accent}; box-shadow: 0 0 0 3px ${T.accentGlow}; }
  .input-field::placeholder { color: ${T.textMuted}; }

  .tab-btn {
    flex: 1;
    padding: 9px 0;
    background: transparent;
    border: none;
    border-radius: 8px;
    color: ${T.textMuted};
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.18s;
  }
  .tab-btn.active { background: ${T.surface}; color: ${T.text}; font-weight: 600; }
  .tab-btn:hover:not(.active) { color: ${T.textSub}; }

  .sidebar-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 9px;
    cursor: pointer;
    transition: all 0.15s;
    color: ${T.textMuted};
    font-size: 14px;
    font-weight: 500;
    border: none;
    background: transparent;
    width: 100%;
    text-align: left;
  }
  .sidebar-link:hover { background: ${T.surfaceHover}; color: ${T.textSub}; }
  .sidebar-link.active { background: rgba(75,123,255,0.12); color: ${T.accent}; }

  .stat-card {
    background: ${T.surface};
    border: 1px solid ${T.border};
    border-radius: 14px;
    padding: 22px;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
  }
  .stat-card:hover { border-color: ${T.borderLight}; transform: translateY(-2px); }

  .chart-card {
    background: ${T.surface};
    border: 1px solid ${T.border};
    border-radius: 14px;
    padding: 24px;
  }

  .badge-up   { background: rgba(34,197,94,0.12);  color: ${T.green};  border-radius: 6px; padding: 3px 8px; font-size: 12px; font-weight: 600; }
  .badge-down { background: rgba(244,63,94,0.12);  color: ${T.red};    border-radius: 6px; padding: 3px 8px; font-size: 12px; font-weight: 600; }

  .notification-dot {
    position: absolute; top: -2px; right: -2px;
    width: 8px; height: 8px; background: ${T.red};
    border-radius: 50%; border: 2px solid ${T.bg};
  }

  .search-bar {
    background: ${T.surface};
    border: 1px solid ${T.border};
    border-radius: 10px;
    display: flex; align-items: center; gap: 8px;
    padding: 7px 14px;
    width: 260px;
  }
  .search-bar input {
    background: transparent; border: none; outline: none;
    color: ${T.text}; font-family: 'DM Sans', sans-serif; font-size: 13px;
    width: 100%;
  }
  .search-bar input::placeholder { color: ${T.textMuted}; }

  .custom-tooltip {
    background: #1d2233;
    border: 1px solid ${T.borderLight};
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 12px;
    color: ${T.text};
  }
`;
