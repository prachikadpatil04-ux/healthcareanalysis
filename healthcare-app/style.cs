.row {
  display: flex;
  gap: 15px;   /* space between name & email */
  margin-bottom: 15px;
}

.row input {
  flex: 1;
}

/* MAIN FIX */
input, textarea {
  padding: 14px 16px;   /* 👈 more inner space */
  margin: 8px 0;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 14px;
}

/* Add focus effect (looks professional) */
input:focus, textarea:focus {
  border-color: #667eea;
  outline: none;
  box-shadow: 0 0 5px rgba(102,126,234,0.5);
}