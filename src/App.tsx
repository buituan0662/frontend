
import { RouterProvider } from "react-router-dom";
import { useAppSelector } from "@/redux/hooks";
import { router } from "./router";

import "react-toastify/dist/ReactToastify.css";
import "./styles/app.module.scss";
import Loading from "./components/share/loading";

export default function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
