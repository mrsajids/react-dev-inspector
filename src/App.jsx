import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'primereact/resources/themes/bootstrap4-light-blue/theme.css'
import ProfileTabs from './ProfileTabs'

import "primereact/resources/themes/lara-light-blue/theme.css";
import 'primereact/resources/primereact.min.css';
import { Inspector } from 'react-dev-inspector'
// import 'primeicons/primeicons.css'
// import 'primeflex/primeflex.css';
function App() {
  const [active, setActive] = useState(false)

  return (
    <>
        <Inspector
      active={active}
      onActiveChange={setActive}
    >
    <ProfileTabs/></Inspector>
    </>
  )
}

export default App
