import React from "react";
import { AuthContext } from "./context/AuthContext";
import { AppRouter } from "./routes/AppRouter";

const App = ()=>{
  return(
    <AuthContext>
      <AppRouter/>
    </AuthContext>
  )
}

export default App;
