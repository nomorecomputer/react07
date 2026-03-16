import { useEffect, useState } from "react";
import { taiwanCurrency } from "../../utilities/dataTransform";
import { deleteCookie, getCookie, toTaiwanDateTime } from "../../utility";
import { api, API_PATH, COOKIE_NAME } from "../../utilities/setToken";
import { CircularProgress } from "react-loader-spinner";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { createAsyncMessage } from "../../slice/messageSlice";
import useMessage from "../../hooks/useMessage";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showError } = useMessage();

  const getOrders = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`/api${API_PATH}/admin/orders`);
      setOrders(Object.values(response.data.orders));
    } catch (error) {
      dispatch(createAsyncMessage(error.response.data));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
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
          // setIsAuth(true);
          getOrders();
        } catch (error) {
          deleteCookie(COOKIE_NAME); //該cookie已經失效
          dispatch(createAsyncMessage(error.response.data));
          navigate("/Login");
        }
      };
      checkAuthentication();
    }
    // *************************
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);
  const deleteOrder = async (orderid = null) => {
    try {
      setIsLoading(true);
      const response = await api.delete(
        `/api${API_PATH}/admin/${orderid ? `order/${orderid}` : "orders/all"}`,
      );
      // console.dir(response);
      dispatch(createAsyncMessage(response.data));
      getOrders();
      // setOrders(Object.values(response.data.orders));
    } catch (error) {
      // alert("刪除訂單失敗: " + error.response.message);
      dispatch(createAsyncMessage(error.response.data));
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      {isLoading ? (
        <div className="d-flex justify-content-center">
          <h3>載入訂單資料中...&nbsp;</h3>
          <CircularProgress color="#4fa94d" width={36} height={36} />
        </div>
      ) : (
        <div className="mx-4">
          <h2>後台訂單管理</h2>
          <div className="d-flex justify-content-end me-5">
            <button className="btn btn-danger" onClick={() => deleteOrder()}>
              全部刪除
            </button>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th className="col-2">訂單編號</th>
                <th className="col-2">下單日期</th>
                <th className="col-2">產品項目</th>
                <th className="col-1">訂單總金額</th>
                <th className="col-1">是否付款</th>
                <th className="col-1"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={index}>
                  <th className="col-2">{order.id}</th>
                  <td className="col-2">{toTaiwanDateTime(order.create_at)}</td>
                  <td className="col-5" style={{ textAlign: "left" }}>
                    {Object.values(order.products).map((item, index) => (
                      <p key={index}>
                        {`${item.product.title} 單價：${item.product.price}元*${item.qty}${item.product.unit} 小計：${item.total}元`}
                      </p>
                    ))}
                  </td>
                  <td className="col-1">{taiwanCurrency(order.total)}</td>
                  <td className="col-1">
                    {order.is_paid ? "已付款" : "未付款"}
                  </td>
                  <td className="col-1">
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteOrder(order.id)}
                    >
                      刪除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              {/* <tr>
            <td colSpan="6" className="bg-info text-fw-bold text-end">
              總計：{taiwanCurrency(results.final_total)}
            </td>
          </tr> */}
            </tfoot>
          </table>
        </div>
      )}
    </>
  );
}

export default AdminOrders;
