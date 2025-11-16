import { Outlet, Link } from "react-router-dom";

export default function AppLayout(){
    return (
        <div className="flex h-screen">
            <aside className="w-60 bg-gray-100 p-4">
                <nav>
                    <Link to="/todo" className="block mb-2">任务管理</Link>
                </nav>
            </aside>
        
            <main className="flex-1 p-6">
                <Outlet />
            </main>
        </div>
    );
}