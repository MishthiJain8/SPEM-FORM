import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "", email: "", role: "", businessType: "",
    product: "", records: "", loss: "", tracking: "", useful: "", consent: ""
  });

  const handleChange = (e) => {
    // This captures both text inputs and radio button selections
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Response recorded successfully!");
  };

  // FIXED RADIO COMPONENT
  const RadioOption = ({ name, value, label }) => (
    <label style={styles.radioLabel}>
      <input 
        type="radio" 
        name={name} 
        value={value} 
        // This 'checked' property ensures the toggle actually moves/updates
        checked={formData[name] === value} 
        onChange={handleChange} 
        style={styles.radioInput}
        required={name === "consent" || name === "name" || name === "email"}
      />
      <span style={styles.radioText}>{label}</span>
    </label>
  );

  return (
    <div style={styles.pageBackground}>
      <div style={styles.formContainer}>
        <div style={styles.headerDecoration}></div>
        
        {/* Title Card */}
        <div style={styles.card}>
          <h1 style={styles.title}>Sales & Stock Analyzer</h1>
          <p style={styles.description}>Academic Survey regarding business planning.</p>
          <hr style={styles.divider} />
          <p style={styles.requiredNote}>* Indicates required question</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* SECTION 1 */}
          <h3 style={styles.sectionHeader}>Section 1: Basic Details</h3>
          <div style={styles.card}>
            <label style={styles.label}>Full Name <span style={styles.required}>*</span></label>
            <input style={styles.input} name="name" placeholder="Your answer" required onChange={handleChange} />
          </div>

          <div style={styles.card}>
            <label style={styles.label}>Email ID <span style={styles.required}>*</span></label>
            <input style={styles.input} name="email" type="email" placeholder="Your answer" required onChange={handleChange} />
          </div>

          <div style={styles.card}>
            <label style={styles.label}>Your Role</label>
            <div style={styles.radioGroup}>
              {["Business Owner", "Manager / Employee", "Startup Founder", "Student", "Other"].map(opt => (
                <RadioOption key={opt} name="role" value={opt} label={opt} />
              ))}
            </div>
          </div>

          {/* SECTION 2 */}
          <h3 style={styles.sectionHeader}>Section 2: Business & Sales Info</h3>
          <div style={styles.card}>
            <label style={styles.label}>Type of Business / Organization</label>
            <div style={styles.radioGroup}>
              {["Startup", "Small Business", "Medium / Large Business", "Individual Seller", "Not Applicable (Student)"].map(opt => (
                <RadioOption key={opt} name="businessType" value={opt} label={opt} />
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <label style={styles.label}>What do you sell or deal with?</label>
            <input style={styles.input} name="product" placeholder="Your answer" onChange={handleChange} />
          </div>

          <div style={styles.card}>
            <label style={styles.label}>Do you maintain past sales or stock records?</label>
            <div style={styles.radioGroup}>
              {["Yes", "No", "Partially"].map(opt => (
                <RadioOption key={opt} name="records" value={opt} label={opt} />
              ))}
            </div>
          </div>

          {/* SECTION 3 */}
          <h3 style={styles.sectionHeader}>Section 3: Sales & Stock Challenges</h3>
          <div style={styles.card}>
            <label style={styles.label}>Have you faced loss due to poor sales or stock planning?</label>
            <div style={styles.radioGroup}>
              {["Yes", "No", "Sometimes"].map(opt => (
                <RadioOption key={opt} name="loss" value={opt} label={opt} />
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <label style={styles.label}>How do you currently track sales or stock?</label>
            <div style={styles.radioGroup}>
              {["Excel / Sheets", "Software", "Manual", "Not tracked"].map(opt => (
                <RadioOption key={opt} name="tracking" value={opt} label={opt} />
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <label style={styles.label}>Would a tool that predicts future sales and profit be useful?</label>
            <div style={styles.radioGroup}>
              {["Yes", "Maybe", "No"].map(opt => (
                <RadioOption key={opt} name="useful" value={opt} label={opt} />
              ))}
            </div>
          </div>

          {/* SECTION 4 */}
          <h3 style={styles.sectionHeader}>Section 4: Consent</h3>
          <div style={styles.card}>
            <label style={styles.label}>Do you agree that your response can be used for academic project analysis? <span style={styles.required}>*</span></label>
            <RadioOption name="consent" value="Yes" label="Yes" />
          </div>

          <div style={styles.footerAction}>
            <button type="submit" style={styles.submitBtn}>Submit</button>
            <span style={styles.clearForm} onClick={() => window.location.reload()}>Clear form</span>
          </div>
        </form>

        <p style={styles.finePrint}>Never submit passwords through Google Forms.</p>
      </div>
    </div>
  );
}

const styles = {
  pageBackground: { backgroundColor: "#f0ebf8", minHeight: "100vh", padding: "12px", fontFamily: "'Google Sans', Roboto, Arial, sans-serif" },
  formContainer: { maxWidth: "640px", margin: "0 auto" },
  headerDecoration: { height: "10px", backgroundColor: "#673ab7", borderTopLeftRadius: "8px", borderTopRightRadius: "8px" },
  card: { backgroundColor: "#fff", padding: "24px", borderRadius: "8px", marginBottom: "12px", border: "1px solid #dadce0" },
  sectionHeader: { fontSize: "20px", fontWeight: "500", margin: "24px 0 12px 4px", color: "#202124" },
  title: { fontSize: "32px", fontWeight: "400", margin: "0 0 8px 0" },
  description: { fontSize: "14px", color: "#202124", marginBottom: "12px" },
  divider: { border: "none", borderTop: "1px solid #dadce0", margin: "16px 0" },
  requiredNote: { color: "#d93025", fontSize: "14px" },
  label: { display: "block", fontSize: "16px", marginBottom: "16px", color: "#202124" },
  required: { color: "#d93025" },
  input: { 
    width: "100%", 
    border: "none", 
    borderBottom: "1px solid #dadce0", 
    padding: "8px 0", 
    fontSize: "14px", 
    outline: "none", 
    background: "transparent",
    focus: { borderBottom: "2px solid #673ab7" } // In a real app, use CSS for :focus
  },
  radioGroup: { display: "flex", flexDirection: "column", gap: "16px" },
  radioLabel: { display: "flex", alignItems: "center", cursor: "pointer", fontSize: "14px", color: "#202124" },
  radioInput: { 
    marginRight: "12px", 
    width: "20px", 
    height: "20px", 
    accentColor: "#673ab7", // This makes the inner circle purple
    cursor: "pointer" 
  },
  footerAction: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" },
  submitBtn: { backgroundColor: "#673ab7", color: "white", border: "none", padding: "10px 24px", borderRadius: "4px", cursor: "pointer", fontWeight: "500", fontSize: "14px" },
  clearForm: { color: "#673ab7", fontSize: "14px", cursor: "pointer", fontWeight: "500" },
  finePrint: { textAlign: "center", fontSize: "11px", color: "#70757a", marginTop: "24px" }
};

export default App;