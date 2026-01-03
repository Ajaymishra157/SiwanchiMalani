// src/constants/ApiConstant.js

export const API_BASE_URL = 'https://trust.webmastersinfotech.in/api';

export const API_ENDPOINTS = {
    // About Us
    ABOUT_US_FORM: `${API_BASE_URL}/about_us_form.php`,
    ABOUT_US_DETAIL: `${API_BASE_URL}/about_us.php`,
    // About Us / Our Team
    TEAM_ABOUT_US_DETAIL: `${API_BASE_URL}/our_team_api/our_team.php`,


    // News APIs
    NEWS_CATEGORY: `${API_BASE_URL}/NewsAPI/news_category.php`,
    CATEGORY_WISE_NEWS: `${API_BASE_URL}/NewsAPI/category_wise_news.php`,
    NEWS_DETAIL: `${API_BASE_URL}/NewsAPI/news_detail.php`,
    ADD_NEWS: `${API_BASE_URL}/NewsAPI/add_news.php`,
    MY_NEWS_LIST: `${API_BASE_URL}/NewsAPI/mynews_list_api.php`,
    DELETE_NEWS: `${API_BASE_URL}/NewsAPI/delete_news_api.php`,
    UPDATE_NEWS: `${API_BASE_URL}/NewsAPI/update_mynews_api.php`,
    SEARCH_NEWS: `${API_BASE_URL}/NewsAPI/search_news_api.php`,
    SAVE_NEWS: `${API_BASE_URL}/NewsAPI/news_save.php`,
    LIST_SAVED_NEWS: `${API_BASE_URL}/NewsAPI/list_news_save.php`,

    // User APIs
    USER_DETAIL: `${API_BASE_URL}/update_profile/users_detail.php`,
    // User Image / Cover Photo APIs
    UPDATE_USER_IMAGE: `${API_BASE_URL}/update_profile/update_member_image.php`,
    UPDATE_USER_COVER_PHOTO: `${API_BASE_URL}/update_profile/update_member_cover_image.php`,
    UPDATE_USER_PROFILE: `${API_BASE_URL}/update_profile/update_profile.php`,


    // Auth APIs
    LOGIN_MOBILE: `${API_BASE_URL}/LoginAndRegistration/login.php`,
    OTP_VERIFY: `${API_BASE_URL}/LoginAndRegistration/otp_verify.php`,

    // 🚨 Emergency APIs
    SEARCH_PROFESSION_CITY: `${API_BASE_URL}/EmergencyAPI/member_search_profession_wise_and_city.php`,
    SEARCH_BLOODGROUP_CITY: `${API_BASE_URL}/EmergencyAPI/search_bloodgroup_and_city.php`,
    CITY_LIST_EMERGENCY: `${API_BASE_URL}/EmergencyAPI/city_list.php`,

    // 🖼️ Gallery APIs
    GALLERY_CATEGORY_LIST: `${API_BASE_URL}/GalleryAPI/gallery_category_list.php`,
    GALLERY_CATEGORY_WISE_PHOTO: `${API_BASE_URL}/GalleryAPI/category_wise_gallery_photo_show.php`,
    GALLERY_FILTER: `${API_BASE_URL}/GalleryAPI/gallery_filter_api.php`,

    // 💼 Job APIs
    JOB_LIST: `${API_BASE_URL}/job_post_api/job_post_list.php`,
    JOB_SEARCH: `${API_BASE_URL}/job_post_api/search_job_post.php`,
    JOB_DETAIL: `${API_BASE_URL}/job_post_api/job_post_details.php`,
    JOB_CREATE: `${API_BASE_URL}/job_post_api/job_post.php`,
    JOB_APPLIED_LIST: `${API_BASE_URL}/job_post_api/applied_job_post.php`,
    JOB_DELETE: `${API_BASE_URL}/job_post_api/delete_job_post.php`,
    JOB_POSTED_BY_USER: `${API_BASE_URL}/job_post_api/job_posted_by_user.php`,
    UPDATE_JOB_POST: `${API_BASE_URL}/job_post_api/update_job_post.php`,


    // 📄 Resume APIs
    RESUME_UPLOAD: `${API_BASE_URL}/resume_api/resume_post.php`,
    // File Upload API
    UPLOAD_FILE: `${API_BASE_URL}/rohit_testing/testPDFup.php`,

    // 📝 Registration APIs
    FIRST_HALF_REGISTRATION: `${API_BASE_URL}/LoginAndRegistration/first_half_registration.php`,


    // 📝 Second registration / user update
    SECOND_REGISTRATION: `${API_BASE_URL}/LoginAndRegistration/second_registration.php`,
    GURU_LIST: `${API_BASE_URL}/guru_list_api.php`,
    PANTH_LIST: `${API_BASE_URL}/panth_list_api.php`,





    // 💍 Matrimonial APIs
    INSERT_FILTER: `${API_BASE_URL}/matrimonial/insert_matrimonial_filter.php`,
    SURNAME_LIST: `${API_BASE_URL}/matrimonial/surname_list_api.php`,
    SURNAME_LIST_PROFILE: `${API_BASE_URL}/surname_list_api.php`,
    PROFESSION_LIST_PROFILE: `${API_BASE_URL}/profession_list.php`,
    CITY_LIST: `${API_BASE_URL}/city_list.php`,
    NATIVE_CITY_LIST: `${API_BASE_URL}/nativecity_list.php`,
    USER_FILTER_DETAIL: `${API_BASE_URL}/matrimonial/User_filter_detail.php`,
    UPDATE_FILTER: `${API_BASE_URL}/matrimonial/update_matrimonial_filter.php`,
    FILTER_MEMBERS: `${API_BASE_URL}/matrimonial/filter_matrimonial_filter.php`,
    SAVE_MEMBER: `${API_BASE_URL}/matrimonial/save_member_api.php`,
    FETCH_SAVED_MEMBERS: `${API_BASE_URL}/matrimonial/fetch_save_member.php`,

    // 👥 Member APIs
    MEMBER_LIST: `${API_BASE_URL}/member_api/member_list.php`,
    SEARCH_MEMBER: `${API_BASE_URL}/member_api/search_member.php`,
    MEMBER_DETAIL: `${API_BASE_URL}/member_api/id_wise_member_details.php`,
    MEMBER_FAMILY_DETAIL: `${API_BASE_URL}/member_api/member_wise_family_member_show.php`,


    NEWS_DETAIL_URL: 'https://trust.webmastersinfotech.in/NewsDetail',


};
