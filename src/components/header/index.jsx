export default function Header({
  fonts,
  styles,
  handleFont,
  editMode,
  setEditMode,
  generate,
}) {
  const container = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    background: "#ffffff",
    borderBottom: "1px solid #e6e6e6",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    position: "sticky",
    top: 0,
    zIndex: 10,
  };

  const selectStyle = {
    padding: "10px 14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginRight: "16px",
    background: "white",
    cursor: "pointer",
  };

  const switchContainer = {
    display: "flex",
    alignItems: "center",
    marginRight: "16px",
  };

  const checkboxHidden = {
    display: "none",
  };

  const switchLabel = {
    width: "46px",
    height: "24px",
    background: editMode ? "#4CAF50" : "#ccc",
    borderRadius: "24px",
    position: "relative",
    cursor: "pointer",
    transition: "0.3s",
  };

  const switchCircle = {
    position: "absolute",
    width: "20px",
    height: "20px",
    background: "white",
    borderRadius: "50%",
    top: "2px",
    left: editMode ? "24px" : "2px",
    transition: "0.3s",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  };

  const btn = {
    padding: "10px 18px",
    fontSize: "16px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s",
  };

  return (
    <header style={container}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <select
          onChange={(evt) => handleFont(evt.currentTarget.value)}
          defaultValue={styles.defaultFont}
          style={selectStyle}
        >
          {fonts.map((font) => (
            <option value={font} key={font}>
              {font}
            </option>
          ))}
        </select>

        <div style={switchContainer}>
          <input
            onChange={(evt) => setEditMode(evt.currentTarget.checked)}
            checked={editMode}
            id="editMode"
            type="checkbox"
            style={checkboxHidden}
          />
          <label htmlFor="editMode" style={switchLabel}>
            <span style={switchCircle}></span>
          </label>
        </div>

        <button style={btn} onClick={generate}>Generate</button>
      </div>
    </header>
  );
}
