// actions.js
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

// Fetch News Actions
export const fetchNewsRequest = (category_id) => {
  return {
    type: FETCH_NEWS_REQUEST,
    payload: category_id,
  };
};

export const fetchNewsSuccess = (response) => {
  return {
    type: FETCH_NEWS_SUCCESS,
    payload: response.payload,
  };
};

export const fetchNewsFailure = (error) => {
  return {
    type: FETCH_NEWS_FAILURE,
    payload: error,
  };
};

// Fetch Categories Actions
export const fetchCategoriesRequest = () => ({
  type: FETCH_CATEGORIES_REQUEST,
});

export const fetchCategoriesSuccess = (data) => ({
  type: FETCH_CATEGORIES_SUCCESS,
  payload: data,
});

export const fetchCategoriesFailure = (error) => ({
  type: FETCH_CATEGORIES_FAILURE,
  payload: error,
});

// Fetch News Detail Actions
export const fetchNewsDetailRequest = (id) => ({
  type: FETCH_NEWS_DETAIL_REQUEST,
  payload: id,
});

export const fetchNewsDetailSuccess = (data) => ({
  type: FETCH_NEWS_DETAIL_SUCCESS,
  payload: data,
});

export const fetchNewsDetailFailure = (error) => ({
  type: FETCH_NEWS_DETAIL_FAILURE,
  payload: error,
});
