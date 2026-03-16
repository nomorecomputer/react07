import { useEffect } from "react";
import { Link, Outlet } from "react-router";
// import { useCartCount } from "../CartCountContext";

function AdminLayout() {
  // const navigate = useNavigate();
  // const { cartCount } = useCartCount();

  useEffect(() => {
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        // 1. 移除所有 nav-link 的 active 類別
        navLinks.forEach((l) => l.classList.remove("active"));

        // 2. 為當前被點擊的連結加上 active 類別
        this.classList.add("active");
      });
    });
  }, []);
  return (
    <>
      <div
        style={{
          position: "fixed",
          width: "100%",
          top: 0,
          zIndex: 1000,
          backgroundColor: "white",
        }}
      >
        <ul className="nav d-flex flex ms-5 mt-3 ">
          <li className="nav-item">
            <Link className="nav-link " aria-current="page" to="/admin/product">
              後台產品列表
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link " aria-current="page" to="/admin/order">
              後台訂單列表
            </Link>
          </li>
          <li className="nav-item ms-5">
            <Link className="nav-link " aria-current="page" to="/">
              回前台
            </Link>
          </li>
        </ul>
      </div>
      <div style={{ marginTop: "60px" }}>
        <Outlet />
      </div>
      <footer className="py-4 text-center">
        <p>© 2025 React 第七堂主線作業</p>
      </footer>
    </>
  );
}

export default AdminLayout;
