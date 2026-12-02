import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import UserLogin from '../pages/userLogin'
import UserRegister from '../pages/userRegister'
import FoodPartnerLogin from '../pages/foodPartnerLogin'
import FoodPartnerRegister from '../pages/foodPartnerRegister'
import ChoosingRegister from '../pages/choosingRegister'
import Home from '../pages/general/Home'
import Saved from '../pages/general/Saved'
import CreateFood from '../pages/food-partner/CreateFood'
import Profile from '../pages/food-partner/profile'

const AppRoutes = () => {
    return(
        <Router>
            <Routes>
                <Route path='/register' element={<ChoosingRegister />} />
                <Route path='/user/register' element={<UserRegister />} />
                <Route path='/user/login' element={<UserLogin />} />
                <Route path='/food-partner/register' element={<FoodPartnerRegister />} />
                <Route path='/food-partner/login' element={<FoodPartnerLogin />} />
                <Route path='/' element={<Home/>}/>
                <Route path='/saved' element={<Saved />} />
                <Route path='/create-food' element={<CreateFood />}/>
                <Route path='/food-partner/profile' element={<Profile />}/>
                <Route path='/food-partner/:id' element={<Profile />}/>
                <Route path='*' element={<Home />} />
            </Routes>
        </Router>
        
        
    )
}
export default AppRoutes