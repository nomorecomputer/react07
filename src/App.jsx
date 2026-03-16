import { Outlet, RouterProvider } from "react-router";
import { Router } from "react-router";
import { myRouter } from "./router";

import { CartCountProvider } from "./CartCountContext";
import MessageToast from "./components/MessageToast";

function App() {
  return (
    <>
      <MessageToast />
      <CartCountProvider>
        <RouterProvider router={myRouter} />
      </CartCountProvider>
    </>
  );
}

export default App;
