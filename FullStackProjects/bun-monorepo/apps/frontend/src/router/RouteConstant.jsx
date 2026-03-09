import { projectName } from "../lib/Constant";
import Dashboard from "../pages/dashboard/Dashboard";
import User from "../pages/users/User";

export const routeParams = projectName;

export default [
   {
     element: Dashboard,
     path: `${routeParams}dashboard`,
     exact: true
   },
   {
      element: User,
      path: `${routeParams}users`,
      exact: true
   }
]