import Dashboard from "../screen/Dashboard";


export const routeParams = "/newcard/";




export default [
   {
     element: Dashboard,
     path: `${routeParams}dashboard`,
     //permission: RoutePermission?.PLATFORM_ADMIN,
     exact: true
   },

]