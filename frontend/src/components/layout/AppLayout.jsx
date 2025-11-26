// import { Outlet } from "react-router-dom";
// import "./AppLayout.css";

// const AppLayout = () => {
//   return (
//     <div className="appLayout container">
//       <header className="appHeader">
//         <h1>My Todo App</h1>
//       </header>
//       <main className="mainContent">
//         <Outlet /> {/* This renders the current page */}
//       </main>
//     </div>
//   );
// };

// export default AppLayout;

import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./AppLayout.css";

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div>
      <header>
        <h1>Task App</h1>

        {user && (
          <div>
            <span>Hello, {user.firstName}</span>
            <button onClick={logout}>Logout</button>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
