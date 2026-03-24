import { useState } from "react";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("appointments");
  const [appointments, setAppointments] = useState([
    { id: 1, client: "Marcus Johnson", time: "2:00 PM", delay: 15, status: "delayed", alerted: false, phone: "+14382259049", reply: null },
    { id: 2, client: "Sarah Williams", time: "2:30 PM", delay: 0, status: "on-time", alerted: false, phone: "+1xxxxxxxxxx", reply: null },
    { id: 3, client: "James Brown", time: "3:00 PM", delay: 0, status: "waiting", alerted: false, phone: "+1xxxxxxxxxx", reply: null },
  ]);
  const [newClient, setNewClient] = useState("");
  const [newTime, setNewTime] = useState("");

  useState(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sendAlert = async (id) => {
    const apt = appointments.find(a => a.id === id);
    try {
      await fetch('http://localhost:3001/send-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: apt.client,
          clientPhone: apt.phone,
          delay: apt.delay,
          shopName: "Fade Kings Barbershop"
        })
      });
      setAppointments(appointments.map(a =>
        a.id === id ? { ...a, alerted: true } : a
      ));
    } catch (error) {
      console.error('Failed to send alert:', error);
    }
  };

  const addAppointment = () => {
    if (!newClient || !newTime) return;
    setAppointments([...appointments, {
      id: appointments.length + 1,
      client: newClient,
      time: newTime,
      delay: 0,
      status: "waiting",
      alerted: false,
      phone: "",
      reply: null
    }]);
    setNewClient("");
    setNewTime("");
  };

  const avatarColors = ["#a78bfa", "#60a5fa", "#34d399", "#f472b6", "#fb923c", "#38bdf8"];
  const getInitials = (name) => name.split(" ").map(n => n[0]).join("").toUpperCase();

  const glass = {
    app: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a 0%, #0d0d20 40%, #0a1020 100%)",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      display: isMobile ? "block" : "flex",
      position: "relative",
      overflow: "hidden"
    },
    orb1: { position: "fixed", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, #6c63ff15 0%, transparent 70%)", top: "-100px", left: "-100px", pointerEvents: "none" },
    orb2: { position: "fixed", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, #06b6d415 0%, transparent 70%)", bottom: "-50px", right: "200px", pointerEvents: "none" },
    orb3: { position: "fixed", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, #f472b610 0%, transparent 70%)", top: "40%", right: "-50px", pointerEvents: "none" },
    sidebar: {
      width: "260px", flexShrink: 0, minHeight: "100vh",
      background: "rgba(255,255,255,0.03)",
      backdropFilter: "blur(20px)",
      borderRight: "1px solid rgba(255,255,255,0.06)",
      padding: "32px 20px", display: "flex", flexDirection: "column", gap: "4px",
      position: "relative", zIndex: 1
    },
    logoWrap: { marginBottom: "40px", paddingLeft: "8px" },
    logoText: { fontSize: "18px", fontWeight: "700", color: "#fff", letterSpacing: "-0.3px" },
    logoAccent: { display: "inline-block", width: "6px", height: "6px", borderRadius: "50%", background: "linear-gradient(135deg, #a78bfa, #60a5fa)", marginLeft: "3px", marginBottom: "3px" },
    logoSub: { fontSize: "11px", color: "rgba(255,255,255,0.25)", marginTop: "4px", letterSpacing: "0.08em" },
    navLabel: { fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: "600", padding: "0 8px", marginBottom: "6px", marginTop: "16px" },
    navItem: (active) => ({
      padding: "10px 12px", borderRadius: "10px", fontSize: "13px", fontWeight: active ? "500" : "400",
      color: active ? "#fff" : "rgba(255,255,255,0.35)",
      background: active ? "rgba(255,255,255,0.08)" : "transparent",
      backdropFilter: active ? "blur(10px)" : "none",
      border: active ? "1px solid rgba(255,255,255,0.1)" : "1px solid transparent",
      cursor: "pointer", display: "flex", alignItems: "center", gap: "10px",
      marginBottom: "2px", transition: "all 0.2s"
    }),
    navDot: (active, color) => ({ width: "5px", height: "5px", borderRadius: "50%", background: active ? color : "rgba(255,255,255,0.15)", flexShrink: 0 }),
    sidebarBottom: { marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)" },
    shopName: { fontSize: "12px", color: "rgba(255,255,255,0.3)", marginBottom: "6px" },
    shopBadge: { display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "6px", padding: "4px 10px" },
    topNav: { background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 },
    hamburger: { background: "none", border: "none", color: "#fff", fontSize: "18px", cursor: "pointer" },
    mobileMenu: { background: "rgba(10,10,26,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "8px 16px 16px", display: menuOpen ? "block" : "none", position: "relative", zIndex: 1 },
    main: { flex: 1, padding: isMobile ? "24px 16px" : "44px 48px", overflowY: "auto", position: "relative", zIndex: 1 },
    topBar: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "36px", flexWrap: "wrap", gap: "12px" },
    pageTitle: { fontSize: isMobile ? "22px" : "26px", fontWeight: "700", color: "#fff", margin: "0 0 6px", letterSpacing: "-0.5px" },
    pageDate: { fontSize: "12px", color: "rgba(255,255,255,0.3)", fontWeight: "400" },
    livePill: { display: "flex", alignItems: "center", gap: "6px", background: "rgba(52,211,153,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "20px", padding: "6px 14px", fontSize: "11px", color: "#34d399", fontWeight: "600" },
    liveDot: { width: "5px", height: "5px", borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" },
    statsRow: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "36px" },
    statCard: (color) => ({
      background: "rgba(255,255,255,0.04)",
      backdropFilter: "blur(20px)",
      border: `1px solid rgba(255,255,255,0.08)`,
      borderTop: `1px solid ${color}30`,
      borderRadius: "16px",
      padding: isMobile ? "16px" : "22px 24px",
      position: "relative", overflow: "hidden"
    }),
    statGlow: (color) => ({ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }),
    statLabel: { fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: "500", marginBottom: "10px" },
    statNum: (color) => ({ fontSize: isMobile ? "28px" : "38px", fontWeight: "700", color: color, letterSpacing: "-1.5px", margin: 0, lineHeight: 1 }),
    statSub: { fontSize: "11px", color: "rgba(255,255,255,0.2)", marginTop: "6px" },
    divider: { height: "1px", background: "rgba(255,255,255,0.05)", marginBottom: "20px" },
    sectionRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" },
    sectionTitle: { fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: "600" },
    sectionCount: { fontSize: "11px", color: "rgba(255,255,255,0.2)" },
    card: (status, replied) => ({
      background: replied
        ? "rgba(52,211,153,0.06)"
        : status === "delayed"
        ? "rgba(239,68,68,0.06)"
        : "rgba(255,255,255,0.04)",
      backdropFilter: "blur(20px)",
      border: `1px solid ${replied ? "rgba(52,211,153,0.15)" : status === "delayed" ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.07)"}`,
      borderRadius: "14px",
      padding: isMobile ? "14px 16px" : "16px 20px",
      marginBottom: "8px",
      display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px",
      transition: "all 0.3s"
    }),
    avatar: (color) => ({
      width: "38px", height: "38px", borderRadius: "12px",
      background: `${color}15`,
      border: `1px solid ${color}30`,
      backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "12px", fontWeight: "700", color: color,
      flexShrink: 0, marginRight: "14px"
    }),
    clientName: { fontWeight: "600", fontSize: "14px", color: "rgba(255,255,255,0.9)", margin: "0 0 3px" },
    clientTime: { fontSize: "12px", color: "rgba(255,255,255,0.3)", margin: 0 },
    replyText: { fontSize: "11px", color: "#34d399", margin: "4px 0 0", fontWeight: "500" },
    badgeDelayed: { background: "rgba(239,68,68,0.12)", backdropFilter: "blur(10px)", color: "#f87171", fontSize: "11px", fontWeight: "600", padding: "4px 12px", borderRadius: "20px", border: "1px solid rgba(239,68,68,0.2)", whiteSpace: "nowrap" },
    badgeGood: { background: "rgba(52,211,153,0.1)", backdropFilter: "blur(10px)", color: "#34d399", fontSize: "11px", fontWeight: "600", padding: "4px 12px", borderRadius: "20px", border: "1px solid rgba(52,211,153,0.2)", whiteSpace: "nowrap" },
    badgeWaiting: { background: "rgba(255,255,255,0.06)", backdropFilter: "blur(10px)", color: "rgba(255,255,255,0.4)", fontSize: "11px", fontWeight: "600", padding: "4px 12px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", whiteSpace: "nowrap" },
    alertBtn: { marginTop: "8px", background: "rgba(239,68,68,0.12)", backdropFilter: "blur(10px)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "20px", padding: "5px 14px", fontSize: "11px", fontWeight: "600", cursor: "pointer", display: "block", whiteSpace: "nowrap" },
    notified: { marginTop: "6px", fontSize: "11px", color: "#34d399", fontWeight: "600" },
    formCard: { background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "22px 24px", marginTop: "24px" },
    formTitle: { fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: "600", marginBottom: "14px" },
    formRow: { display: isMobile ? "block" : "flex", gap: "8px", alignItems: "center" },
    input: { flex: 1, width: isMobile ? "100%" : "auto", padding: "11px 14px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(10px)", fontSize: "13px", color: "#fff", marginBottom: isMobile ? "8px" : "0", boxSizing: "border-box", outline: "none" },
    addBtn: { background: "rgba(167,139,250,0.9)", backdropFilter: "blur(10px)", color: "#fff", border: "1px solid rgba(167,139,250,0.3)", borderRadius: "10px", padding: "11px 22px", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap" },
  };

  const nav = [
    { id: "appointments", label: "Appointments", color: "#a78bfa" },
    { id: "alerts", label: "Alerts", color: "#60a5fa" },
    { id: "analytics", label: "Analytics", color: "#34d399" },
    { id: "settings", label: "Settings", color: "#f472b6" },
  ];

  const NavItems = () => (
    <>
      <div style={glass.navLabel}>Menu</div>
      {nav.map(item => (
        <div key={item.id} style={glass.navItem(activeNav === item.id)} onClick={() => setActiveNav(item.id)}>
          <div style={glass.navDot(activeNav === item.id, item.color)}></div>
          {item.label}
        </div>
      ))}
      <div style={glass.sidebarBottom}>
        <div style={glass.shopName}>Fade Kings Barbershop</div>
        <div style={glass.shopBadge}>
          <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#34d399" }}></div>
          Active
        </div>
      </div>
    </>
  );

  const MainContent = () => (
    <div style={glass.main}>
      <div style={glass.topBar}>
        <div>
          <h2 style={glass.pageTitle}>Today's Queue</h2>
          <p style={glass.pageDate}>Monday, March 23, 2026</p>
        </div>
        <div style={glass.livePill}>
          <div style={glass.liveDot}></div>
          Live
        </div>
      </div>

      <div style={glass.statsRow}>
        <div style={glass.statCard("#a78bfa")}>
          <div style={glass.statGlow("#a78bfa")}></div>
          <p style={glass.statLabel}>Total</p>
          <p style={glass.statNum("#fff")}>{appointments.length}</p>
          <p style={glass.statSub}>Today</p>
        </div>
        <div style={glass.statCard("#f87171")}>
          <div style={glass.statGlow("#f87171")}></div>
          <p style={glass.statLabel}>Delayed</p>
          <p style={glass.statNum("#f87171")}>{appointments.filter(a => a.status === "delayed").length}</p>
          <p style={glass.statSub}>Need attention</p>
        </div>
        <div style={glass.statCard("#34d399")}>
          <div style={glass.statGlow("#34d399")}></div>
          <p style={glass.statLabel}>On time</p>
          <p style={glass.statNum("#34d399")}>{appointments.filter(a => a.status === "on-time").length}</p>
          <p style={glass.statSub}>Running smooth</p>
        </div>
      </div>

      <div style={glass.divider}></div>

      <div style={glass.sectionRow}>
        <span style={glass.sectionTitle}>Appointments</span>
        <span style={glass.sectionCount}>{appointments.length} total</span>
      </div>

      {appointments.map((apt, i) => (
        <div key={apt.id} style={glass.card(apt.status, apt.reply)}>
          <div style={{ display: "flex", alignItems: "center", flex: 1, minWidth: 0 }}>
            <div style={glass.avatar(avatarColors[i % avatarColors.length])}>{getInitials(apt.client)}</div>
            <div style={{ minWidth: 0 }}>
              <p style={glass.clientName}>{apt.client}</p>
              <p style={glass.clientTime}>{apt.time}</p>
              {apt.reply && <p style={glass.replyText}>↩ {apt.reply}</p>}
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            {apt.status === "delayed" ? (
              <span style={glass.badgeDelayed}>{apt.delay} min delay</span>
            ) : apt.status === "on-time" ? (
              <span style={glass.badgeGood}>On time</span>
            ) : (
              <span style={glass.badgeWaiting}>Waiting</span>
            )}
            {apt.status === "delayed" && (
              apt.alerted
                ? <p style={glass.notified}>✓ Notified</p>
                : <button style={glass.alertBtn} onClick={() => sendAlert(apt.id)}>Send alert</button>
            )}
          </div>
        </div>
      ))}

      <div style={glass.formCard}>
        <p style={glass.formTitle}>New appointment</p>
        <div style={glass.formRow}>
          <input style={glass.input} placeholder="Client name" value={newClient} onChange={e => setNewClient(e.target.value)} />
          <input style={glass.input} placeholder="Time (e.g. 4:00 PM)" value={newTime} onChange={e => setNewTime(e.target.value)} />
          <button style={glass.addBtn} onClick={addAppointment}>Add</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={glass.app}>
      <div style={glass.orb1}></div>
      <div style={glass.orb2}></div>
      <div style={glass.orb3}></div>
      {isMobile ? (
        <>
          <div style={glass.topNav}>
            <span style={{ fontSize: "16px", fontWeight: "700", color: "#fff" }}>NOWAIT</span>
            <button style={glass.hamburger} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          </div>
          <div style={glass.mobileMenu}>
            <NavItems />
          </div>
          <MainContent />
        </>
      ) : (
        <>
          <div style={glass.sidebar}>
            <div style={glass.logoWrap}>
              <div style={glass.logoText}>NOWAIT<span style={glass.logoAccent}></span></div>
              <div style={glass.logoSub}>Appointment Intelligence</div>
            </div>
            <NavItems />
          </div>
          <MainContent />
        </>
      )}
    </div>
  );
}

export default App;