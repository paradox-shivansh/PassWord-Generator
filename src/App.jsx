import { use, useRef, useState } from "react"
import { useCallback } from "react"
// import { useRef } from "react"
import { useEffect } from "react"

function App() {
  const [length, setLength] = useState(18)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')

  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) {
      str += "0123456789"
    }
    if (charAllowed) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-="
    }
    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  } , [length, numberAllowed, charAllowed])

  useEffect(() => {
    generatePassword()
  }, [length, numberAllowed, charAllowed])

  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(password)
    alert("Password copied to clipboard!")
  }

  


  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Password Generator
        </h1>
        
        {/* Password Display */}
        <div className="mb-6">
          <div className="flex">
            <input
              type="text"
              value={password}
              readOnly
              placeholder="Generated password will appear here"
              className="flex-1 bg-gray-700 text-white px-4 py-3 rounded-l-lg border border-gray-600 focus:outline-none focus:border-blue-500"
            />
            <button 
              onClick={copyToClipboard}
              
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-r-lg border border-blue-600 transition-colors duration-200">
              Copy
            </button>
          </div>
        </div>

        {/* Length Slider */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-gray-300 font-medium">Length</label>
            <span className="text-blue-400 font-bold">{length}</span>
          </div>
          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        {/* Checkboxes */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="numbers"
              defaultChecked={numberAllowed}
              onChange={()=>{
                setNumberAllowed((prev)=>!prev)
              }}
              className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
            />
            <label htmlFor="numbers" className="ml-3 text-gray-300 cursor-pointer">
              Include Numbers
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="characters"
              checked={charAllowed}
              onChange={()=>{
                setCharAllowed((prev)=>!prev)
              }}
              className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
            />
            <label htmlFor="characters" className="ml-3 text-gray-300 cursor-pointer">
              Include Special Characters
            </label>
          </div>
        </div>

        {/* Generate Button */}
        <button 
          onClick={generatePassword}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 shadow-lg">
          Generate Password
        </button>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  )
}

export default App