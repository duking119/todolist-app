import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  const login = () => {
    if (!user.trim()) return;
    localStorage.setItem("token", user);
    navigate("/todo");
  };

  return (
    <div className="flex flex-col w-80 mx-auto mt-40">
      <input
        className="border p-2"
        placeholder="用户名"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />
      <button className="bg-blue-500 text-white p-2 mt-3" onClick={login}>
        登录
      </button>
    </div>
  );
}
