import { useState } from "react";

export default function Content({ styles, editMode, contentRef }) {
  const [fullName, setFullName] = useState("Ne`matov Jumaboy");
  const [address, setAddress] = useState(
    "Uzbekistan, Fergana, Qo`shtepa tumani, Sadaf-41"
  );
  const [birthday, setBirthday] = useState("27.02.2004");
  const [tel, setTel] = useState("+998 (50) 107-76-60");
  const [email, setEmail] = useState("jumaboynematov280@gmail.com");

  const labelStyle = {
    fontWeight: "600",
    fontSize: "18px",
    width: "120px",
  };

  const valueTextStyle = {
    fontSize: "18px",
    color: "#333",
    margin: 0,
  };

  const infoRow = {
    display: "flex",
    alignItems: "center",
    background: "#f9f9f9",
    padding: "12px 16px",
    borderRadius: "10px",
    marginBottom: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  };

  const inputStyle = {
    display: "block",
    marginBottom: "12px",
    width: "350px",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  return (
    <div
      ref={contentRef}
      style={{
        maxWidth: "500px",
        margin: "20px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "14px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        fontFamily: styles.defaultFont,
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
          color: "#222",
          textAlign: "center",
        }}
      >
        {fullName}
      </h1>


      {editMode ? (
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={inputStyle}
        />
      ) : (
        <div style={infoRow}>
          <span style={labelStyle}>Name:</span>
          <p style={valueTextStyle}>{fullName}</p>
        </div>
      )}


      {editMode ? (
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ ...inputStyle, height: "70px" }}
        />
      ) : (
        <div style={infoRow}>
          <span style={labelStyle}>Address:</span>
          <p style={valueTextStyle}>{address}</p>
        </div>
      )}

      {editMode ? (
        <input
          type="text"
          value={birthday}
          onChange={(e) => setBirthday(e.target.value)}
          style={inputStyle}
        />
      ) : (
        <div style={infoRow}>
          <span style={labelStyle}>Birthday:</span>
          <p style={valueTextStyle}>{birthday}</p>
        </div>
      )}
      {editMode ? (
        <input
          type="text"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
          style={inputStyle}
        />
      ) : (
        <div style={infoRow}>
          <span style={labelStyle}>Tel:</span>
          <p style={valueTextStyle}>{tel}</p>
        </div>
      )}

      {editMode ? (
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
      ) : (
        <div style={infoRow}>
          <span style={labelStyle}>Email:</span>
          <p style={valueTextStyle}>
            <a href={`mailto:${email}`} style={{ color: "#0073e6" }}>
              {email}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
