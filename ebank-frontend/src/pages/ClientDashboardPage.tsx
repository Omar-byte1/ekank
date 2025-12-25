import { useEffect, useMemo, useState } from "react";
import { useDashboard } from "../hooks/useDashboard";
import { fetchOperations } from "../services/client";
import { AccountOverview, OperationSummary } from "../types/api";
import { useNotification } from "../context/NotificationContext";

const MAD = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "MAD" });

const accountStatusLabel: Record<AccountOverview["status"], string> = {
  OUVERT: "Actif",
  BLOQUE: "Bloque",
  CLOTURE: "Cloture"
};

export const ClientDashboardPage = () => {
  const { loading, accounts, data, refresh } = useDashboard();
  const { notify } = useNotification();
  const [selectedAccountId, setSelectedAccountId] = useState<string>();
  const [operations, setOperations] = useState<OperationSummary[]>([]);
  const [opsLoading, setOpsLoading] = useState(false);

  useEffect(() => {
    if (accounts.length && !selectedAccountId) {
      setSelectedAccountId(accounts[0].accountId);
    }
  }, [accounts, selectedAccountId]);

  useEffect(() => {
    const loadOperations = async () => {
      if (!selectedAccountId) {
        setOperations([]);
        return;
      }
      try {
        setOpsLoading(true);
        const response = await fetchOperations(selectedAccountId, 0, 5);
        setOperations(response.operations);
      } catch (error) {
        notify(String(error), "error");
      } finally {
        setOpsLoading(false);
      }
    };
    void loadOperations();
  }, [notify, selectedAccountId]);

  const selectedAccount = useMemo(
    () => accounts.find((account) => account.accountId === selectedAccountId),
    [accounts, selectedAccountId]
  );

  const totalBalance = useMemo(
    () => accounts.reduce((total, account) => total + account.balance, 0),
    [accounts]
  );

  if (loading) {
    return <p>Chargement du tableau de bord...</p>;
  }

  if (!accounts.length) {
    return (
      <section>
        <h2>Bienvenue {data?.clientName}</h2>
        <p>Vous n'avez pas encore de compte ouvert. Contactez votre agence pour commencer.</p>
      </section>
    );
  }

  return (
    <section className="dashboard">
      <header className="dashboard__header">
        <div>
          <p>Bonjour</p>
          <h2>{data?.clientName}</h2>
        </div>
        <button type="button" onClick={() => refresh()}>
          Rafraichir
        </button>
      </header>

      <div className="cards">
        <article>
          <p>Solde total</p>
          <strong>{MAD.format(totalBalance)}</strong>
        </article>
        <article>
          <p>Comptes actifs</p>
          <strong>{accounts.length}</strong>
        </article>
        <article>
          <p>Compte selectionne</p>
          <strong>{selectedAccount?.rib ?? "-"}</strong>
        </article>
      </div>

      <div className="dashboard__body">
        <section className="account-list">
          <h3>Mes comptes</h3>
          <ul>
            {accounts.map((account) => (
              <li key={account.accountId}>
                <button
                  className={account.accountId === selectedAccountId ? "active" : ""}
                  onClick={() => setSelectedAccountId(account.accountId)}
                >
                  <span>{account.rib}</span>
                  <strong>{MAD.format(account.balance)}</strong>
                  <small>{accountStatusLabel[account.status]}</small>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="operations">
          <h3>Operations recentes</h3>
          {opsLoading && <p>Chargement des operations...</p>}
          {!opsLoading && !operations.length && <p>Aucune operation pour ce compte.</p>}
          {!opsLoading && operations.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Libelle</th>
                  <th>Type</th>
                  <th>Montant</th>
                </tr>
              </thead>
              <tbody>
                {operations.map((operation) => (
                  <tr key={operation.id}>
                    <td>{new Date(operation.date).toLocaleDateString()}</td>
                    <td>{operation.label}</td>
                    <td>{operation.type === "CREDIT" ? "Credit" : "Debit"}</td>
                    <td className={operation.type === "CREDIT" ? "text-success" : "text-error"}>
                      {operation.type === "CREDIT" ? "+" : "-"}
                      {MAD.format(operation.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </section>
  );
};
