import Navbar from "./Navbar";

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <section className="text-center p-8 bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 min-h-screen">
        <h2 className="text-3xl mb-6 text-purple-800 font-bold">Parental Dashboard</h2>
        
        <div className="flex justify-center gap-6 flex-wrap mb-8">
          <div className="bg-white rounded-xl p-6 w-[250px] shadow-lg hover:scale-105 transition-transform duration-300 border-2 border-yellow-300">
            <h3 className="text-purple-600 mb-2 text-lg font-semibold">Total Drawings</h3>
            <p id="totalDrawings" className="text-3xl font-bold text-purple-600">0</p>
          </div>
          <div className="bg-white rounded-xl p-6 w-[250px] shadow-lg hover:scale-105 transition-transform duration-300 border-2 border-pink-300">
            <h3 className="text-pink-600 mb-2 text-lg font-semibold">Correct Guesses</h3>
            <p id="correctGuesses" className="text-3xl font-bold text-pink-600">0</p>
          </div>
          <div className="bg-white rounded-xl p-6 w-[250px] shadow-lg hover:scale-105 transition-transform duration-300 border-2 border-green-300">
            <h3 className="text-green-600 mb-2 text-lg font-semibold">Paper Mode Usage</h3>
            <p id="paperModeUsage" className="text-3xl font-bold text-green-600">0 min</p>
          </div>
        </div>

        <div>
          <h3 className="text-blue-900 mb-4 text-xl font-bold">Recent Activity</h3>
          <ul id="activityList" className="list-none p-0 max-w-lg mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
            <li className="p-4 border-b border-gray-200 last:border-b-0 hover:bg-yellow-50 transition-colors">
              <span className="font-semibold text-gray-700">Drawing of a house:</span>{" "}
              <span className="text-green-600 font-medium">Correctly guessed!</span>
            </li>
            <li className="p-4 border-b border-gray-200 last:border-b-0 hover:bg-red-50 transition-colors">
              <span className="font-semibold text-gray-700">Drawing of a car:</span>{" "}
              <span className="text-red-600 font-medium">Guess failed.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
