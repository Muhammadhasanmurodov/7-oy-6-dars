import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useState } from "react";
import { firebaseErrorMessage } from "../components/ErrorId";
import { useDispatch } from "react-redux";
import { logout } from "../app/features/userSlice";
export default function useLogout() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch()
  const _logout = async () => {
    try {
      setIsPending(true);
      await signOut(auth)
      dispatch(logout())
    } catch (error) {
      setError(firebaseErrorMessage(error.message));
      console.log(error.message);
    } finally {
      setIsPending(false);
    }
  };

  return { _logout, isPending, error };
}
