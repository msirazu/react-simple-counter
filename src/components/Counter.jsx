import { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    
    const handleIncrement = () => {
        setCount(count + 1);
    }

    const handleDecrement = () => {
        if (count > 0) {
        setCount(count - 1);
        }
    }

    const handleReset = () => {
        setCount(0);
    }

    return (
        <>
        <div className="bg-black min-h-svh flex justify-center items-center">
            <div className="bg-white w-75 h-50 rounded-lg text-center flex justify-center items-center">
                <div>
                <h1 className="capitalize font-bold text-2xl"><span className='text-blue-500'>simple</span> counter <span className='text-orange-500'>app</span></h1>
                <p className="capitalize mb-5 mt-3">counter: {count}</p>
                <div className="space-x-2">
                <button onClick={handleIncrement} className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md text-white capitalize font-bold cursor-pointer w-20">+</button>
                <button onClick={handleDecrement} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-white capitalize font-bold cursor-pointer w-20">-</button>
                <button onClick={handleReset} className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-md text-white capitalize font-bold cursor-pointer w-20">reset</button>
                </div></div>
            </div>
        </div>
        </>
    )
}

export default Counter;