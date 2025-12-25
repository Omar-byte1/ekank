import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export const AppLayout = () => {
  const { profile, fullName } = useAuthStore();

  const dashboardPath = profile === "AGENT_GUICHET" ? "/agent" : "/dashboard";

  const displayName = fullName?.trim() || "Utilisateur eBank";
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((namePart) => namePart[0]?.toUpperCase() ?? "")
    .join("") || "EB";

  const profileLabel =
    profile === "AGENT_GUICHET" ? "Agent guichet" : "Client connecté";

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link
          to={dashboardPath}
          className="brand-badge"
          aria-label="Retour au tableau de bord"
        >
          eBank
        </Link>
        <div className="user-chip">
          <span className="user-chip__avatar" aria-hidden>{initials}</span>
          <div className="user-chip__info">
            <span className="user-chip__label">{profileLabel}</span>
            <strong className="user-chip__name">{displayName}</strong>
          </div>
        </div>
      </header>
      <div className="app-body">
        <nav className="sidebar">
          {profile === "CLIENT" && (
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  📊 Tableau de bord
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/transfer"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  💸 Nouveau virement
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/history"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  📄 Historique des transactions
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/account/security"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  🔒 Changer mot de passe
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/logout"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  🚪 Déconnexion
                </NavLink>
              </li>
            </ul>
          )}
          {profile === "AGENT_GUICHET" && (
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>
                <NavLink
                  to="/clients"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  👥 Liste des clients
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/clients/new"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  ➕ Ajouter un client
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/accounts/new"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  🏦 Ouvrir nouveau compte
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/account/security"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  🔒 Changer mot de passe
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/logout"
                  className={({ isActive }) =>
                    `sidebar-btn ${isActive ? "active" : ""}`
                  }
                >
                  🚪 Déconnexion
                </NavLink>
              </li>
            </ul>
          )}
        </nav>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
