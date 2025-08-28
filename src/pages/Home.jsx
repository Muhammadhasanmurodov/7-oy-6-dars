import { toast } from "sonner";
import useLogout from "../hooks/useLogout";
import { useSelector } from "react-redux";

export default function Home() {
  const { _logout, error, isPending } = useLogout();
  const { user } = useSelector((store) => store.userList);
  return (
    <>
      <header className="w-full max-w-[1240px] mx-auto px-[200px]">
        <div className="navbar bg-base-100 shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl">Home</a>
          </div>
          
          <div className="flex-none">
           {!isPending && <button className="btn btn-neutral" onClick={_logout}>Log Out</button>}
            {isPending && <button className="btn btn-neutral" disabled="disabled">Loading...</button>}
          </div>
        </div>
        {error && toast.error(error)}
      </header>
      <main className="w-full max-w-[1240px] mx-auto px-[500px] py-[50px]">
        <h2 className="text-3xl font-bold">{user.displayName}</h2>
      </main>
    </>
  );
}
