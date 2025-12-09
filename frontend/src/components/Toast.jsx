const Toast = ({ message, tone = "success" }) => {
  const toneMap = {
    success: { bg: "#ecfdf3", color: "#027a48" },
    info: { bg: "#eef2ff", color: "#4338ca" },
    danger: { bg: "#fef2f2", color: "#b91c1c" }
  };
  const { bg, color } = toneMap[tone] || toneMap.info;

  return (
    <div
      className="panel-card fade-card"
      style={{
        position: "fixed",
        bottom: 18,
        right: 18,
        background: bg,
        color,
        minWidth: 240,
        boxShadow: "0 15px 40px rgba(0,0,0,0.12)"
      }}
    >
      {message}
    </div>
  );
};

export default Toast;

