import { combineReducers } from 'redux';
import newsReducer from './newsReducer';

const rootReducer = combineReducers({
  news: newsReducer,
  // Add other reducers here
});

export default rootReducer;