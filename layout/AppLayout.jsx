import { Outlet } from "react-router";


export default function AppLayout() {
  return (
    <div>
        <header> AppHeader </header>
        <main>
            <Outlet />
        </main>
        <footer> AppFooter </footer>
    </div>
  )
}
