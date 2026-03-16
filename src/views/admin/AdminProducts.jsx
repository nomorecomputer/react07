import { useState, useEffect, useRef } from "react";

import { Modal } from "bootstrap";
// import axios from "axios";
// import { getCookie, deleteCookie } from "./utility";
import { getCookie, deleteCookie } from "../../utility";
import "../../App.css";

// import Login from "./views/Login";
import { API_PATH, api, COOKIE_NAME } from "../../utilities/setToken";
import Pagination from "../../components/Pagination";
import ProductModal from "../../components/ProductModal.jsx";
import { CircularProgress } from "react-loader-spinner";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { createAsyncMessage } from "../../slice/messageSlice.js";
import useMessage from "../../hooks/useMessage.js";

// export const API_PATH = import.meta.env.VITE_API_PATH;
// export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE });
// export const COOKIE_NAME = import.meta.env.VITE_COOKIE_NAME;
const INITIAL_PRODUCT = {
  id: "",
  title: "",
  category: "",
  origin_price: "",
  price: "",
  unit: "",
  description: "",
  content: "",
  is_enabled: "",
  imageUrl: "",
  imagesUrl: [],
  rating: "",
};

function AdminProducts() {
  //   const [isAuth, setIsAuth] = useState(false);

  const [products, setProducts] = useState([]);
  const [tempProduct, setTempProduct] = useState(INITIAL_PRODUCT);
  const productModalRef = useRef(null);
  const [modelMode, setModalMode] = useState("");
  const [pagination, setPagination] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showError } = useMessage();

  const getProducts = async (page = 1) => {
    try {
      setIsLoading(true);
      const response = await api.get(
        `/api${API_PATH}/admin/products?page=${page}`,
      );
      setProducts(Object.values(response.data.products));
      setPagination(response.data.pagination);
    } catch (error) {
      dispatch(createAsyncMessage(error.response.data));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    productModalRef.current = new Modal("#productModal", {
      keyboard: false,
      // backdrop: "static",
    });
    document
      .querySelector("#productModal")
      .addEventListener("hide.bs.modal", () => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });
    // *************************
    const token = getCookie(COOKIE_NAME);

    if (token === null) {
      showError("不存在合法token");
      navigate("/Login");
    } else {
      api.defaults.headers.common["Authorization"] = token;
      const checkAuthentication = async () => {
        try {
          await api.post(`/api/user/check`);
          getProducts();
        } catch (error) {
          deleteCookie(COOKIE_NAME); //該cookie已經失效
          // dispatch(createAsyncMessage(error.response.data));
          showError(
            "Token已經失效",
            "Token已經失效，請重新登入 " + error.response.data.message,
          );
          navigate("/Login");
        }
      };
      checkAuthentication();
    }
    // *************************

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const openModal = (product, mode) => {
    setModalMode(mode);
    productModalRef.current.show();
    setTempProduct(() => ({ ...INITIAL_PRODUCT, ...product }));
  };

  return (
    <>
      {isLoading ? (
        <div className="d-flex justify-content-center">
          <h3>載入產品資料中...&nbsp;</h3>
          <CircularProgress color="#4fa94d" width={36} height={36} />
        </div>
      ) : (
        <div>
          <div className="container">
            <div className="text-end mt-4">
              <button
                className="btn btn-primary"
                onClick={() => openModal(INITIAL_PRODUCT, "create")}
              >
                建立新的產品
              </button>
            </div>
            <table className="table mt-4">
              <thead>
                <tr>
                  <th width="120">分類</th>
                  <th>產品名稱</th>
                  <th width="120">原價</th>
                  <th width="120">售價</th>
                  <th width="100">是否啟用</th>
                  <th width="120">編輯</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.category}</td>
                    <td>{product.title}</td>
                    <td className="text-end">{product.origin_price}</td>
                    <td className="text-end">{product.price}</td>
                    <td>
                      <span
                        className={
                          product.is_enabled ? "text-success" : "text-danger"
                        }
                      >
                        {product.is_enabled ? "啟用" : "未啟用"}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => openModal(product, "edit")}
                        >
                          編輯
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => openModal(product, "delete")}
                        >
                          刪除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination pagination={pagination} onChangePage={getProducts} />
          </div>
        </div>
      )}

      <ProductModal
        productModalRef={productModalRef}
        modelMode={modelMode}
        tempProduct={tempProduct}
        setTempProduct={setTempProduct}
        getProducts={getProducts}
      />
    </>
  );
}

export default AdminProducts;
