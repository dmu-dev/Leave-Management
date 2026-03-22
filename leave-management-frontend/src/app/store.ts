import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { api } from "../services/api";
import authReducer from "../features/auth/authSlice";
import leaveBalanceReducer from "../features/leaveBalance/leaveBalanceSlice";
import calenderReducer from "../features/calender/calenderSlice";
import adminUsersReducer from "../features/admin/userSlice";
import notificationReducer from "../features/notifications/notificationSlice";
import  leavePolicyReducer from "../features/policies/leavePolicySlice";
import profileReducer from "../features/profile/profileSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  leaveBalance: leaveBalanceReducer,
  calendar: calenderReducer,
  adminUsers: adminUsersReducer,
  notifications: notificationReducer,
  leavePolicy: leavePolicyReducer,
  profile: profileReducer,
  [api.reducerPath]: api.reducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"], // only persist auth
};

const persistedReducer = persistReducer(persistConfig, rootReducer);


export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(api.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
