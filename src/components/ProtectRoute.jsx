import { useEffect, useState } from "react";
import { deleteCookie, getCookie } from "../utility";
import { api, COOKIE_NAME } from "../utilities/setToken";
import { Navigate, useNavigate } from "react-router";
import useMessage from "../hooks/useMessage";
import { RotatingTriangles } from "react-loader-spinner";

function ProtectRoute({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  // const dispatch = useDispatch();
  const { showError } = useMessage();

  useEffect(() => {
    const token = getCookie(COOKIE_NAME);

    api.defaults.headers.common["Authorization"] = token;
    const checkAuthentication = async () => {
      try {
        await api.post(`/api/user/check`);
        setIsAuth(true);
      } catch (error) {
        deleteCookie(COOKIE_NAME); //該cookie已經失效
        // dispatch(createAsyncMessage(error.response.data));
        showError("Token驗證失敗", "請重新登入 " + error.response.data.message);
        navigate("/Login");
      } finally {
        setLoading(false);
      }
    };
    checkAuthentication();
  });

  if (loading) return <RotatingTriangles />;
  if (!isAuth) return <Navigate to="/login" />;

  return children;
}

export default ProtectRoute;
