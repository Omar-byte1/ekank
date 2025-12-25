import { useEffect, useMemo, useState } from "react";
import { fetchDashboard, fetchOperations } from "../services/client";
import { AccountOverview, OperationSummary } from "../types/api";
import { useNotification } from "../context/NotificationContext";

const PAGE_SIZE = 10;

export const HistoryPage = () => {
  const { notify } = useNotification();
  const [accounts, setAccounts] = useState<AccountOverview[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
  const [operations, setOperations] = useState<OperationSummary[]>([]);
  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loadingAccounts, setLoadingAccounts] = useState(true);
  const [loadingOperations, setLoadingOperations] = useState(false);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        setLoadingAccounts(true);
        const dashboard = await fetchDashboard();
        setAccounts(dashboard.accounts);
        if (dashboard.accounts.length > 0) {
          setSelectedAccountId(dashboard.accounts[0].accountId);
        }
      } catch (error) {
        notify(String(error), "error");
      } finally {
        setLoadingAccounts(false);
      }
    };

    loadAccounts();
  }, [notify]);

  useEffect(() => {
    const loadOperations = async () => {
      if (!selectedAccountId) {
        setOperations([]);
        setTotalElements(0);
        return;
      }
      try {
        setLoadingOperations(true);
        const response = await fetchOperations(selectedAccountId, page, PAGE_SIZE);
        setOperations(response.operations);
        setTotalElements(response.totalElements);
      } catch (error) {
        notify(String(error), "error");
      } finally {
        setLoadingOperations(false);
      }
    };

    loadOperations();
  }, [selectedAccountId, page, notify]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(totalElements / PAGE_SIZE));
  }, [totalElements]);

  const selectedAccount = accounts.find((account) => account.accountId === selectedAccountId);

  const formatAmount = (amount: number, type: OperationSummary["type"]) => {
    const formatted = new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD"
    }).format(amount);
    return type === "DEBIT" ? `- ${formatted}` : `+ ${formatted}`;
  };

  return (
    <section className="history-page">
      <header className="history-header">
        <div>
          <p>Historique des transactions</p>
          <h2>{selectedAccount ? selectedAccount.rib : "Aucun compte"}</h2>
        </div>
        <div className="history-filters">
          <label>
            Compte bancaire
            <select
              value={selectedAccountId ?? ""}
              onChange={(event) => {
                setSelectedAccountId(event.target.value || null);
                setPage(0);
              }}
              disabled={loadingAccounts || accounts.length === 0}
            >
              {accounts.length === 0 && <option value="">Aucun compte disponible</option>}
              {accounts.map((account) => (
                <option key={account.accountId} value={account.accountId}>
                  {account.rib}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      {loadingOperations ? (
        <p className="history-empty">Chargement des operations...</p>
      ) : operations.length === 0 ? (
        <p className="history-empty">Aucune operation pour ce compte.</p>
      ) : (
        <ul className="history-list">
          {operations.map((operation) => (
            <li
              key={operation.id}
              className={operation.type === "DEBIT" ? "history-item debit" : "history-item credit"}
            >
              <div>
                <span className="history-label">{operation.label}</span>
                <small>{new Date(operation.date).toLocaleString("fr-FR")}</small>
              </div>
              <strong>{formatAmount(operation.amount, operation.type)}</strong>
            </li>
          ))}
        </ul>
      )}

      {operations.length > 0 && (
        <div className="history-pagination">
          <button type="button" disabled={page === 0} onClick={() => setPage((prev) => Math.max(0, prev - 1))}>
            Page precedente
          </button>
          <span>
            Page {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((prev) => (prev + 1 < totalPages ? prev + 1 : prev))}
          >
            Page suivante
          </button>
        </div>
      )}
    </section>
  );
};
