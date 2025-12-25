import { useCallback, useEffect, useMemo, useState } from "react";
import { useNotification } from "../context/NotificationContext";
import { fetchClientById, fetchClients } from "../services/agent";
import { ClientResponse } from "../types/api";

export const ClientDirectoryPage = () => {
  const { notify } = useNotification();
  const [clients, setClients] = useState<ClientResponse[]>([]);
  const [selectedClient, setSelectedClient] = useState<ClientResponse | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [query, setQuery] = useState("");

  const safeDate = useCallback((value: string) => {
    try {
      return new Date(value).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      });
    } catch (error) {
      return value;
    }
  }, []);

  const loadDetails = useCallback(
    async (clientId: string) => {
      try {
        setLoadingDetails(true);
        const detail = await fetchClientById(clientId);
        setSelectedClient(detail);
      } catch (error) {
        notify(String(error), "error");
      } finally {
        setLoadingDetails(false);
      }
    },
    [notify]
  );

  useEffect(() => {
    const loadClients = async () => {
      try {
        setLoadingList(true);
        const data = await fetchClients();
        setClients(data);
        if (data.length > 0) {
          loadDetails(data[0].id);
        } else {
          setSelectedClient(null);
        }
      } catch (error) {
        notify(String(error), "error");
      } finally {
        setLoadingList(false);
      }
    };

    loadClients();
  }, [loadDetails, notify]);

  const clientCountLabel = useMemo(() => {
    if (loadingList) {
      return "Chargement...";
    }
    if (!clients.length) {
      return "Aucun client";
    }
    return `${clients.length} client${clients.length > 1 ? "s" : ""}`;
  }, [clients.length, loadingList]);

  const filteredClients = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) {
      return clients;
    }
    return clients.filter((client) => {
      const haystack = `${client.firstName} ${client.lastName} ${client.identityNumber}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [clients, query]);

  const hasQuery = query.trim().length > 0;

  return (
    <section className="client-directory">
      <div className="client-directory__panel">
        <header>
          <div>
            <p>Portefeuille clients</p>
            <strong>{clientCountLabel}</strong>
          </div>
          <span className="client-directory__badge">Acces agent uniquement</span>
        </header>
        <div className="client-directory__search">
          <input
            type="search"
            placeholder="Rechercher (nom, prenom ou CNI)"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Rechercher un client"
          />
        </div>
        {loadingList ? (
          <p className="client-directory__empty">Chargement de la liste...</p>
        ) : clients.length === 0 ? (
          <p className="client-directory__empty">Aucun client enregistre pour le moment.</p>
        ) : filteredClients.length === 0 ? (
          <p className="client-directory__empty">
            {hasQuery ? "Aucun resultat ne correspond a votre recherche." : "Aucun client disponible."}
          </p>
        ) : (
          <ul>
            {filteredClients.map((client) => (
              <li key={client.id}>
                <button
                  type="button"
                  className={selectedClient?.id === client.id ? "client-directory__item active" : "client-directory__item"}
                  onClick={() => loadDetails(client.id)}
                  disabled={loadingDetails && selectedClient?.id === client.id}
                >
                  <div>
                    <strong>{client.lastName.toUpperCase()}</strong>
                    <span>{client.firstName}</span>
                  </div>
                  <small>N° {client.identityNumber}</small>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="client-directory__details">
        {!selectedClient ? (
          <div className="client-directory__placeholder">
            <p>Choisissez un client pour afficher ses informations detaillees.</p>
          </div>
        ) : (
          <article className="client-card">
            <header>
              <div>
                <h2>
                  {selectedClient.firstName} {selectedClient.lastName}
                </h2>
                <p>Identifiant national: {selectedClient.identityNumber}</p>
              </div>
              <div className="client-card__login">
                <span>Identifiant de connexion</span>
                <strong>{selectedClient.generatedLogin}</strong>
              </div>
            </header>
            <div className="client-card__grid">
              <div>
                <span>Date de naissance</span>
                <strong>{safeDate(selectedClient.birthDate)}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{selectedClient.email}</strong>
              </div>
              <div>
                <span>Adresse postale</span>
                <strong>{selectedClient.postalAddress}</strong>
              </div>
            </div>
            {loadingDetails && <p className="client-directory__loading">Actualisation des informations...</p>}
          </article>
        )}
      </div>
    </section>
  );
};
