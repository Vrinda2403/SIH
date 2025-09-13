import { useEffect, useRef } from 'react';
import Navbar from './Navbar';

const Camera = () => {
  // Use a ref to get a direct reference to the video element
  const videoRef = useRef(null);

  useEffect(() => {
    // Access the video element from the ref
    const video = videoRef.current;
    if (!video) return;

    // Request access to the user's camera
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          // Set the video element's source to the camera stream
          video.srcObject = stream;
        })
        .catch(error => {
          console.error("Error accessing the camera:", error);
          alert("Could not access the camera. Please check permissions.");
        });
    }

    // Cleanup function to stop the video stream when the component unmounts
    return () => {
      if (video.srcObject) {
        const tracks = video.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []); // The empty dependency array ensures this runs only once on mount

  return (
    <div>
      <Navbar />
      <section className="text-center p-8 bg-gray-50 min-h-screen">
        <h2 className="text-2xl mb-4 text-blue-800 font-semibold">Paper Drawing Mode</h2>
        <div className="flex justify-center items-center flex-col">
          {/* Attach the ref to the video element */}
          <video 
            ref={videoRef} 
            id="cameraFeed" 
            autoPlay 
            className="border-2 border-gray-300 rounded-lg shadow-lg w-full max-w-2xl h-auto" 
          />
          <div className="flex justify-center my-4 gap-4">
            <button id="saveCameraImage" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 ease-in-out">
              Save
            </button>
            <button id="clearCanvas" className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 ease-in-out">
              Clear
            </button>
          </div>
          <p id="cameraGuess" className="mt-4 text-lg font-bold text-blue-600">AI is guessing...</p>
        </div>
      </section>
    </div>
  );
};

export default Camera;