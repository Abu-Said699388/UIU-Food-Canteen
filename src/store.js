
import { createStore, applyMiddleware, combineReducers } from 'redux';
import {thunk} from 'redux-thunk';
import todosReducer from './reducers/todosReducer';
import cartReducer from './reducers/cardReduser';
import { composeWithDevTools } from 'redux-devtools-extension';

const finalReduser = combineReducers({
    todosReducer : todosReducer,
    cartReducer : cartReducer
})

const cartItems = localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : []

const initialstate = {
    cartReducer : {
        cartItems:cartItems
    }
}

const composeEnhancers = composeWithDevTools({})

const store = createStore(
    finalReduser,
    initialstate,
    composeEnhancers(applyMiddleware(thunk))
    
);

export default store;
