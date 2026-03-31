import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";


const hotels = [
  {
    name: "Oshin Calicut",
    location: "Bank Rd, Tazhekkod, Kozhikode",
    rating: "4.8 (660)",
    chatgpt: "#2",
    gemini: "#1",
    claude: "#1",
    copilot: "#1",
  },
  {
    name: "Hotel Yash International",
    location: "Mavoor Rd Junction, Tazhekkod",
    rating: "4.5 (4,526)",
    chatgpt: "#1",
    gemini: "#2",
    claude: "#2",
    copilot: "#2",
  },
  {
    name: "Hotel Dimora Kozhikode",
    location: "Thondayad Bypass Rd, near Cyber Park",
    rating: "4.4 (1,992)",
    chatgpt: "#3",
    gemini: "#3",
    claude: "#3",
    copilot: "#3",
  },
  {
    name: "Grand Plaza Suites",
    location: "Red Cross Rd, Calicut Beach, Vellayil",
    rating: "4.2 (1,657)",
    chatgpt: "#4",
    gemini: "#4",
    claude: "#4",
    copilot: "#5",
  },
  {
    name: "Hotel Park Residency",
    location: "Palakkad Rd, Ramanattukara",
    rating: "3.9 (2,120)",
    chatgpt: "#5",
    gemini: "#5",
    claude: "#5",
    copilot: "#4",
  },
];

const App = () => {
  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Hotel AI Comparison</h3>

      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center">
          <thead className="table-dark">
            <tr>
              <th>Hotel</th>
              <th>Rating ⭐</th>
              <th>ChatGPT</th>
              <th>Gemini</th>
              <th>Claude</th>
              <th>Copilot</th>
            </tr>
          </thead>

          <tbody>
            {hotels.map((hotel, index) => (
              <tr key={index}>
                <td className="text-start">
                  <strong>{hotel.name}</strong>
                  <br />
                  <small>{hotel.location}</small>
                </td>
                <td>{hotel.rating}</td>
                <td>{hotel.chatgpt}</td>
                <td>{hotel.gemini}</td>
                <td>{hotel.claude}</td>
                <td>{hotel.copilot}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;