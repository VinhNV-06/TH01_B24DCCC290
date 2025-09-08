import React, { useState } from "react";

function StudentCard({ name, age, className }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        marginLeft: "50px",
        borderRadius: "8px",
        marginTop: "5px"
      }}
    >
      <h3>{name}</h3>
      <button onClick={() => setShowDetail(!showDetail)}>
        {showDetail ? "Ẩn chi tiết" : "Xem chi tiết"}
      </button>

      {showDetail && (
        <p>
          Tuổi: {age} - Lớp: {className}
        </p>
      )}
    </div>
  );
}

export default StudentCard;
