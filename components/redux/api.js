import { API_ENDPOINTS } from "../Constant/ApiConstant";

// api.js
export const fetchNewsApi = async (id, userId) => {
  const response = await fetch(API_ENDPOINTS.CATEGORY_WISE_NEWS, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ news_category_id: id, member_id: userId }),
  });
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};

export const fetchCategoriesApi = async () => {
  const response = await fetch(API_ENDPOINTS.NEWS_CATEGORY, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};

export const fetchNewsDetailApi = async (id, userId) => {
  const response = await fetch(API_ENDPOINTS.NEWS_DETAIL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ news_id: id, member_id: userId }),
  });
  if (!response.ok) throw new Error('Network response was not ok');
  return response.json();
};
