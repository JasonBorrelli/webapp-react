import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import { ToastContainer } from "react-toastify";
import { Bounce } from "react-toastify";



export default function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
        <AppHeader/>
        <ToastContainer  position="top-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}/>
        <main className="flex-grow-1">
            <Outlet />
        </main>
        <AppFooter />
    </div>
  )
}
