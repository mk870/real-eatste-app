import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { jwtDecode } from "jwt-decode";

import { addFirstName, addProfilePhoto } from "Redux/Slices/User/UserSlice";

const useDecodeUser = ({ accessToken }) => {
  const dispatch = useDispatch();
  useEffect(() => {
    if (accessToken) {
      const decoded = jwtDecode(accessToken);
      dispatch(addFirstName(decoded.FirstName));
      dispatch(addProfilePhoto(decoded.Photo));
    }
  }, [accessToken, dispatch]);
  return null;
};

export default useDecodeUser;
