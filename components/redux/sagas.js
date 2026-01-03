// sagas.js
import { call, put, takeEvery, all } from 'redux-saga/effects';
import {
  FETCH_NEWS_REQUEST,
  FETCH_CATEGORIES_REQUEST,
  FETCH_NEWS_DETAIL_REQUEST
} from './actionTypes';
import {
  fetchNewsSuccess,
  fetchNewsFailure,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  fetchNewsDetailSuccess,
  fetchNewsDetailFailure
} from './actions';
import { fetchNewsApi, fetchCategoriesApi, fetchNewsDetailApi } from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

function* fetchNewsSaga(action) {
  try {
    const userId = yield call(AsyncStorage.getItem, 'userId');
    const response = yield call(fetchNewsApi, action.payload, userId);
    const { payload } = response;
    yield put(fetchNewsSuccess(response)); 
  } catch (error) {
    yield put(fetchNewsFailure(error.message));
  }
}

function* fetchCategoriesSaga() {
  try {
    const response = yield call(fetchCategoriesApi);
    yield put(fetchCategoriesSuccess(response));
  } catch (error) {
    yield put(fetchCategoriesFailure(error.message));
  }
}

function* fetchNewsDetailSaga(action) {
  try {
    const userId = yield call(AsyncStorage.getItem, 'userId');
    const response = yield call(fetchNewsDetailApi, action.payload, userId);
    yield put(fetchNewsDetailSuccess(response));
  } catch (error) {
    yield put(fetchNewsDetailFailure(error.message));
  }
}

function* watchFetchNews() {
  yield takeEvery(FETCH_NEWS_REQUEST, fetchNewsSaga);
}

function* watchFetchCategories() {
  yield takeEvery(FETCH_CATEGORIES_REQUEST, fetchCategoriesSaga);
}

function* watchFetchNewsDetail() {
  yield takeEvery(FETCH_NEWS_DETAIL_REQUEST, fetchNewsDetailSaga);
}

// Root Saga
export default function* rootSaga() {
  yield all([
    watchFetchNews(),
    watchFetchCategories(),
    watchFetchNewsDetail(),
  ]);
}
