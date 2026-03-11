import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";
import Register from "./components/Register";
import Forms from "./components/Forms";
import Validation from "./components/Validation";
import CodeViewer from "./components/CodeViewer";
import Textarea from "./components/Textarea";    
import Table from "./components/Table";

function App() {
  const [active, setActive] = useState("login");

  const renderComponent = () => {
    switch (active) {
      case "login":
        return <Login />;
      case "register":
        return <Register />;
      case "forms":
        return <Forms />;
        case "validation":
        return <Validation />;
         case "textarea":
        return <Textarea />;
         case "table":
          return <Table />;
      default:
        return <Login />;
    }
  };

  return (
    <div className="container">
      <Sidebar setActive={setActive} />
      <div className="content">
        <h1>Form Validation Library Demo</h1>
        {renderComponent()}
        <CodeViewer type={active} />
      </div>
    </div>
  );
}

export default App;