import { ChangeEvent, FormEvent, useState } from "react";
import { submitTransfer } from "../services/client";
import { useDashboard } from "../hooks/useDashboard";
import { useNotification } from "../context/NotificationContext";

const initialState = {
  sourceAccountId: "",
  destinationRib: "",
  amount: "",
  reason: ""
};

export const TransferPage = () => {
  const { accounts } = useDashboard();
  const { notify } = useNotification();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.sourceAccountId || !form.destinationRib || !form.amount) {
      notify("Merci de renseigner les champs obligatoires", "error");
      return;
    }
    const amountValue = Number(form.amount);
    if (Number.isNaN(amountValue) || amountValue <= 0) {
      notify("Montant invalide", "error");
      return;
    }
    try {
      setLoading(true);
      await submitTransfer({
        sourceAccountId: form.sourceAccountId,
        destinationRib: form.destinationRib,
        amount: amountValue,
        reason: form.reason
      });
      notify("Virement initie", "success");
      setForm(initialState);
    } catch (error) {
      notify(String(error), "error");
    } finally {
      setLoading(false);
    }
  };

  if (!accounts.length) {
    return (
      <section className="form-page">
        <div className="form-card">
          <h2>Virement</h2>
          <p>Vous devez disposer d'au moins un compte pour effectuer un virement.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <h2>Nouveau virement</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label className="full">
            Compte source
            <select name="sourceAccountId" value={form.sourceAccountId} onChange={handleChange}>
              <option value="">Selectionner un compte</option>
              {accounts.map((account) => (
                <option key={account.accountId} value={account.accountId}>
                  {account.rib}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            RIB destinataire
            <input name="destinationRib" value={form.destinationRib} onChange={handleChange} placeholder="RIB" />
          </label>
          <label>
            Montant (MAD)
            <input name="amount" value={form.amount} onChange={handleChange} placeholder="0.00" />
          </label>
          <label className="full">
            Motif
            <textarea name="reason" value={form.reason} onChange={handleChange} rows={3} placeholder="Description" />
          </label>
          <div className="full">
            <button type="submit" disabled={loading}>
              {loading ? "Traitement..." : "Envoyer"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
