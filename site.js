 document.getElementById("contact-form").addEventListener("submit", async function (e) {
    e.preventDefault();
  
    const formData = {
      name: this.name.value,
      email: this.email.value,
      message: this.message.value
    };
  
    const res = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
  
    const result = await res.json();
 document.getElementById("form-response").innerText = result.message;
    this.reset();
  });