import { useState, useEffect, useEffectEvent } from "react";

function AutoSaveForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const saveFormData = useEffectEvent(() => {
    console.log("Auto-saving form data:", formData);
  });
  useEffect(() => {
    const interval = setInterval(() => {
      saveFormData();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Auto Save Form</h1>
      <form>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </form>
    </div>
  );
}

export default AutoSaveForm;
