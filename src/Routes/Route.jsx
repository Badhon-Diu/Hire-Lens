import { createBrowserRouter } from "react-router-dom";
import Dashboard from "../Components/Dashboard/Dashboard";
import SingIn from "../Components/SignIn/SingIn";
import ApplicantUploadPage from "../Pages/ApplicantUploadPage";
import { Mainpage } from "../Pages/Mainpage";
import ProfileCard from "../Pages/Profile/ProfilePage";
import SignUp from "../Pages/SignUp";
import { PrivateRoutes } from "../PrivateRoute/PrivateRoute";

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
    element: (
      <PrivateRoutes>
        {" "}
        <ProfileCard></ProfileCard>
      </PrivateRoutes>
    ),
  },
  {
    path: "/signin",
    element: <SingIn></SingIn>,
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoutes>
        {" "}
        <Dashboard></Dashboard>
      </PrivateRoutes>
    ),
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
