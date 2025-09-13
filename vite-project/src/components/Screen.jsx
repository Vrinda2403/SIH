import { useRef, useEffect } from 'react';
import Navbar from './Navbar';

const Screen = () => {
  // Use a ref to get a direct reference to the canvas element
  const canvasRef = useRef(null);

  useEffect(() => {
    // Get the canvas element from the ref
    const canvas = canvasRef.current;
    if (!canvas) return; // Exit if the canvas is not available

    const ctx = canvas.getContext("2d");
    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Set drawing styles
    ctx.lineCap = 'round';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'black';

    // Event handlers for drawing
    const startDrawing = (e) => {
      drawing = true;
      [lastX, lastY] = [e.offsetX, e.offsetY];
    };

    const stopDrawing = () => {
      drawing = false;
    };

    const draw = (e) => {
      if (!drawing) return;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.stroke();
      [lastX, lastY] = [e.offsetX, e.offsetY];
    };

    // Add event listeners
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);
    canvas.addEventListener("mousemove", draw);

    // Clear canvas button logic
    const clearButton = document.getElementById("clearCanvas");
    const handleClear = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    if (clearButton) {
      clearButton.addEventListener("click", handleClear);
    }

    // Cleanup function to remove event listeners when the component unmounts
    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseout", stopDrawing);
      canvas.removeEventListener("mousemove", draw);
      if (clearButton) {
        clearButton.removeEventListener("click", handleClear);
      }
    };
  }, []); // The empty dependency array ensures this effect runs only once when the component mounts

  return (
    <div>
      <Navbar />
      <section className="text-center p-8 bg-gray-50 min-h-screen">
        <h2 className="text-2xl mb-4 text-blue-800 font-semibold">Screen Drawing Mode</h2>
        <div className="flex justify-center items-center flex-col">
          {/* Attach the ref to the canvas element */}
          <canvas 
            ref={canvasRef} 
            id="drawingCanvas" 
            className="border-2 border-gray-300 rounded-lg shadow-lg w-full max-w-2xl h-[500px] bg-white" 
          />
          <div className="flex justify-center my-4 gap-4">
            <button id="clearCanvas" className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 ease-in-out">
              Clear
            </button>
            <button id="saveDrawing" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 ease-in-out">
              Save
            </button>
          </div>
          <p id="guessResult" className="mt-4 text-lg font-bold text-blue-600">AI is guessing...</p>
        </div>
      </section>
    </div>
  );
};

export default Screen;