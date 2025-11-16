import { useState } from "react";


export default function TodoPage(){
    const [text, setText] = useState("");
    const [list, setList] = useState([]);

    const add = () => {
        if (!text.trim()) return;
        
        setList([...list, text]);
        setText("");
    };
    

    return(
        <div>
            <h1 className="text-xl font-bold mb-4">任务管理</h1>

            <input 
            className="border p-2 mr-2"
            value={text}
            onChange={(e) =>setText(e.target.value)} 
            />
            <button className="bg-blue-500 text-white px-4 py-2" onClick={add}>
                添加
            </button>

            <ul className="mt-4">
                {list.map((t, i) => (
                    <li key={i} className="border-b py-2">{t}</li>
                ))}
            </ul>
        </div>
    );
}