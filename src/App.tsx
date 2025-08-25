import './App.css'
import { useTheme } from './context/ThemeContext';
import Pagination from "@mui/material/Pagination";

const App = () => {
  const { colors } = useTheme();

  function handlePageChange () {
    console.log("next page")
  }

  return (
    <>
    <Pagination count={10} 
    onChange={handlePageChange}
    variant='outlined' 
    // TODO: USE THEME COLOR HERE 
    color='primary'/>
    <br />
    <div style={{ color: colors.text.main }}>REGENESIS DIGITAL</div>
    </>
  )
}

export default App