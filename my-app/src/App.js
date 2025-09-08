import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import ColorChanger from "./components/ColorChanger";
import StudentList from "./components/StudentList";
import Clock from "./Clock";

function App() {
  return (
    <div style={{ margin: "20px" }}>
      <h3 style={{ margin: "10px 0" }}>Bài 1: Ứng dụng đếm số:</h3>
      <Counter />

      <h3 style={{ margin: "10px 0" }}>Bài 2: Danh sách công việc:</h3>
      <TodoList />

      <h3 style={{ margin: "10px 0" }}>Bài 3: Ứng dụng đổi màu nền:</h3>
      <ColorChanger />

      <h3 style={{ margin: "10px 0" }}>Bài 4: Thẻ thông tin sinh viên:</h3>
      <StudentList />
      <h3 style={{ margin: "10px 0" }}>Bài 5: Đồng hồ hiển thị thời gian hiện tại:</h3>
      <Clock />
    </div>
  );
}

export default App;
