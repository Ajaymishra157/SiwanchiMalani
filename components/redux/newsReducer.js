import {
  FETCH_NEWS_REQUEST,
  FETCH_NEWS_SUCCESS,
  FETCH_NEWS_FAILURE,
  FETCH_CATEGORIES_REQUEST,
  FETCH_CATEGORIES_SUCCESS,
  FETCH_CATEGORIES_FAILURE,
  FETCH_NEWS_DETAIL_REQUEST,
  FETCH_NEWS_DETAIL_SUCCESS,
  FETCH_NEWS_DETAIL_FAILURE,
} from './actionTypes';

const initialState = {
  newsData: [],
  cachedData: [],
  categories: [],
  loading: false,
  error: null,
  newsDetail: null,
};

const newsReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_NEWS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_NEWS_SUCCESS:
      const newsData = Array.isArray(action.payload) ? action.payload : [];
      return {
        ...state,
        newsData: newsData,
        cachedData: [...state.cachedData, ...newsData],
        loading: false,
        error: null,
      };
    case FETCH_NEWS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case FETCH_CATEGORIES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_CATEGORIES_SUCCESS:
      return {
        ...state,
        categories: action.payload,
        loading: false,
        error: null,
      };
    case FETCH_CATEGORIES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case FETCH_NEWS_DETAIL_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_NEWS_DETAIL_SUCCESS:
      return {
        ...state,
        newsDetail: action.payload,
        loading: false,
        error: null,
      };
    case FETCH_NEWS_DETAIL_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default newsReducer;
