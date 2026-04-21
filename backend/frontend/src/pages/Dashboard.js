import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [data, setData] = useState([]);
  const [percentage, setPercentage] = useState(0);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchAttendance();
    fetchPercentage();
  }, []);

  const fetchAttendance = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/attendance/${userId}`,
      {
        headers: { Authorization: token }
      }
    );
    setData(res.data);
  };

  const fetchPercentage = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/attendance/percentage/${userId}`,
      {
        headers: { Authorization: token }
      }
    );
    setPercentage(res.data.percentage);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Dashboard</h2>

      <h3>Attendance %: {percentage.toFixed(2)}%</h3>

      <h3>Records:</h3>
      {data.map((item, index) => (
        <div key={index}>
          {item.subject} - {item.status} - {item.date}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;