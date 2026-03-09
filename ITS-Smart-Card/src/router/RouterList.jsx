import Dashboard from "../pages/Dashboard";
import UsersCard from "../pages/cards/UsersCard";
import User from "../pages/familymembers/User";
import ParentProfile from "../pages/profile/ParentProfile";

const RouterList = [
  { path: "dashboard", element: <Dashboard /> },
  { path: "user-cards", element: <UsersCard /> },
  { path: "family-members", element: <User /> },
  { path: "profile", element: <ParentProfile /> },
//   { path: "dashboard/new-card", element: <AddNewAddress /> },
//   { path: "login", element: <Login /> },
];



export default RouterList;
