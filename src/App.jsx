import "./App.jsx";
import Header from "./components/header/Header";
import Sitebar from "./components/sitebar/Sitebar";

const data = [
  {
    icon: "🏠",
    title: "Dashboard",
  },
  {
    icon: "📃",
    title: "Order Line",
  },
  {
    icon: "📑",
    title: "Manage Table",
  },
  {
    icon: "🥙",
    title: "Chat",
  },
  {
    icon: "👥",
    title: "Menus",
  },
  {
    icon: "📉",
    title: "Customer",
  },
  {
    icon: "👜",
    title: "Analytics",
  },
  {
    icon: "🦟",
    title: "Payment",
  },
];
const App = () => {
  return (
    <div style={{ width: "100%", display: "flex", alignItems:'start', gap:'60px'}}>
      <Sitebar data={data} />
      <Header />
    </div>
  );
};

export default App;
