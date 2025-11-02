import { createBrowserRouter } from "react-router-dom";
import SingIn  from "../Components/SignIn/SingIn";
import ApplicantUploadPage from "../Pages/ApplicantUploadPage";
import { Mainpage } from "../Pages/Mainpage";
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
    path: "/signin",
    element: <SingIn></SingIn>,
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
