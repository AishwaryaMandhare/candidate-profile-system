import { createStore, applyMiddleware, combineReducers } from 'redux';
import {thunk} from 'redux-thunk';

// Import reducers here when created
const rootReducer = combineReducers({
  // Add your reducers here
  // auth: authReducer,
  // profile: profileReducer,
  // admin: adminReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
