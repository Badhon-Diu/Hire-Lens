import { createBrowserRouter } from "react-router-dom";
import SingIn  from "../Components/SignIn/SingIn";
import ApplicantUploadPage from "../Pages/ApplicantUploadPage";
import { Mainpage } from "../Pages/Mainpage";
import SignUp from "../Pages/SignUp";
import { PrivateRoutes } from "../PrivateRoute/PrivateRoute";
import Dashboard from "../Components/Dashboard/Dashboard";
import ProfileCard from "../Pages/Profile/ProfilePage";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <Mainpage></Mainpage>,
  },
  {
    path: "/signup",
    element: <SignUp></SignUp>,
  },
  {
    path: "/profile",
    element: <ProfileCard></ProfileCard>,
  },
  {
    path: "/signin",
    element: <SingIn></SingIn>,
  },
  {
    path: "/dashboard",
    element: <Dashboard></Dashboard>,
  },
  {
    path: "/demo",
    element: (
      <PrivateRoutes>
        <ApplicantUploadPage></ApplicantUploadPage>
      </PrivateRoutes>
    ),
  },
]);

export { router };
