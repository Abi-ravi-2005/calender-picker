import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

function App() {
  const [date, setDate] = useState(new Date());

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Calendar Picker</h1>
      <Calendar onChange={setDate} value={date} />
      <p>📅 Selected Date: {date.toDateString()}</p>
    </div>
  );
}

export default App;

