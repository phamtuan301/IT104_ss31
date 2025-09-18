import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ListPost from "./pages/ListPost";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,      
    children: [
      {
        path: "list-post",
        element: <ListPost />,
      },
    ],
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
