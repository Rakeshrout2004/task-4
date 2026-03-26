import React, { useState } from "react";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    empId: "",
    feedback: ""
  });

  // Store only latest submission
  const [submittedData, setSubmittedData] = useState(null);

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Save only latest data
    setSubmittedData(formData);

    // Show success message
    setMessage("Form submitted successfully!");

    // Clear form
    setFormData({
      name: "",
      empId: "",
      feedback: ""
    });

    // Hide message after 3 seconds
    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>
          Employee Feedback Form
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Employee ID</label>
            <input
              type="text"
              name="empId"
              placeholder="Enter employee ID"
              value={formData.empId}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Your Feedback</label>
            <textarea
              name="feedback"
              placeholder="Write your feedback here"
              value={formData.feedback}
              onChange={handleChange}
              required
              style={styles.textarea}
            />
          </div>

          <button type="submit" style={styles.button}>
            Submit
          </button>
        </form>

        {message && (
          <p style={styles.success}>
            {message}
          </p>
        )}

        <h2 style={{ marginTop: "20px" }}>
          Submitted Data
        </h2>

        {submittedData && (
          <div style={styles.resultBox}>
            <p>
              <strong>Name:</strong> {submittedData.name}
            </p>
            <p>
              <strong>Employee ID:</strong> {submittedData.empId}
            </p>
            <p>
              <strong>Feedback:</strong> {submittedData.feedback}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  container: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "380px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },

  heading: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px"
  },

  field: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column"
  },

  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  textarea: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "80px"
  },

  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  success: {
    color: "green",
    marginTop: "10px",
    textAlign: "center",
    fontWeight: "bold"
  },

  resultBox: {
    marginTop: "10px",
    padding: "12px",
    backgroundColor: "#f4f6ff",
    borderRadius: "8px",
    border: "1px solid #ccc"
  }
};

export default FeedbackForm;