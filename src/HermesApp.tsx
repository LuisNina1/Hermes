import { RouterProvider } from "react-router"
import { appRouter } from "./app.router"

export const HermesApp = () => {
  return <RouterProvider router={appRouter}></RouterProvider>

}


