import { useState } from "react";


export default function TodoPage(){
    const [text, setText] = useState("");
    const [list, setList] = useState([]);

    // 添加任务
    const add = () => {
        if (!text.trim()) return;
        
        const newTodo = {
            id: Date.now(),
            text,
            done: false,
        };

        setList([...list, newTodo]);
        setText("");
    };
    
    // 删除任务
    const remove = (id) => { 
        setList(list.filter(todo =>todo.id !== id));
     };
    
    // 切换完成状态 
    const toggle = (id) => { 
        setList(
            list.map(todo =>
                todo.id === id ? { ...todo, done: !todo.done }: todo
            )
        );
     };
    
    // 编辑任务
    const edit =(id, newText) => { 
        setList(
            list.map(todo =>
                todo.id === id ? { ...todo, text: newText } : todo
            )
        );
     };

    return(
        <div>
            <h1 className="text-xl font-bold mb-4">任务管理</h1>

            {/* 输入框 + 添加按钮  */}
            <div>

                <input 
                className="border p-2 mr-2"
                value={text}
                onChange={(e) =>setText(e.target.value)} 
                />
                <button 
                    className="bg-blue-500 text-white px-4 py-2" 
                    onClick={add}>
                    添加
                </button>
            </div>

            <ul className="mt-4">
                {list.map((todo) => (
                    <TodoItem 
                    key={todo.id}
                    todo={todo}
                    onRemove={remove}
                    onToggle={toggle}
                    onEdit={edit}
                    />
                ))}
            </ul>
        </div>
    );
}


function TodoItem({todo, onRemove, onToggle, onEdit}) {
    const [editing, setEditing] = useState(false);
    const [value, setValue] = useState(todo.text);

    const saveEdit = () => { 
        onEdit(todo.id, value);
        setEditing(false);
     };
    

    return(
        <li className="border-b py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
                {/* 完成状态 */}
                <input 
                    type="checkbox" 
                    checked={todo.done} 
                    onChange={() => onToggle(todo.id)} 
                />
        
                {editing ? (
                    <input 
                    className="border p-1" 
                    value={value} 
                    onChange={(e) => setValue(e.target.value)} 
                    />
                ): (
                    <span className={todo.done ? "line-through text-gray-500" : ""}>
                       {todo.text} 
                    </span>
                )}
            </div>
        
            <div className="flex gap-2">
                {/* 编辑/保存按钮 */}
                {editing ? (
                    <button className="text-green-500" onClick={saveEdit}>
                        保存
                    </button>
                ) : (
                    <button className="text-blue-600" onClick={() => setEditing(true)}>
                        编辑
                    </button>
                )}

                {/* 删除按钮 */}
                <button className="text-red-600" onClick={() => onRemove(todo.id)}>
                    删除
                </button>
            </div>
        </li>
    );
}