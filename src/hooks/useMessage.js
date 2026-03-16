import { useDispatch } from "react-redux";
import { createAsyncMessage } from "../slice/messageSlice";

function useMessage() {
  const dispatch = useDispatch();

  const showSuccess = (...args) => {
    console.log("in showSuccess", args.length);
    switch (args.length) {
      case 1:
        {
          const [msg] = args;
          dispatch(
            createAsyncMessage({
              success: true,
              message: msg,
            }),
          );
        }
        break;
      case 2:
        {
          const [title, msg] = args;
          dispatch(
            createAsyncMessage({
              success: true,
              message: msg,
              title: title,
            }),
          );
        }
        break;
    }
  };
  const showError = (...args) => {
    switch (args.length) {
      case 1:
        {
          const [msg] = args;
          dispatch(
            createAsyncMessage({
              success: false,
              message: msg,
            }),
          );
        }
        break;
      case 2:
        {
          const [title, msg] = args;
          dispatch(
            createAsyncMessage({
              success: false,
              message: msg,
              title: title,
            }),
          );
        }
        break;
    }
  };
  return { showSuccess, showError };
}

export default useMessage;
