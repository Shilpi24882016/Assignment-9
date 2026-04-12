import { useState } from "react";
import Search from "./components/Search";
import Name from "./components/Name";

function App() {
  const employees = ["Alice", "Bob", "Charlie", "David", "Eve"];
  const [search, setSearch] = useState("");

  return (
    <>
      <Search search={search} setSearch={setSearch} />
      <Name employees={employees} search={search} />
    </>
  );
}

export default App;