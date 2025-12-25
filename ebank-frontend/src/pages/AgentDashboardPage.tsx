import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useNotification } from "../context/NotificationContext";
import { depositToAccount, withdrawFromAccount } from "../services/agent";
import { BankAccountResponse } from "../types/api";

const quickActions = [
  { label: "Ajouter un client", to: "/clients/new", description: "Creation du dossier client avec envoi automatique des identifiants." },
  { label: "Ouvrir un compte", to: "/accounts/new", description: "Associer un compte courant au client et generer le RIB." },
  { label: "Initier un virement", to: "/transfer", description: "Accompagner les clients pour leurs operations." }
];

const reminders = [
  "Verifiez l'identite et les justificatifs avant de creer un client.",
  "Informez les clients du delai de reception de leurs identifiants.",
  "Bloquez un compte en cas de fraude suspectee avant validation d'un virement."
];

export const AgentDashboardPage = () => {
  const { fullName } = useAuthStore();
  const { notify } = useNotification();
  const [cashForm, setCashForm] = useState({ accountRib: "", amount: "", reason: "", type: "DEPOSIT" as "DEPOSIT" | "WITHDRAW" });
  const [processing, setProcessing] = useState(false);
  const [lastOperation, setLastOperation] = useState<BankAccountResponse | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!cashForm.accountRib.trim() || !cashForm.amount) {
      notify("Le RIB et le montant sont requis", "error");
      return;
    }
    const numericAmount = Number(cashForm.amount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      notify("Merci de saisir un montant valide", "error");
      return;
    }
    const payload = {
      accountRib: cashForm.accountRib.trim(),
      amount: Number(numericAmount.toFixed(2)),
      reason: cashForm.reason.trim() || undefined
    };

    try {
      setProcessing(true);
      const response = cashForm.type === "DEPOSIT"
        ? await depositToAccount(payload)
        : await withdrawFromAccount(payload);
      setLastOperation(response);
      notify(
        cashForm.type === "DEPOSIT" ? "Depot effectue avec succes" : "Retrait effectue avec succes",
        "success"
      );
      setCashForm((prev) => ({ ...prev, amount: "", reason: "" }));
    } catch (error) {
      notify(String(error), "error");
    } finally {
      setProcessing(false);
    }
  };

  const formatCurrency = (value?: number) => {
    return new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(value ?? 0);
  };

  return (
    <section className="dashboard">
      <header className="dashboard__header">
        <div>
          <p>Bienvenue</p>
          <h2>{fullName || "Agent"}</h2>
        </div>
        <p>Centre de pilotage des ouvertures et operations.</p>
      </header>

      <div className="cards">
        {quickActions.map((action) => (
          <article key={action.to}>
            <p>{action.description}</p>
            <Link className="btn-primary" to={action.to}>
              {action.label}
            </Link>
          </article>
        ))}
      </div>

      <div className="cash-grid">
        <div className="operations">
          <h3>Rappels importants</h3>
          <ul className="reminder-list">
            {reminders.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="cash-panel">
          <div className="cash-panel__header">
            <div>
              <p>Operation de caisse</p>
              <strong>Depot / Retrait</strong>
            </div>
            <span className="badge">Guichet uniquement</span>
          </div>
          <form className="cash-form" onSubmit={handleSubmit}>
            <label>
              RIB du compte
              <input
                name="rib"
                value={cashForm.accountRib}
                onChange={(event) => setCashForm((prev) => ({ ...prev, accountRib: event.target.value }))}
                placeholder="Ex: 6726 6372 7632 7635"
              />
            </label>
            <div className="cash-form__row">
              <label>
                Montant (MAD)
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={cashForm.amount}
                  onChange={(event) => setCashForm((prev) => ({ ...prev, amount: event.target.value }))}
                  placeholder="1000"
                />
              </label>
              <label>
                Operation
                <select
                  value={cashForm.type}
                  onChange={(event) => setCashForm((prev) => ({ ...prev, type: event.target.value as "DEPOSIT" | "WITHDRAW" }))}
                >
                  <option value="DEPOSIT">Depot</option>
                  <option value="WITHDRAW">Retrait</option>
                </select>
              </label>
            </div>
            <label>
              Motif (optionnel)
              <textarea
                rows={3}
                value={cashForm.reason}
                onChange={(event) => setCashForm((prev) => ({ ...prev, reason: event.target.value }))}
                placeholder="Ex: Depot especes au guichet"
              />
            </label>
            <button type="submit" className="btn-primary" disabled={processing}>
              {processing ? "Traitement..." : cashForm.type === "DEPOSIT" ? "Valider le depot" : "Valider le retrait"}
            </button>
          </form>
          {lastOperation && (
            <div className="cash-receipt">
              <p>
                Solde du compte <strong>{lastOperation.rib}</strong> mis a jour.
              </p>
              <span>
                Nouveau solde: <strong>{formatCurrency(lastOperation.balance)}</strong>
              </span>
              <small>Client: {lastOperation.clientFullName}</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
