import React, { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

// Messages are sent via the visitor's email app (no backend required).
const CONTACT_EMAIL = "sidhantnp@yahoo.com";

const fieldStyle = {
  marginBottom: "16px",
  "& .MuiOutlinedInput-root": {
    color: "white",
    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.4)" },
    "&:hover fieldset": { borderColor: "#EEA47F" },
    "&.Mui-focused fieldset": { borderColor: "#EEA47F" },
  },
  "& .MuiInputLabel-root": { color: "rgba(255, 255, 255, 0.7)" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#EEA47F" },
};

const buttonStyle = {
  backgroundColor: "#EEA47FFF",
  fontWeight: "bold",
  color: "black",
  "&:hover": {
    backgroundColor: "#EEA47FFF",
  },
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div style={{ textAlign: "center", padding: "5%" }}>
      <h2 style={{ marginBottom: "16px" }}>Contact Me</h2>
      <h3>Have a question or want to connect? Send me a message</h3>

      <Card
        sx={{
          backgroundColor: "#4E342E",
          maxWidth: 600,
          margin: "24px auto 0",
          ":hover": { boxShadow: 20 },
        }}
        elevation={12}
      >
        <CardContent sx={{ padding: "24px" }}>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              required
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              sx={fieldStyle}
            />
            <TextField
              fullWidth
              required
              type="email"
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              sx={fieldStyle}
            />
            <TextField
              fullWidth
              required
              multiline
              rows={5}
              label="Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              sx={fieldStyle}
            />
            <Button type="submit" variant="contained" sx={buttonStyle}>
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Contact;
