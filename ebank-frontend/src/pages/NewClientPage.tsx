import { ChangeEvent, FormEvent, useState } from "react";
import { createClient } from "../services/agent";
import { useNotification } from "../context/NotificationContext";

const initialForm = {
  firstName: "",
  lastName: "",
  identityNumber: "",
  birthDate: "",
  postalAddress: "",
  email: ""
};

export const NewClientPage = () => {
  const { notify } = useNotification();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [generatedLogin, setGeneratedLogin] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (Object.values(form).some((value) => !value)) {
      notify("Tous les champs sont requis", "error");
      return;
    }
    try {
      setLoading(true);
      const response = await createClient(form);
      setGeneratedLogin(response.generatedLogin);
      notify("Client cree avec succes", "success");
      setForm(initialForm);
    } catch (error) {
      notify(String(error), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <div className="form-card">
        <h2>Enregistrer un nouveau client</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Nom
            <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Dupont" />
          </label>
          <label>
            Prenom
            <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Sara" />
          </label>
          <label>
            Numero d'identite
            <input
              name="identityNumber"
              value={form.identityNumber}
              onChange={handleChange}
              placeholder="CNI"
            />
          </label>
          <label>
            Date de naissance
            <input type="date" name="birthDate" value={form.birthDate} onChange={handleChange} />
          </label>
          <label className="full">
            Adresse postale
            <input name="postalAddress" value={form.postalAddress} onChange={handleChange} placeholder="Adresse" />
          </label>
          <label className="full">
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="client@domaine.com" />
          </label>
          <div className="full">
            <button type="submit" disabled={loading}>
              {loading ? "Creation..." : "Enregistrer"}
            </button>
          </div>
        </form>
        {generatedLogin && (
          <div className="hint">
            Identifiant genere: <strong>{generatedLogin}</strong>
          </div>
        )}
      </div>
    </section>
  );
};
