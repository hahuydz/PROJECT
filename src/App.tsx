import React from "react";
import { RouterProvider } from "react-router-dom";
import { routers } from "./routes/router";

function App() {
  return <RouterProvider router={routers} />;
}

export default App;