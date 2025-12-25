import { ChangeEvent, FormEvent, useState } from "react";
import { createAccount } from "../services/agent";
import { useNotification } from "../context/NotificationContext";

const initialState = {
  rib: "",
  clientIdentityNumber: ""
};

export const NewAccountPage = () => {
  const { notify } = useNotification();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.rib || !form.clientIdentityNumber) {
      notify("Tous les champs sont requis", "error");
      return;
    }
    try {
      setLoading(true);
      await createAccount(form);
      notify("Compte cree", "success");
      setForm(initialState);
    } catch (error) {
      notify(String(error), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <div className="form-card">
        <h2>Ouvrir un compte</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label className="full">
            RIB
            <input name="rib" value={form.rib} onChange={handleChange} placeholder="RIB genere" />
          </label>
          <label className="full">
            Numero d'identite client
            <input
              name="clientIdentityNumber"
              value={form.clientIdentityNumber}
              onChange={handleChange}
              placeholder="CNI client"
            />
          </label>
          <div className="full">
            <button type="submit" disabled={loading}>
              {loading ? "Enregistrement..." : "Creer"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
