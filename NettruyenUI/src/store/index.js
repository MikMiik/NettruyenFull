import { combineReducers, configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
// import logger from "redux-logger";
import persistReducer from "redux-persist/es/persistReducer";

import persistStore from "redux-persist/es/persistStore";

const rootConfig = {
  key: "root",
  storage,
  blacklist: ["api"],
};

import authReducer from "../features/auth/authSlice";

const rootReducer = combineReducers({
  auth: authReducer,
});

const store = configureStore({
  reducer: persistReducer(rootConfig, rootReducer),
  middleware: (getDefaultMiddleware) => [
    ...getDefaultMiddleware({ serializableCheck: false }),
    // Thêm middleware thực tế tại đây khi có
  ],
});

export const persistor = persistStore(store);
export default store;
