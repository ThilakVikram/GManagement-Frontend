import { useEffect, useState } from "react"

export default function ({ onStateChange = ()=>{},label="Label", initialValue = "", type }) {
    let [state, setState] = useState(initialValue)
    let [isWrongInput, setisWrongInput] = useState(false)
    useEffect(() => {
        onStateChange(state)
    }, [state])
    useEffect(() => {
        setTimeout(() => {
            setisWrongInput(false)
            setState("")
        }, 1000);
    }, [isWrongInput])
    return <div className="relative w-full h-full pt-3">
        <span className={`absolute top-0 left-3 ${isWrongInput ? "bg-violet-500" : "bg-gray-500"} text-white px-3 rounded-xl`}>{label} {isWrongInput ? " - Enter Correct Value":""}</span>
        <input type={type} className={`w-full h-fit text-xl p-3 outline-none rounded-xl border-2 ${isWrongInput ? "border-violet-500" : "border-gray-500"}`} value={state} onChange={(e) => {
            setState(e.currentTarget.value)
        }} onBlur={(e) => {
            switch (type) {
                case "text":
                    break
                case "number":
                    break
                case "email":
                    let result = state.search("[A-Za-z0-9]+@[A-Za-z0-9]+.com")
                    console.log(result, result == -1)
                    if (result === -1) {
                        setisWrongInput(true)
                    }
                    else {
                    }
                    break
            }
        }} />
    </div>
}