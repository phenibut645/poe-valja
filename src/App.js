import React from "react";
import OpenStores from "./components/OpenStores";
import Reports from "./components/Reports";
import { useState } from "react";
import StoreManager from "./components/StoreManager";

function App(){
  const [refreshKey, setRefreshKey] = useState(0);

  const handleDataChanged = () => {
    setRefreshKey(prev => prev + 1);
  };
  return (
    <div>
      <h1>Shop Client</h1>
      <OpenStores onDataChanged={handleDataChanged} />
      <hr />
      <Reports refreshKey={refreshKey} />
    </div>
  );
}

export default App;
 